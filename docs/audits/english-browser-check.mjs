// Auditoria visual PT/EN com Chrome local; AUDIT_NO_JS e AUDIT_SCREENSHOTS_DIR alteram o cenário.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const withoutJavaScript = process.env.AUDIT_NO_JS === '1';
const port = 20000 + process.pid % 20000;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-english-audit-'));
const screenshots = process.env.AUDIT_SCREENSHOTS_DIR
  ? path.resolve(process.env.AUDIT_SCREENSHOTS_DIR)
  : path.join(profile, 'screenshots');
fs.mkdirSync(profile, { recursive: true });
fs.mkdirSync(screenshots, { recursive: true });
const browser = spawn(chrome, [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--use-gl=swiftshader',
  '--disable-dev-shm-usage', '--no-first-run', '--disable-background-networking',
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' });

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function endpoint() {
  for (let i = 0; i < 40; i++) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json`);
      if (response.ok) return (await response.json()).find((tab) => tab.type === 'page').webSocketDebuggerUrl;
    } catch { /* Browser is starting. */ }
    await delay(250);
  }
  throw new Error('Chrome CDP did not start');
}

let ws;
let nextId = 0;
const pending = new Map();
const exceptions = [];
function send(method, params = {}) {
  const id = ++nextId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
try {
  ws = new WebSocket(await endpoint());
  await new Promise((resolve, reject) => { ws.addEventListener('open', resolve, { once: true }); ws.addEventListener('error', reject, { once: true }); });
  ws.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params?.exceptionDetails?.text || 'Unknown runtime error');
    if (!message.id || !pending.has(message.id)) return;
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    message.error ? reject(new Error(JSON.stringify(message.error))) : resolve(message.result);
  });
  await send('Page.enable');
  await send('Runtime.enable');
  const normalMotion = process.env.AUDIT_MOTION === 'normal';
  if (!normalMotion) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  if (withoutJavaScript) await send('Emulation.setScriptExecutionDisabled', { value: true });

  const pages = [
    'index.html', 'projetos/jornadas-guiadas.html', 'projetos/design-system.html',
    'projetos/web-design.html', 'projetos/inovacoes-disruptivas.html',
    'en/index.html', 'en/projects/guided-journeys.html', 'en/projects/design-system.html',
    'en/projects/web-design.html', 'en/projects/disruptive-innovations.html',
  ].filter((page) => process.argv.length === 2 || process.argv.slice(2).includes(page));
  const widths = process.env.AUDIT_WIDTHS ? process.env.AUDIT_WIDTHS.split(',').map(Number) : [1366, 1024, 900, 768, 640, 390, 320];
  const viewportHeight = Number(process.env.AUDIT_HEIGHT || 900);
  let failures = 0;
  for (const page of pages) {
    for (const width of widths) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: viewportHeight, deviceScaleFactor: 1, mobile: false });
      await send('Page.navigate', { url: pathToFileURL(path.resolve(page)).href });
      if (withoutJavaScript) {
        await delay(1200);
        const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
        fs.writeFileSync(path.join(screenshots, `no-js-${path.basename(page, '.html')}-${width}.png`), Buffer.from(shot.data, 'base64'));
        await send('Emulation.setScriptExecutionDisabled', { value: false });
        const measure = await send('Runtime.evaluate', { expression: `JSON.stringify({ overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth, switcherVisible:getComputedStyle(document.querySelector('.language-switcher')).visibility==='visible', offenders:[...document.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+1&&r.left<innerWidth}).slice(0,12).map(e=>({tag:e.tagName,class:e.className?.baseVal??e.className,right:Math.round(e.getBoundingClientRect().right)})) })`, returnByValue: true });
        const state = JSON.parse(measure.result.value);
        if (state.overflow > 1 || !state.switcherVisible) failures++;
        console.log(`${page} ${width}px no-JavaScript ${JSON.stringify(state)}`);
        await send('Emulation.setScriptExecutionDisabled', { value: true });
        continue;
      }
      if (normalMotion) await delay(2400);
      const result = await send('Runtime.evaluate', {
        expression: `(async () => { if (document.readyState !== 'complete') await new Promise(r => window.addEventListener('load', r, { once: true })); await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]); const hero=document.querySelector('h1'); const switcherElement=document.querySelector('.language-switcher'); const switcher=switcherElement.getBoundingClientRect(); const flag=document.querySelector('.language-switcher summary img').getBoundingClientRect(); const inset={ left:flag.left-switcher.left-1, right:switcher.right-flag.right-1, top:flag.top-switcher.top-1, bottom:switcher.bottom-flag.bottom-1 }; return { title: document.title, width: document.documentElement.scrollWidth, client: document.documentElement.clientWidth, lang: document.documentElement.lang, links: document.querySelectorAll('.language-switcher a').length, images: [...document.images].filter(i => i.currentSrc && i.complete && !i.naturalWidth).length, heroVisible: !!hero && getComputedStyle(hero).visibility !== 'hidden' && getComputedStyle(hero).opacity !== '0', flagSize:[flag.width,flag.height], flagInset:inset, loaderActive:document.documentElement.classList.contains('home-loader-active'), switcherVisible:getComputedStyle(switcherElement).visibility === 'visible', loaderImageReady:!!document.querySelector('.home-loader__image')?.naturalWidth }; })()`,
        awaitPromise: true, returnByValue: true,
      });
      const value = result.result.value;
      const overflow = value.width - value.client;
      const flagAligned = value.flagSize.every((side) => Math.abs(side - 20) < 0.1)
        && Object.values(value.flagInset).every((side) => Math.abs(side - 5) < 0.1);
      if (overflow > 1 || value.links !== 2 || value.images || !value.heroVisible || !flagAligned) failures++;
      if (!normalMotion && (page === 'index.html' || page === 'en/index.html') && (value.loaderActive || !value.switcherVisible)) failures++;
      console.log(`${page} ${width}px overflow=${overflow} switch=${value.links} brokenImages=${value.images} heroVisible=${value.heroVisible} flagAligned=${flagAligned} flagSize=${value.flagSize} flagInset=${JSON.stringify(value.flagInset)}`);
      if (page !== 'index.html' && page !== 'en/index.html') {
        const cover = await send('Runtime.evaluate', {
          expression: `(() => { const cover=document.querySelector('.case-cover').getBoundingClientRect(); const content=document.querySelector('.case-cover__layout').getBoundingClientRect(); const back=document.querySelector('.back-link').getBoundingClientRect(); const title=document.querySelector('.case-cover h1').getBoundingClientRect(); const controlsClear=Math.min(back.right,title.right)-Math.max(back.left,title.left)<=1 || Math.min(back.bottom,title.bottom)-Math.max(back.top,title.top)<=1; return { height:Math.round(cover.height), minimum:Math.round(innerHeight*.95), contentFits:content.bottom<=cover.bottom+1, controlsClear }; })()`,
          returnByValue: true,
        });
        const state = cover.result.value;
        if (state.height + 1 < state.minimum || !state.contentFits || !state.controlsClear) failures++;
        console.log(`  cover ${JSON.stringify(state)}`);
      }
      if (page.endsWith('/web-design.html') && (width === 1366 || width === 390) && !normalMotion) {
        const reveal = await send('Runtime.evaluate', {
          expression: `(async () => { const sections=[...document.querySelectorAll('.web-design-personality')]; return Promise.all(sections.map(async section => { section.querySelector('.web-design-personality__reveal').click(); const card=section.querySelector('.web-design-personality__card.is-face-up'); const art=card?.querySelector('.web-design-personality__art'); const character=card?.querySelector('.web-design-personality__character'); const glass=card?.querySelector('.web-design-personality__glass'); const images=[art,character,glass].filter(Boolean); await Promise.all(images.map(image=>Promise.race([image.decode().catch(()=>{}),new Promise(r=>setTimeout(r,3000))]))); return { project:section.dataset.project, layered:!!card?.classList.contains('is-layered'), artReady:images.every(image=>!!image.naturalWidth), alt:!!(character||art)?.alt, ornament:card?.querySelectorAll('.web-design-personality__ornament img').length === 2, shadow:!!card?.querySelector('.web-design-personality__ornament-shadow')&&(!character||!!card?.querySelector('.web-design-personality__character-shadow')), depth:card?.querySelectorAll('.web-design-personality__depth-face').length === 5 }; })); })()`,
          awaitPromise: true, returnByValue: true,
        });
        const cards = reveal.result.value;
        if (cards.length !== 6 || cards.some((card) => !card.layered || !card.artReady || !card.alt || !card.ornament || !card.shadow || !card.depth)) failures++;
        console.log(`  archetype reveal ${JSON.stringify(cards)}`);
      }
      if (normalMotion && page === 'projetos/web-design.html' && width === 1366) {
        const flip = await send('Runtime.evaluate', {
          expression: `(async () => { const section=document.querySelector('.web-design-personality'); const card=section.querySelectorAll('.web-design-personality__card')[2]; const waitFor=className=>new Promise(resolve=>{ if(card.classList.contains(className)) return resolve(true); const observer=new MutationObserver(()=>{ if(card.classList.contains(className)){observer.disconnect();resolve(true);} }); observer.observe(card,{attributes:true,attributeFilter:['class']}); setTimeout(()=>{observer.disconnect();resolve(false);},4000); }); const turning=waitFor('is-flipping'); section.querySelector('.web-design-personality__reveal').click(); const started=await turning; const side=card.querySelector('.web-design-personality__depth-face--right'); const tilt=card.querySelector('.web-design-personality__tilt'); const flip=card.querySelector('.web-design-personality__flip'); await new Promise(r=>setTimeout(r,250)); const during={started,sideVisible:getComputedStyle(side).visibility==='visible',preserve3d:getComputedStyle(card.querySelector('.web-design-personality__float')).transformStyle==='preserve-3d',perspective:getComputedStyle(tilt).perspective==='700px',angled:Math.abs(parseFloat(gsap.getProperty(flip,'rotationX')))>1.5,drifting:Math.abs(parseFloat(gsap.getProperty(flip,'x')))>1.5}; const finished=await waitFor('is-face-up'); return {...during,finished,sideAfter:getComputedStyle(side).visibility==='visible',flippingCleared:!card.classList.contains('is-flipping'),angleReset:Math.abs(parseFloat(gsap.getProperty(flip,'rotationX')))<.01}; })()`,
          awaitPromise: true, returnByValue: true,
        });
        const state = flip.result.value;
        if (Object.values(state).some((value) => !value)) failures++;
        console.log(`  archetype flip ${JSON.stringify(state)}`);
        const edge = await send('Runtime.evaluate', { expression: `(() => { const card=document.querySelector('.web-design-personality__card.is-face-up'); const side=card.querySelector('.web-design-personality__depth-face--right'); return {thickness:getComputedStyle(card).getPropertyValue('--card-thickness').trim(),radius:getComputedStyle(side).borderTopLeftRadius,color:getComputedStyle(side).backgroundImage}; })()`, returnByValue: true });
        if (edge.result.value.thickness !== '4px' || parseFloat(edge.result.value.radius) <= 0 || !edge.result.value.color.includes('rgb(78, 87, 90)')) failures++;
        console.log(`  archetype edge ${JSON.stringify(edge.result.value)}`);
        if (process.env.AUDIT_SCREENSHOTS_DIR) {
          await send('Runtime.evaluate', { expression: `(() => { const section=document.querySelector('.web-design-personality'); section.querySelector('.web-design-personality__result').scrollIntoView({block:'center'}); const target=section.querySelector('.web-design-personality__card-destination').getBoundingClientRect(); section.querySelector('.web-design-personality__reveal').dispatchEvent(new PointerEvent('pointermove',{clientX:target.right-20,clientY:target.top+target.height*.35})); })()` });
          await delay(350);
          const image = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
          fs.writeFileSync(path.join(screenshots, 'archetype-tilted-1366.png'), Buffer.from(image.data, 'base64'));
        }
      }
      if (normalMotion && (page === 'index.html' || page === 'en/index.html')) {
        const hiddenDuringLoader = value.loaderActive && !value.switcherVisible && value.loaderImageReady;
        if (!hiddenDuringLoader) failures++;
        const afterLoader = await send('Runtime.evaluate', { expression: `(async () => { const start=performance.now(); let state; do { const el=document.querySelector('.language-switcher'); const style=getComputedStyle(el); state={ active:document.documentElement.classList.contains('home-loader-active'), visible:style.visibility === 'visible', opacity:style.opacity, elapsed:Math.round(performance.now()-start) }; if (!state.active && state.visible && style.opacity === '1') return state; await new Promise(r=>setTimeout(r,100)); } while (performance.now()-start < 6000); return state; })()`, awaitPromise: true, returnByValue: true });
        const revealed = !afterLoader.result.value.active && afterLoader.result.value.visible;
        if (!revealed) failures++;
        console.log(`  home loader hidden=${hiddenDuringLoader} revealed=${revealed} ${JSON.stringify(afterLoader.result.value)}`);
      }
      if (overflow > 1 || value.images) {
        const details = await send('Runtime.evaluate', {
          expression: `JSON.stringify({ offenders: [...document.querySelectorAll('*')].filter(e => { const r=e.getBoundingClientRect(); return (r.right > innerWidth + 1 && r.left < innerWidth && r.right < innerWidth + 160) || (r.left < -1 && r.right > 0); }).slice(-30).map(e => ({ tag:e.tagName, class:e.className?.baseVal ?? e.className, right:Math.round(e.getBoundingClientRect().right), left:Math.round(e.getBoundingClientRect().left) })), scrollContainers:[...document.querySelectorAll('*')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 0).slice(0, 20).map(e => ({ tag:e.tagName, class:e.className?.baseVal ?? e.className, sw:e.scrollWidth, cw:e.clientWidth })), broken:[...document.images].filter(i => i.currentSrc && i.complete && !i.naturalWidth).map(i => i.currentSrc) })`,
          returnByValue: true,
        });
        console.log(`  ${details.result.value}`);
      }
      if (!withoutJavaScript && (page === 'en/index.html' || page === 'en/projects/disruptive-innovations.html') && (width === 1366 || width === 390 || width === 320)) {
        const image = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
        fs.writeFileSync(path.join(screenshots, `${path.basename(page, '.html')}-${width}.png`), Buffer.from(image.data, 'base64'));
      }
      if (process.env.AUDIT_SCREENSHOTS_DIR && page === 'index.html' && width === 390) {
        await send('Runtime.evaluate', { expression: `document.querySelector('.language-switcher').open = true` });
        await delay(450);
        const expanded = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
        fs.writeFileSync(path.join(screenshots, `language-pt-expanded-${width}.png`), Buffer.from(expanded.data, 'base64'));
        await send('Runtime.evaluate', { expression: `document.querySelector('.language-switcher').open = false` });
      }
      if (!withoutJavaScript && width === 390 && page.startsWith('en/')) {
        const flow = await send('Runtime.evaluate', {
          expression: `(() => { const chooser=document.querySelector('.language-switcher'); chooser.dispatchEvent(new PointerEvent('pointerenter',{pointerType:'mouse'})); const hoverOpen=chooser.open; chooser.dispatchEvent(new PointerEvent('pointerleave',{pointerType:'mouse'})); const hoverClosed=!chooser.open; chooser.open=true; document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})); const closed=!chooser.open; const icons=chooser.querySelectorAll('summary img').length===1&&chooser.querySelectorAll('nav img').length===2&&[...chooser.querySelectorAll('img')].every(i=>i.complete&&i.naturalWidth>0); const toggle=document.querySelector('.menu-toggle'); let menu=true; if(toggle){toggle.click(); const opened=toggle.getAttribute('aria-expanded')==='true'; document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})); menu=opened && toggle.getAttribute('aria-expanded')==='false';} const hash=document.getElementById('projetos')?'#projetos':'#project-title'; location.hash=hash; const link=chooser.querySelector('a:not([aria-current])'); link.addEventListener('click',e=>e.preventDefault(),{once:true,capture:true}); link.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true})); return { hoverOpen, hoverClosed, closed, icons, menu, hash:link.hash===hash, motion:!!window.portfolioMotion, video: document.querySelector('.financas-final-product__toggle')?.getAttribute('aria-label') || null }; })()`,
          returnByValue: true,
        });
        const state = flow.result.value;
        if (!state.hoverOpen || !state.hoverClosed || !state.closed || !state.icons || !state.menu || !state.hash || !state.motion || (page.includes('disruptive') && !state.video?.startsWith('Play video'))) failures++;
        console.log(`  flow ${JSON.stringify(state)}`);
        if (process.env.AUDIT_SCREENSHOTS_DIR && page === 'en/index.html') {
          await send('Runtime.evaluate', { expression: `document.querySelector('.language-switcher').open = true` });
          await delay(450);
          const dropdown = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
          fs.writeFileSync(path.join(screenshots, `language-en-expanded-${width}.png`), Buffer.from(dropdown.data, 'base64'));
        }
      }
      if (normalMotion && width === 390 && page === 'en/index.html') {
        const timing = await send('Runtime.evaluate', {
          expression: `(async () => { const el=document.querySelector('.language-switcher'); el.open=false; await new Promise(r=>setTimeout(r,400)); el.dispatchEvent(new PointerEvent('pointerenter',{pointerType:'mouse'})); const size=()=>({width:Math.round(el.getBoundingClientRect().width),height:Math.round(el.getBoundingClientRect().height),open:el.open,css:getComputedStyle(el).height}); await new Promise(r=>setTimeout(r,90)); const first=size(); await new Promise(r=>setTimeout(r,190)); const second=size(); let final=size(); for(let i=0;i<20&&final.height<80;i++){await new Promise(r=>setTimeout(r,100));final=size();} return {first,second,final}; })()`,
          awaitPromise: true, returnByValue: true,
        });
        const state = timing.result.value;
        if (!(state.first.width > 32 && state.first.height === 32 && state.second.width === 116 && state.second.height > 32 && state.final.width === 116 && state.final.height >= state.second.height && state.final.height <= 80)) failures++;
        console.log(`  expansion ${JSON.stringify(state)}`);
        const closing = await send('Runtime.evaluate', {
          expression: `(async () => { const el=document.querySelector('.language-switcher'); const flag=el.querySelector('summary img'); await new Promise(r=>setTimeout(r,450)); const sample=()=>({icon:flag.getBoundingClientRect().left,offset:flag.getBoundingClientRect().left-el.getBoundingClientRect().left}); const positions=[sample()]; el.open=false; positions.push(sample()); for(let i=0;i<27;i++){await new Promise(requestAnimationFrame); positions.push(sample());} const jumps=positions.slice(1).map((p,i)=>p.icon-positions[i].icon); return {start:positions[0],end:positions.at(-1),maxJump:Math.max(...jumps),minJump:Math.min(...jumps),maxOffsetDrift:Math.max(...positions.map(p=>Math.abs(p.offset-positions[0].offset)))}; })()`,
          awaitPromise: true, returnByValue: true,
        });
        const closeState = closing.result.value;
        if (closeState.maxJump > 18 || closeState.minJump < -1 || closeState.maxOffsetDrift > 1 || Math.abs(closeState.end.icon-closeState.start.icon-84) > 1) failures++;
        console.log(`  closing ${JSON.stringify(closeState)}`);
      }
    }
  }
  if (exceptions.length) { failures += exceptions.length; console.log(`EXCEPTIONS ${JSON.stringify(exceptions.slice(0, 10))}`); }
  console.log(`FAILURES ${failures}`);
  if (failures) process.exitCode = 1;
} finally {
  ws?.close();
  browser.kill();
}
