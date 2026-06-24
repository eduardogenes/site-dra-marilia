import { chromium } from 'playwright';

const BASE = process.env.URL || 'http://localhost:4321';
const OUT = process.env.OUT || '.';
const SETTLE = 2400;

const browser = await chromium.launch();

// rola até o fim em passos (dispara lazy-load + reveals) e volta ao topo
async function hydrate(page) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(SETTLE);
}

async function full(name, width, height) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await hydrate(page);
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
  await page.close();
  console.log('✓', name);
}

async function sections(prefix, width, height, list) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await hydrate(page);
  for (const [label, sel] of list) {
    const el = await page.$(sel);
    if (el) {
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(350);
      await el.screenshot({ path: `${OUT}/${prefix}-${label}.png` });
      console.log('✓', `${prefix}-${label}`);
    }
  }
  await page.close();
}

await full('desktop', 1440, 900);
await full('tablet', 820, 1100);
await full('mobile', 390, 844);

const D = [
  ['topo', '#topo'],
  ['abordagem', '#abordagem'],
  ['cuidado', '#cuidado'],
  ['sobre', '#sobre'],
  ['contato', '#contato'],
  ['fim', '.fim'],
  ['rodape', 'footer'],
];
await sections('sec', 1440, 960, D);

const M = [
  ['topo', '#topo'],
  ['abordagem', '#abordagem'],
  ['sobre', '#sobre'],
  ['contato', '#contato'],
  ['fim', '.fim'],
];
await sections('m', 390, 844, M);

await browser.close();
console.log('done');
