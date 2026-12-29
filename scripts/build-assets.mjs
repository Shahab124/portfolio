// Builds every derived image from the portrait copy and the demo screenshots.
// Never touches ../content (the original portrait). Run: node scripts/build-assets.mjs
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

const SRC_CUTOUT = 'assets/portrait/cutout.png'; // background removed by scripts/cutout.py
const OUT = 'public/media';
await mkdir(OUT, { recursive: true });
await mkdir('public/particles', { recursive: true });

// 1. Grade: lift exposure a touch, gentle contrast, light sharpening. No hue or saturation
//    change, so skin tone stays exactly as photographed.
const graded = await sharp(SRC_CUTOUT)
  .modulate({ brightness: 1.06 })
  .linear(1.06, -5)
  .sharpen({ sigma: 0.7 })
  .png()
  .toBuffer();
await writeFile('assets/portrait/cutout-graded.png', graded);
const { width: W, height: H } = await sharp(graded).metadata();

// 2. Studio version: the cut-out on a soft charcoal backdrop with a key light behind the head.
const backdrop = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="g" cx="0.52" cy="0.3" r="0.75">
      <stop offset="0" stop-color="#2a2f35"/><stop offset="0.45" stop-color="#15181c"/><stop offset="1" stop-color="#060708"/>
    </radialGradient>
    <radialGradient id="w" cx="0.18" cy="0.9" r="0.5">
      <stop offset="0" stop-color="#d9536a" stop-opacity="0.10"/><stop offset="1" stop-color="#d9536a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/><rect width="100%" height="100%" fill="url(#w)"/>
</svg>`);
await sharp(backdrop).composite([{ input: graded }]).jpeg({ quality: 92, mozjpeg: true })
  .toFile('assets/portrait/studio.jpg');

// 3. Tight head-and-shoulders crop for About (from the studio version).
await sharp('assets/portrait/studio.jpg')
  .extract({ left: 250, top: 120, width: 760, height: 950 })
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile('assets/portrait/about-crop.jpg');

// 4. Halftone of the face crop, drawn as an SVG of dots (crisp at any size, tiny file).
{
  const cols = 64;
  const { data, info } = await sharp('assets/portrait/about-crop.jpg')
    .resize(cols).greyscale().raw().toBuffer({ resolveWithObject: true });
  const cell = 10;
  let dots = '';
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
    const v = data[y * info.width + x] / 255;
    const r = Math.pow(v, 1.15) * cell * 0.62;
    if (r > 0.35) dots += `<circle cx="${x * cell + cell / 2}" cy="${y * cell + cell / 2}" r="${r.toFixed(2)}"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${info.width * cell} ${info.height * cell}" fill="#E9E6DF">${dots}</svg>`;
  await writeFile(`${OUT}/portrait-halftone.svg`, svg);
}

// 5. Particle targets: importance-sample the cut-out (alpha mask × brightness + edges).
//    Output: Float32 [u, v, brightness] per point, u/v in 0..1 image space.
{
  const SW = 300, SH = Math.round(300 * H / W);
  const { data } = await sharp(graded).resize(SW, SH).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const lum = new Float32Array(SW * SH), alpha = new Float32Array(SW * SH);
  for (let i = 0; i < SW * SH; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    lum[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    alpha[i] = data[i * 4 + 3] / 255;
  }
  const weight = new Float32Array(SW * SH);
  let total = 0;
  for (let y = 1; y < SH - 1; y++) for (let x = 1; x < SW - 1; x++) {
    const i = y * SW + x;
    if (alpha[i] < 0.5) continue;
    const gx = lum[i + 1] - lum[i - 1], gy = lum[i + SW] - lum[i - SW];
    const edge = Math.min(1, Math.hypot(gx, gy) * 4);
    const w = 0.12 + Math.pow(lum[i], 1.4) * 1.6 + edge * 1.1;
    weight[i] = w; total += w;
  }
  const cdf = new Float64Array(SW * SH);
  let acc = 0;
  for (let i = 0; i < SW * SH; i++) { acc += weight[i]; cdf[i] = acc / total; }
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const make = (n) => {
    const out = new Float32Array(n * 3);
    for (let k = 0; k < n; k++) {
      const t = rand();
      let lo = 0, hi = cdf.length - 1;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (cdf[mid] < t) lo = mid + 1; else hi = mid; }
      const x = lo % SW, y = Math.floor(lo / SW);
      out[k * 3] = (x + rand()) / SW;
      out[k * 3 + 1] = (y + rand()) / SH;
      out[k * 3 + 2] = lum[lo];
    }
    return out;
  };
  // ponytail: one sample set per particle budget; regenerate if the budgets in lib/quality.ts change
  for (const n of [16384, 6144]) await writeFile(`public/particles/portrait-${n}.bin`, Buffer.from(make(n).buffer));
  await writeFile('public/particles/meta.json', JSON.stringify({ aspect: W / H }));
}

console.log('assets built', W, H);
