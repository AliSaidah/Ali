const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 1600 } });
await p.goto('file://' + __dirname + '/placa-src.html'); await p.waitForTimeout(800);
await p.screenshot({ path: __dirname + '/assets/placa.png' }); await b.close(); })();
