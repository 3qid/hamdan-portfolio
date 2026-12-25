const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const outDir = path.join(__dirname, "..", "out");
const mime = { ".html": "text/html", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".css": "text/css", ".js": "application/javascript", ".xml": "application/xml", ".txt": "text/plain", ".ico": "image/x-icon", ".webp": "image/webp" };

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split("?")[0]);
  let file = path.join(outDir, urlPath);
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  const missing = !fs.existsSync(file);
  if (missing && !path.extname(file)) file = path.join(outDir, "404", "index.html");
  if (!fs.existsSync(file)) { res.writeHead(404); res.end("Not Found"); return; }
  res.writeHead(missing ? 404 : 200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});

const pages = ["/", "/case-studies/larnce-store", "/case-studies/pastevin", "/case-studies/cineflex"];
const widths = [360, 768, 1440];

(async () => {
  await new Promise((r) => server.listen(4179, r));
  const base = "http://127.0.0.1:4179";
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
    args: ["--no-sandbox"],
  });
  let failures = [];

  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    for (const route of pages) {
      const errors = [];
      page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
      page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
      const resp = await page.goto(base + route, { waitUntil: "networkidle" });
      if (!resp || resp.status() !== 200) failures.push(`${width} ${route}: HTTP ${resp && resp.status()}`);
      await page.evaluate(async () => {
        for (const img of Array.from(document.images)) img.loading = "eager";
        window.scrollTo(0, document.body.scrollHeight);
      });
      await page.waitForTimeout(400);
      const broken = await page.evaluate(() =>
        Array.from(document.images).filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute("src"))
      );
      if (broken.length) failures.push(`${width} ${route}: broken images ${broken.join(",")}`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      if (overflow) failures.push(`${width} ${route}: horizontal overflow`);
      if (errors.length) failures.push(`${width} ${route}: console errors ${errors.join(" | ")}`);
      const internal = await page.evaluate(() =>
        Array.from(document.querySelectorAll('a[href^="/"]')).map((a) => a.getAttribute("href"))
      );
      for (const href of new Set(internal)) {
        const r = await page.request.get(base + href);
        if (r.status() !== 200) failures.push(`${width} ${route}: link ${href} -> ${r.status()}`);
      }
      if (width === 1440 && route === "/") {
        const title = await page.title();
        const desc = await page.locator('meta[name="description"]').getAttribute("content");
        const og = await page.locator('meta[property="og:image"]').getAttribute("content");
        if (!title) failures.push("missing title");
        if (!desc) failures.push("missing description");
        if (!og) failures.push("missing og:image");
        await page.keyboard.press("Tab");
        const firstFocus = await page.evaluate(() => document.activeElement && document.activeElement.textContent.trim());
        if (!/Skip to main content/.test(firstFocus || "")) failures.push("keyboard: first Tab not skip link: " + firstFocus);
        await page.keyboard.press("Tab");
        const secondFocus = await page.evaluate(() => document.activeElement && document.activeElement.tagName);
        if (secondFocus !== "A") failures.push("keyboard: second Tab not a link");
      }
      page.removeAllListeners("console");
      page.removeAllListeners("pageerror");
    }
    await context.close();
  }

  for (const f of ["/robots.txt", "/sitemap.xml", "/og.png"]) {
    const r = await browser.newContext().then((c) => c.request.get(base + f));
    if (r.status() !== 200) failures.push(`${f} -> ${r.status()}`);
  }
  const notFound = await browser.newContext().then(async (c) => {
    const p = await c.newPage();
    const r = await p.goto(base + "/does-not-exist");
    const txt = await p.locator("h1").innerText();
    await c.close();
    return { status: r.status(), txt };
  });
  if (notFound.status !== 404 || !/Page not found/.test(notFound.txt)) {
    failures.push(`404 page: status ${notFound.status} h1 "${notFound.txt}"`);
  }

  await browser.close();
  server.close();
  if (failures.length) {
    console.log("FAILURES:\n" + failures.join("\n"));
    process.exitCode = 1;
  } else {
    console.log("PLAYWRIGHT PASS: 4 pages x 3 widths (360/768/1440), links, images, console, keyboard, SEO files, 404");
  }
})();
