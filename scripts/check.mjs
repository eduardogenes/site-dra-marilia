import { chromium } from 'playwright';

const BASE = process.env.URL || 'http://localhost:4321';
const OUT = process.env.OUT || '.';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

const errs = [];
page.on('console', (m) => {
  if (m.type() === 'error') errs.push(m.text());
});
page.on('pageerror', (e) => errs.push('PAGEERROR: ' + e.message));
page.on('requestfailed', (r) =>
  errs.push('REQFAIL: ' + r.url() + ' ' + (r.failure()?.errorText || ''))
);

await page.goto(BASE, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.evaluate(async () => {
  const s = innerHeight * 0.8;
  for (let y = 0; y < document.body.scrollHeight; y += s) {
    scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 110));
  }
  scrollTo(0, 0);
});
await page.waitForTimeout(1200);

const el = await page.$('#contato');
await el.scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
await el.screenshot({ path: `${OUT}/m-contato.png` });

// h1 único + landmarks
const audit = await page.evaluate(() => ({
  h1: document.querySelectorAll('h1').length,
  h2: document.querySelectorAll('h2').length,
  main: !!document.querySelector('main#conteudo'),
  header: !!document.querySelector('header'),
  footer: !!document.querySelector('footer'),
  imgsSemAlt: Array.from(document.querySelectorAll('img')).filter(
    (i) => !i.hasAttribute('alt')
  ).length,
}));

console.log('console/erros:', errs.length, errs.slice(0, 12));
console.log('audit:', JSON.stringify(audit));
await browser.close();
