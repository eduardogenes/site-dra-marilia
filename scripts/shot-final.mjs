import { chromium } from 'playwright';
const OUT = process.env.OUT || '.';
const URL = process.env.URL || 'http://localhost:4321';
const b = await chromium.launch();

const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto(URL, { waitUntil: 'networkidle' });
await p.waitForTimeout(4000);
await p.locator('#topo').screenshot({ path: `${OUT}/final-hero.png` });

const rc = await b.newContext({ viewport: { width: 980, height: 620 }, reducedMotion: 'reduce' });
const r = await rc.newPage();
await r.goto(URL, { waitUntil: 'networkidle' });
await r.waitForTimeout(500);
await r.screenshot({ path: `${OUT}/final-rm.png`, clip: { x: 40, y: 80, width: 600, height: 170 } });

const m = await b.newPage({ viewport: { width: 390, height: 844 } });
await m.goto(URL, { waitUntil: 'networkidle' });
await m.waitForTimeout(4000);
await m.locator('#topo').screenshot({ path: `${OUT}/final-mobile.png` });
const ov = await m.evaluate(() => document.body.scrollWidth > document.body.clientWidth);
console.log('overflow mobile:', ov);

await b.close();
