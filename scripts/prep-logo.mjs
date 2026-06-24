// Remove o fundo branco da logo (→ alpha) e gera um recorte do monograma MF.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const SRC = 'src/assets/logo-mf.png';
const OUT_DIR = 'src/assets';
await mkdir(OUT_DIR, { recursive: true });

// amostra cantos p/ confirmar o fundo
const { data, info } = await sharp(SRC).raw().toBuffer({ resolveWithObject: true });
const px = (x, y) => {
  const i = (y * info.width + x) * info.channels;
  return [data[i], data[i + 1], data[i + 2]];
};
console.log('cantos:', px(2, 2), px(info.width - 3, 2), px(2, info.height - 3));

// knockout do branco → alpha (com rampa p/ antialias)
function knockout(buf, info) {
  const out = Buffer.alloc(info.width * info.height * 4);
  const ch = info.channels;
  for (let p = 0, q = 0; p < buf.length; p += ch, q += 4) {
    const r = buf[p], g = buf[p + 1], b = buf[p + 2];
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    // fundo é cinza-claro (~243): alpha 0 acima de 236, rampa 214..236
    let a = 255;
    if (lum >= 236) a = 0;
    else if (lum > 214) a = Math.round((1 - (lum - 214) / 22) * 255);
    out[q] = r; out[q + 1] = g; out[q + 2] = b; out[q + 3] = a;
  }
  return out;
}

const rgba = knockout(data, info);

// full transparente, recortado (trim) ao conteúdo
await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
  .png()
  .trim({ threshold: 10 })
  .toFile(`${OUT_DIR}/logo-mf-alpha.png`);

// monograma: recorta o centro, depois trim
const s = info.width;
const left = Math.round(s * 0.285);
const top = Math.round(s * 0.285);
const size = Math.round(s * 0.43);
await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
  .extract({ left, top, width: size, height: size })
  .trim({ threshold: 10 })
  .png()
  .toFile(`${OUT_DIR}/logo-monogram.png`);

for (const f of ['logo-mf-alpha.png', 'logo-monogram.png']) {
  const m = await sharp(`${OUT_DIR}/${f}`).metadata();
  console.log(f, '→', m.width + 'x' + m.height);
}
