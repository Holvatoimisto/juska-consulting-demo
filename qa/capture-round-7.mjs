import fs from 'node:fs/promises';

await fs.mkdir('qa/round-7', { recursive: true });
const pages = await (await fetch('http://127.0.0.1:9222/json/list')).json();
const page = pages.find((item) => item.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve) => ws.addEventListener('open', resolve, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener('message', (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    message.error ? reject(message.error) : resolve(message.result);
  }
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const callId = ++id;
  pending.set(callId, { resolve, reject });
  ws.send(JSON.stringify({ id: callId, method, params }));
});
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const evaluate = async (expression) => {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result.value;
};
const load = async (width, height = 1000) => {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: 'http://127.0.0.1:5173/' });
  await wait(2200);
};
const captureArticle = async (index, name) => {
  await evaluate(`document.querySelectorAll('#palvelut article')[${index}].scrollIntoView({block:'center'}); true`);
  await wait(800);
  const clip = await evaluate(`(()=>{const r=document.querySelectorAll('#palvelut article')[${index}].getBoundingClientRect();return {x:0,y:r.top+scrollY,width:innerWidth,height:r.height,scale:1}})()`);
  const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip });
  await fs.writeFile(`qa/round-7/${name}.png`, Buffer.from(result.data, 'base64'));
};
const audit = () => evaluate(`({
  viewport:innerWidth,
  overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth,
  blocks:[...document.querySelectorAll('#palvelut article')].map((a,i)=>{
    const h=a.querySelector('h3');
    const range=document.createRange();range.selectNodeContents(h);
    const text=h.parentElement.getBoundingClientRect();
    const image=a.querySelector('img').getBoundingClientRect();
    return {service:i+1,headlineLines:range.getClientRects().length,textWidth:Math.round(text.width),imageWidth:Math.round(image.width),imageHeight:Math.round(image.height),paddingTop:getComputedStyle(a).paddingTop,paddingBottom:getComputedStyle(a).paddingBottom,articleHeight:Math.round(a.getBoundingClientRect().height)};
  })
})`);

await send('Page.enable');
await send('Runtime.enable');
for (const width of [1440, 1920]) {
  await load(width);
  for (let index = 0; index < 4; index += 1) await captureArticle(index, `service-${index + 1}-${width}`);
  await wait(600);
  console.log(JSON.stringify(await audit(), null, 2));
}
await load(390, 844);
await captureArticle(0, 'service-mobile');
console.log(JSON.stringify(await audit(), null, 2));
console.log('Structure', await evaluate(`({kenelle:document.querySelector('#palvelut').textContent.includes('Kenelle'),textChildren:[...document.querySelectorAll('#palvelut article')].map(a=>a.querySelector('h3').parentElement.children.length)})`));
ws.close();
