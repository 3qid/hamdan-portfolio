const http = require("http");
const fs = require("fs");
const path = require("path");

const outDir = path.join(__dirname, "..", "out");
const mime = { ".html": "text/html; charset=utf-8", ".png": "image/png", ".css": "text/css", ".js": "application/javascript", ".xml": "application/xml", ".txt": "text/plain", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split("?")[0]);
  let file = path.join(outDir, urlPath);
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  const missing = !fs.existsSync(file);
  if (missing && !path.extname(file)) file = path.join(outDir, "404", "index.html");
  if (!fs.existsSync(file)) { res.writeHead(404); res.end("Not Found"); return; }
  res.writeHead(missing ? 404 : 200, {
    "Content-Type": mime[path.extname(file)] || "application/octet-stream",
    "Cache-Control": "public, max-age=3600",
  });
  fs.createReadStream(file).pipe(res);
});

const port = Number(process.env.PORT || 4183);
server.listen(port, () => console.log("serving out/ on " + port));
