import fs from 'node:fs/promises';

await fs.mkdir('qa/round-3', { recursive: true });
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
const screenshot = async (name, fullSection = false) => {
  let clip;
  if (fullSection) {
    clip = await evaluate(`(()=>{const r=document.querySelector('#palvelut').getBoundingClientRect();return {x:0,y:r.top+scrollY,width:innerWidth,height:r.height,scale:1}})()`);
  }
  const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: fullSection, ...(clip ? { clip } : {}) });
  await fs.writeFile(`qa/round-3/${name}.png`, Buffer.from(result.data, 'base64'));
};
const load = async (width, height, mobile = false) => {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  await send('Page.navigate', { url: 'http://127.0.0.1:5173/' });
  await wait(2500);
  await evaluate(`document.querySelector('#palvelut').scrollIntoView({block:'start'}); true`);
  await wait(700);
  await evaluate(`[...document.querySelectorAll('#palvelut article')].at(-1)?.scrollIntoView({block:'center'}); true`);
  await wait(900);
  await evaluate(`document.querySelector('#palvelut').scrollIntoView({block:'start'}); true`);
  await wait(500);
};
const state = () => evaluate(`({
  expanded:[...document.querySelectorAll('#palvelut button[aria-expanded]')].map(b=>b.getAttribute('aria-expanded')),
  regions:document.querySelectorAll('#palvelut [role="region"]').length,
  standalone:!!document.querySelector('#toimintamallit'),
  sectionHeight:document.querySelector('#palvelut').getBoundingClientRect().height,
  overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth
})`);

await send('Page.enable');
await send('Runtime.enable');
await load(1440, 900);
console.log('Initial 1440', await state());
console.log('Navigation', await evaluate(`({header:[...document.querySelectorAll('nav a')].map(a=>({text:a.textContent.trim(),href:a.getAttribute('href')})),footer:[...document.querySelectorAll('footer a[href^="#"]')].map(a=>a.getAttribute('href')),broken:[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.querySelector(h))})`));
await screenshot('services-collapsed-1440', true);
const stageCounts = [];
for (let index = 0; index < 4; index += 1) {
  await evaluate(`document.querySelector('#service-${index}-button').click(); true`);
  await wait(450);
  stageCounts.push(await evaluate(`({index:${index},open:document.querySelectorAll('#palvelut [role="region"]').length,stages:document.querySelectorAll('#service-${index}-methodology li').length,labelled:document.querySelector('#service-${index}-methodology')?.getAttribute('aria-labelledby')})`));
  if (index === 0) await screenshot('service-expanded-1440', true);
}
console.log('Methodologies', stageCounts);
await evaluate(`document.querySelector('#service-3-button').click(); true`);
await wait(400);
console.log('Closed again', await state());
await evaluate(`document.querySelector('#service-1-button').focus(); true`);
await send('Page.bringToFront');
await send('Input.dispatchKeyEvent', { type: 'keyDown', key: ' ', code: 'Space', windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
await send('Input.dispatchKeyEvent', { type: 'keyUp', key: ' ', code: 'Space', windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
await wait(500);
console.log('Keyboard', await evaluate(`({active:document.activeElement.id,state:${''}document.querySelector('#service-1-button').getAttribute('aria-expanded'),regions:document.querySelectorAll('#palvelut [role="region"]').length})`));

await load(1280, 800);
await screenshot('services-collapsed-1280', true);
await evaluate(`document.querySelector('#service-2-button').click(); true`);
await wait(450);
await screenshot('service-expanded-1280', true);
console.log('1280', await state());

await load(390, 844, true);
await screenshot('services-mobile');
await evaluate(`document.querySelector('#service-0-button').click(); true`);
await wait(450);
await evaluate(`document.querySelector('#service-0-methodology').scrollIntoView({block:'start'}); true`);
await wait(300);
await screenshot('service-expanded-mobile');
console.log('Mobile', await state());
ws.close();
