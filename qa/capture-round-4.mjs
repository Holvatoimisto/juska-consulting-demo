import fs from 'node:fs/promises';

await fs.mkdir('qa/round-4', { recursive: true });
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
const load = async (width, height, mobile = false) => {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  await send('Page.navigate', { url: 'http://127.0.0.1:5173/' });
  await wait(2500);
};
const captureArticle = async (index, name) => {
  await evaluate(`document.querySelectorAll('#palvelut article')[${index}].scrollIntoView({block:'center'}); true`);
  await wait(900);
  const clip = await evaluate(`(()=>{const r=document.querySelectorAll('#palvelut article')[${index}].getBoundingClientRect();return {x:0,y:r.top+scrollY,width:innerWidth,height:r.height,scale:1}})()`);
  const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip });
  await fs.writeFile(`qa/round-4/${name}.png`, Buffer.from(result.data, 'base64'));
};
const audit = () => evaluate(`({
  width:innerWidth,
  overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth,
  articles:[...document.querySelectorAll('#palvelut article')].map((a,i)=>{
    const text=a.querySelector('h3').parentElement.getBoundingClientRect();
    const visual=a.querySelector('figure').getBoundingClientRect();
    return {index:i+1,textLeft:Math.round(text.left),visualLeft:Math.round(visual.left),orientation:text.left<visual.left?'text-visual':'visual-text'};
  }),
  images:[...document.querySelectorAll('#palvelut figure img')].map(i=>({src:i.getAttribute('src'),complete:i.complete,naturalWidth:i.naturalWidth})),
  ctas:[...document.querySelectorAll('#palvelut button')].map(b=>({text:b.textContent.trim(),disabled:b.disabled,future:b.dataset.futureHref})),
  expandedControls:document.querySelectorAll('#palvelut [aria-expanded]').length,
  visibleTimelines:document.querySelectorAll('#palvelut ol').length,
  captions:[...document.querySelectorAll('#palvelut figcaption')].map(c=>c.textContent)
})`);

await send('Page.enable');
await send('Runtime.enable');
await load(1440, 900);
for (let index = 0; index < 4; index += 1) await captureArticle(index, `service-${String(index + 1).padStart(2, '0')}-1440`);
console.log('Desktop 1440', JSON.stringify(await audit(), null, 2));
await load(1280, 800);
for (let index = 0; index < 4; index += 1) await evaluate(`document.querySelectorAll('#palvelut article')[${index}].scrollIntoView({block:'center'}); true`);
await wait(900);
console.log('Desktop 1280', JSON.stringify(await audit(), null, 2));
await load(390, 844, true);
await captureArticle(0, 'service-mobile');
console.log('Mobile', JSON.stringify(await audit(), null, 2));
ws.close();
