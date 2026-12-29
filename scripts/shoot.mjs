// Screenshots every scene at several widths. Usage:
//   node scripts/shoot.mjs [baseUrl] [widths comma-separated] [--reduced]
import { chromium, devices } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = process.argv[2] || 'http://localhost:3210';
const widths = (process.argv[3] || '390,768,1440,1920').split(',').map(Number);
const reduced = process.argv.includes('--reduced');
const out = `design/screens${reduced ? '/reduced' : ''}`;
await mkdir(out, { recursive: true });

const shots = [
  ['hero', '#top', 0],
  ['pattern', '#pattern', 0.5],
  ['work-intro', '#work', 0],
  ['qarzwatch', '#work-qarzwatch', 0.97],
  ['rag', '#work-rag-pdf-chatbot', 0.97],
  ['truckmatch', '#work-truckmatch', 0.97],
  ['odi', '#work-odi-cricket', 0.97],
  ['smogcast', '#work-smogcast', 0.6],
  ['chicken', '#work-chicken-market', 0.97],
  ['journey', '#journey', 0.25],
  ['about', '#about', 0.3],
  ['signal', '#contact', 1],
];

const b = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist'] });
for (const w of widths) {
  const mobile = w < 768;
  const ctx = await b.newContext(
    mobile
      ? { ...devices['iPhone 13'], viewport: { width: w, height: 844 }, reducedMotion: reduced ? 'reduce' : 'no-preference' }
      : { viewport: { width: w, height: w >= 1920 ? 1080 : w >= 1440 ? 900 : 1024 }, reducedMotion: reduced ? 'reduce' : 'no-preference' },
  );
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await p.goto(base + '/', { waitUntil: 'load', timeout: 90000 });
  await p.waitForTimeout(5000);
  for (const [name, sel, f] of shots) {
    await p.evaluate(([sel, f]) => {
      const s = document.querySelector(sel);
      const y = s.getBoundingClientRect().top + scrollY + Math.max(0, s.offsetHeight - innerHeight) * f;
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
    }, [sel, f]);
    await p.waitForTimeout(name === 'hero' ? 500 : 2200);
    await p.screenshot({ path: `${out}/${w}-${name}.jpg`, type: 'jpeg', quality: 72, timeout: 90000 });
  }
  for (const path of ['/work/qarzwatch', '/work/chicken-market', '/work/truckmatch', '/archive', '/nope']) {
    await p.goto(base + path, { waitUntil: 'load', timeout: 90000 });
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `${out}/${w}-page${path.replace(/\//g, '-')}.jpg`, type: 'jpeg', quality: 72 });
  }
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log(`${w}px: horizontal overflow ${overflow}px, errors: ${[...new Set(errors)].filter((e) => !/404|Failed to load resource/.test(e)).slice(0, 4).join(' | ') || 'none'}`);
  await ctx.close();
}
await b.close();
