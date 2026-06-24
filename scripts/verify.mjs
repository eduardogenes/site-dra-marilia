import { chromium } from 'playwright';

const OUT = process.env.OUT || '.';
const browser = await chromium.launch();

// 1) reduced-motion: nada pode ficar oculto/sem animar
const rm = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 900 } });
const p1 = await rm.newPage();
await p1.goto('http://localhost:4321', { waitUntil: 'networkidle' });
await p1.evaluate(() => document.fonts.ready);
await p1.waitForTimeout(700);
// sem scroll: as seções abaixo da dobra devem estar VISÍVEIS (reveal não pode esconder)
const hidden = await p1.evaluate(() => {
  const els = Array.from(document.querySelectorAll('[data-reveal]'));
  return els.filter((e) => getComputedStyle(e).opacity === '0').length;
});
console.log('reduced-motion: elementos [data-reveal] ocultos =', hidden);
await p1.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await p1.waitForTimeout(500);
await p1.screenshot({ path: `${OUT}/rm-bottom.png`, fullPage: false });
await rm.close();

// 2) headline do hero no breakpoint de tablet (sem overflow)
for (const w of [768, 820, 1023]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 800 } });
  const p = await ctx.newPage();
  await p.goto('http://localhost:4321', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  const o = await p.evaluate(() => {
    const h = document.querySelector('.hero__title');
    return h ? { sw: h.scrollWidth, cw: h.clientWidth, over: h.scrollWidth > h.clientWidth + 1 } : null;
  });
  console.log(`hero @${w}px:`, JSON.stringify(o));
  await ctx.close();
}

await browser.close();
console.log('done');
