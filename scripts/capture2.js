const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const outDir = 'C:\\Users\\Hamda\\AppData\\Local\\Temp\\opencode\\shots';
const targets = [
  ['sentinel', 'https://sentinel-lolbins.onrender.com/'],
  ['cctv', 'https://shoplifting-event-recognition.onrender.com/'],
];
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  for (const [name, url] of targets) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 120000 });
      for (let i=0;i<6;i++) {
        await page.waitForTimeout(5000);
        const t = (await page.locator('body').innerText()).replace(/\s+/g,' ').trim();
        if (!/^Skip to main content Stop/.test(t)) break;
      }
      const out = path.join(outDir, name + '-pw.png');
      await page.screenshot({ path: out });
      const text = (await page.locator('body').innerText()).replace(/\s+/g,' ').slice(0,180);
      console.log(name, fs.statSync(out).size, 'bytes |', text);
    } catch (e) { console.log(name, 'ERR', e.message.slice(0,120)); }
  }
  await browser.close();
})();
