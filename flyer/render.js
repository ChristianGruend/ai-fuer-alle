const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await p.goto('file:///home/claude/ai-fuer-alle/flyer/flyer.html');
  await p.pdf({ path: 'Flyer Echt oder KI.pdf', format: 'A4', printBackground: true });
  await p.screenshot({ path: 'Flyer Echt oder KI.jpg', type: 'jpeg', quality: 90, fullPage: false });
  await b.close();
})();
