// Renders accounts-audit-mockup.html to src/images/projects/hellofresh-audit.png (1280x720).
// Usage: node render-accounts-audit.js   (needs playwright-core and a Chrome at CHROME_PATH)
const { chromium } = require('playwright-core');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.join(__dirname, 'accounts-audit-mockup.html'));
  await p.waitForTimeout(500);
  await p.screenshot({ path: '/tmp/accounts-audit-2x.png' });
  await b.close();
})();
