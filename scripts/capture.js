const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const outDir = 'C:\\Users\\Hamda\\AppData\\Local\\Temp\\opencode\\shots';
const targets = [
  ['dermaguard', 'https://dermaguard-dee7.onrender.com/'],
  ['sentinel', 'https://sentinel-lolbins.onrender.com/'],
  ['cctv', 'https://shoplifting-event-recognition.onrender.com/'],
  ['chefgpt', 'https://chefgpt-l488.onrender.com/'],
  ['cineflex', 'https://cineflex-46p2.onrender.com/'],
];
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  for (const [name, url] of targets) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 120000 });
      await page.waitForTimeout(10000);
      const out = path.join(outDir, name + '-pw.png');
      await page.screenshot({ path: out });
      const text = (await page.locator('body').innerText()).replace(/\s+/g,' ').slice(0,120);
      console.log(name, fs.statSync(out).size, 'bytes |', text);
    } catch (e) { console.log(name, 'ERR', e.message.slice(0,120)); }
  }
  await browser.close();
})();
