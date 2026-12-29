// End-to-end smoke test of the live demos. Prints what each returned.
import { chromium } from 'playwright';
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 } });
const p = await ctx.newPage();
const which = process.argv[2] || 'all';
const pdfPath = 'C:/Users/User/AppData/Local/Temp/claude/s/716035124770/scratchpad/sample.pdf';

if (which === 'all' || which === 'rag') {
  // a small PDF written for this test
  await p.setContent(`<h1>Kestrel Bakery handbook</h1><p>The bakery opens at 7 am on weekdays and 9 am on Sundays.</p><p>Sourdough is fed twice a day with rye flour.</p><p>Deliveries to the north side happen every Thursday.</p>`);
  await p.pdf({ path: pdfPath });
  await p.goto('https://syedshahabalii-ragchatbot.hf.space/', { waitUntil: 'networkidle', timeout: 120000 });
  await p.setInputFiles('input[type=file]', pdfPath);
  await p.waitForTimeout(4000);
  await p.getByRole('button', { name: 'Build Index' }).click();
  await p.waitForTimeout(8000);
  await p.getByPlaceholder(/ask/i).first().fill('When does the bakery open on Sundays?').catch(async () => {
    await p.locator('textarea').last().fill('When does the bakery open on Sundays?');
  });
  await p.getByRole('button', { name: /^Ask$/ }).click();
  await p.waitForTimeout(15000);
  await p.screenshot({ path: 'assets/shots/rag-answer.png' });
  console.log('RAG:', (await p.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 900));
}
if (which === 'all' || which === 'travel') {
  await p.goto('https://syedshahabalii-chatbot.hf.space/', { waitUntil: 'networkidle', timeout: 120000 });
  await p.locator('textarea').first().fill('Plan one day in Lahore for a history lover.');
  await p.getByRole('button', { name: 'Send' }).click();
  await p.waitForTimeout(15000);
  await p.screenshot({ path: 'assets/shots/travel-answer.png' });
  console.log('TRAVEL:', (await p.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 700));
}
if (which === 'all' || which === 'qarz') {
  await p.goto('https://syedshahabalii-qarzwatch.hf.space/', { waitUntil: 'networkidle', timeout: 120000 });
  await p.waitForTimeout(3000);
  await p.screenshot({ path: 'assets/shots/qarzwatch-full.png', fullPage: true });
  console.log('QARZ:', (await p.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 1500));
}
await b.close();
