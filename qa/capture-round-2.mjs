import fs from 'node:fs/promises';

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
const screenshot = async (name) => {
  const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  await fs.writeFile(`qa/round-2/${name}.png`, Buffer.from(result.data, 'base64'));
};
const section = async (selector, name) => {
  await evaluate(`document.querySelector(${JSON.stringify(selector)})?.scrollIntoView({block:'start'}); true`);
  await wait(1000);
  await screenshot(name);
};

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'http://127.0.0.1:5173/' });
await wait(3500);
console.log('Initial logos', await evaluate(`[...document.images].filter(i=>i.src.includes('juska-consulting-logo')).map(i=>({src:i.getAttribute('src'),complete:i.complete,width:i.naturalWidth}))`));
await section('#etusivu + section', 'after-brand-intro');
await section('#osaaminen', 'after-founder');
await section('#arvostelut', 'after-testimonials');

const carouselResults = [];
for (let state = 0; state < 6; state += 1) {
  carouselResults.push(await evaluate(`({
    state: ${state},
    sectionHeight: document.querySelector('#arvostelut').getBoundingClientRect().height,
    interimTop: document.querySelector('#interim').offsetTop,
    longVisible: document.querySelector('#arvostelut').textContent.includes('Ammattitaitoinen'),
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
  })`));
  if (state === 3) await screenshot('after-testimonial-longest-1440');
  await evaluate(`document.querySelector('[aria-label="Seuraavat asiakaspalautteet"]').click(); true`);
  await wait(450);
}
console.log('Carousel 1440', carouselResults);
await section('#interim', 'after-interim');
await section('#interim + section', 'after-final-cta');
await section('footer', 'after-footer-1440');
console.log('Scrolled logos', await evaluate(`[...document.images].filter(i=>i.src.includes('juska-consulting-logo')).map(i=>({src:i.getAttribute('src'),complete:i.complete,width:i.naturalWidth}))`));
await evaluate(`[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Ota yhteyttä').click(); true`);
await wait(700);
await screenshot('after-contact-1440');
console.log('Modal', await evaluate(`({title:document.querySelector('[role="dialog"] h2')?.textContent,links:[...document.querySelectorAll('[role="dialog"] a')].map(a=>a.getAttribute('href')),disabled:document.querySelector('[role="dialog"] button[disabled]')?.disabled})`));
await evaluate(`document.querySelector('[aria-label="Sulje lomake"]').click(); true`);

await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'http://127.0.0.1:5173/' });
await wait(2500);
await section('#arvostelut', 'after-testimonials-1280');
const carousel1280 = [];
for (let state = 0; state < 6; state += 1) {
  carousel1280.push(await evaluate(`({state:${state},height:document.querySelector('#arvostelut').getBoundingClientRect().height,interimTop:document.querySelector('#interim').offsetTop})`));
  if (state === 3) await screenshot('after-testimonial-longest-1280');
  await evaluate(`document.querySelector('[aria-label="Seuraavat asiakaspalautteet"]').click(); true`);
  await wait(400);
}
console.log('Carousel 1280', carousel1280);

await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
await send('Page.navigate', { url: 'http://127.0.0.1:5173/' });
await wait(2500);
await screenshot('after-hero-mobile');
await section('#arvostelut', 'after-testimonials-mobile');
console.log('Mobile quote', await evaluate(`(()=>{const p=document.querySelector('#arvostelut blockquote p');const f=p.closest('figure');const b=p.closest('blockquote');return {text:p.textContent,pWidth:p.getBoundingClientRect().width,pScroll:p.scrollWidth,cardWidth:b.getBoundingClientRect().width,cardScroll:b.scrollWidth,figureWidth:f.getBoundingClientRect().width,whiteSpace:getComputedStyle(p).whiteSpace,fontSize:getComputedStyle(p).fontSize}})()`));
await section('#interim', 'after-interim-mobile');
await evaluate(`[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Ota yhteyttä').click(); true`);
await wait(600);
await screenshot('after-contact-mobile');
console.log('Mobile', await evaluate(`({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,dialogWidth:document.querySelector('[role="dialog"]').getBoundingClientRect().width})`));
ws.close();
