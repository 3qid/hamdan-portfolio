const { chromium } = require('playwright');
const fs = require('fs');
const out = 'C:\\Users\\Hamda\\AppData\\Local\\Temp\\opencode\\shots\\cctv-pw.png';
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('https://shoplifting-event-recognition.onrender.com/', { waitUntil: 'domcontentloaded', timeout: 120000 });
  await page.waitForTimeout(30000);
  await page.screenshot({ path: out });
  const t = (await page.locator('body').innerText()).replace(/\s+/g,' ').slice(0,260);
  console.log(fs.statSync(out).size, 'bytes |', t);
  await browser.close();
})();
