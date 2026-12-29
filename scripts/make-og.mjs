// Renders app/opengraph-image.png (1200×630) from HTML, using the portrait cut-out and the site fonts.
import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';
const cut = (await readFile('assets/portrait/cutout-graded.png')).toString('base64');
const html = `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,100..900&family=Geist:wght@400;500&family=Geist+Mono&display=block" rel="stylesheet">
<style>
 body{margin:0;width:1200px;height:630px;background:#050608;color:#e9e6df;font-family:Geist;overflow:hidden;position:relative}
 .glow{position:absolute;right:120px;top:40px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,#1d2328 0,#0a0c0e 55%,transparent 70%)}
 img{position:absolute;right:40px;bottom:-40px;height:640px}
 .fade{position:absolute;inset:auto 0 0 0;height:180px;background:linear-gradient(transparent,#050608)}
 h1{position:absolute;left:72px;top:150px;margin:0;font-family:Anybody;font-variation-settings:"wdth" 112,"wght" 640;font-size:116px;line-height:.92;letter-spacing:-.02em}
 p{position:absolute;left:76px;top:400px;width:520px;font-size:30px;line-height:1.3;color:rgba(233,230,223,.88);margin:0}
 .meta{position:absolute;left:76px;bottom:56px;font-family:'Geist Mono';font-size:20px;color:#8c9197}
 svg{position:absolute;left:72px;top:72px}
</style></head><body>
<div class="glow"></div><img src="data:image/png;base64,${cut}"><div class="fade"></div>
<svg width="88" height="48" viewBox="0 0 44 24"><path d="M1 12 L16 12 L19 12 L22 2 L25 22 L28 12 L43 12" fill="none" stroke="#57e6ff" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>
<h1>Mohammed<br>Shahab</h1>
<p>ML models, AI apps and the APIs behind them.</p>
<div class="meta">BS Data Science, PUCIT Lahore · open to internships</div>
</body></html>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'app/opengraph-image.png' });
await b.close();
await writeFile('app/opengraph-image.alt.txt', 'Mohammed Shahab: ML models, AI apps and the APIs behind them. Portrait on a dark background.');
console.log('og ok');
