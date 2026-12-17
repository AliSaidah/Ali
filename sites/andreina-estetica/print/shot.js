// node shot.js -> desk.png (1440x900 @2) e cel.png (390x844 @3)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const [name, opts] of [
    ['desk', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }],
    ['cel', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }],
  ]) {
    const p = await b.newPage(opts);
    await p.goto('file://' + __dirname + '/site.html');
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(400);
    await p.screenshot({ path: `${__dirname}/${name}.png` });
    await p.close();
  }
  await b.close();
})();
