import fs from 'node:fs/promises';

await fs.mkdir('qa/round-8', { recursive: true });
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
const run = async (width, height, mobile, name) => {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  await send('Page.navigate', { url: 'http://127.0.0.1:5173/' });
  await wait(3000);
  const clip = await evaluate(`(()=>{const r=document.querySelector('#etusivu').getBoundingClientRect();return {x:0,y:r.top+scrollY,width:innerWidth,height:r.height,scale:1}})()`);
  const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip });
  await fs.writeFile(`qa/round-8/${name}.png`, Buffer.from(result.data, 'base64'));
  console.log(name, await evaluate(`(()=>{
    const hero=document.querySelector('#etusivu');const h=hero.querySelector('h1');const range=document.createRange();range.selectNodeContents(h);
    const portrait=hero.querySelector('img');const figure=hero.querySelector('figure').getBoundingClientRect();const text=h.parentElement.getBoundingClientRect();
    return {viewport:innerWidth,heroHeight:Math.round(hero.getBoundingClientRect().height),overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth,headline:h.textContent,headlineLines:range.getClientRects().length,portrait:{src:portrait.getAttribute('src'),complete:portrait.complete,naturalWidth:portrait.naturalWidth,width:Math.round(figure.width)},columns:innerWidth>=1024?(text.left<figure.left?'text-portrait':'portrait-text'):'stacked',caption:hero.querySelector('figcaption').textContent,oldTrust:hero.textContent.includes('Pitkä kokemus')||hero.textContent.includes('Juska Consulting vuodesta 2013'),images:hero.querySelectorAll('img').length,secondary:hero.querySelector('a[href="#palvelut"]')?.getAttribute('href')};
  })()`));
  if (width === 1440) {
    await evaluate(`document.querySelector('#etusivu button').click(); true`);
    await wait(400);
    console.log('Primary CTA', await evaluate(`({modal:!!document.querySelector('[role="dialog"]'),title:document.querySelector('[role="dialog"] h2')?.textContent})`));
  }
};
await send('Page.enable');
await send('Runtime.enable');
await run(1440, 900, false, 'hero-1440');
await run(1920, 1080, false, 'hero-1920');
await run(390, 844, true, 'hero-mobile');
ws.close();
