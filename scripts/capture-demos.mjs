// Captures real screenshots of the live demos. Usage: node scripts/capture-demos.mjs [name=url ...]
import { chromium } from 'playwright';
const out = 'assets/shots';
const all = {
  rag: 'https://syedshahabalii-ragchatbot.hf.space/',
  travel: 'https://syedshahabalii-chatbot.hf.space/',
  odi: 'https://syedshahabalii-odi-cricket-bowling.hf.space/',
  qarzwatch: 'https://syedshahabalii-qarzwatch.hf.space/',
  truckmatch: 'https://truckmatch-web.vercel.app/',
  tictactoe: 'https://tictactoe-arena-9ece4.web.app/',
};
const pick = process.argv.slice(2);
const sites = pick.length ? Object.fromEntries(pick.map((k) => [k, all[k]])) : all;
const b = await chromium.launch();
for (const [k, u] of Object.entries(sites)) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message.slice(0, 120)));
  try {
    const r = await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await p.waitForTimeout(k === 'tictactoe' ? 12000 : 9000);
    await p.screenshot({ path: `${out}/${k}.png` });
    const text = (await p.locator('body').innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 300);
    console.log(`${k} status=${r?.status()} title="${await p.title()}" errors=${errors.length}\n   ${text}`);
  } catch (e) { console.log(`${k} FAIL ${e.message.slice(0, 100)}`); }
  await ctx.close();
}
await b.close();
