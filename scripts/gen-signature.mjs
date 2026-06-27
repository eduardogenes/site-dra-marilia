// Gera o path SVG da assinatura "Marília Façanha" a partir da fonte Allura,
// para animar o traçado (stroke-dashoffset) como se estivesse sendo escrita.
import opentype from 'opentype.js';
import { writeFileSync, readFileSync } from 'node:fs';

const FONT = 'node_modules/@fontsource/allura/files/allura-latin-400-normal.woff';
const TEXT = 'Marília Façanha';
const SIZE = 200;
const PAD = 24;

const buf = readFileSync(FONT);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));

// Composição manual com x ARREDONDADO: o getPath do opentype.js gera NaN
// nos pontos das letras pingadas (í / i) quando posicionadas em x fracionário.
const path = new opentype.Path();
let cursor = 0;
for (const ch of [...TEXT]) {
  const glyph = font.charToGlyph(ch);
  path.extend(glyph.getPath(Math.round(cursor), 0, SIZE));
  cursor += (glyph.advanceWidth / font.unitsPerEm) * SIZE;
}
const d = path.toPathData(2);
if (d.includes('NaN')) throw new Error('path contém NaN — abortando');
const bb = path.getBoundingBox();

const x = Math.floor(bb.x1 - PAD);
const y = Math.floor(bb.y1 - PAD);
const w = Math.ceil(bb.x2 - bb.x1 + PAD * 2);
const h = Math.ceil(bb.y2 - bb.y1 + PAD * 2);
const viewBox = `${x} ${y} ${w} ${h}`;

const out = `// GERADO por scripts/gen-signature.mjs — assinatura "Marília Façanha" (Allura)
export const signatureViewBox = '${viewBox}';
export const signaturePath =
  '${d}';
`;
writeFileSync('src/data/signature.ts', out);
console.log('viewBox:', viewBox, '| dlen:', d.length);
