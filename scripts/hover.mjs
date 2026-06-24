import { chromium } from 'playwright';

const OUT = process.env.OUT || '.';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:4321', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(2400);

// zoom do retrato no hover
await page.hover('.hero__plate img').catch(() => {});
await page.waitForTimeout(700);
await page.locator('#topo').screenshot({ path: `${OUT}/hover-hero.png` });

// sheen no botão (captura no meio da varredura)
const cta = page.locator('.hero__actions .cta--solid');
await cta.hover();
await page.waitForTimeout(130);
await page.locator('.hero__actions').screenshot({ path: `${OUT}/hover-cta.png` });

console.log('done');
await browser.close();
