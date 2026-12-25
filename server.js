const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT) || 4345;
const PUBLIC_DIR = path.join(__dirname, "public");
const DATA_FILE = path.join(__dirname, "data", "pyq-bank.json");
const DROPS_FILE = path.join(__dirname, "data", "daily-drops.json");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon"
};

function loadBank() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function loadDrops() {
  if (!fs.existsSync(DROPS_FILE)) {
    return { timezone: "Asia/Kolkata", latestDate: null, drops: [] };
  }
  return JSON.parse(fs.readFileSync(DROPS_FILE, "utf8"));
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (urlPath === "/api/health") {
    const bank = loadBank();
    const drops = loadDrops();
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify({
        ok: true,
        examsCount: bank.exams.length,
        totalQuestions: bank.exams.reduce((acc, ex) => acc + ex.questions.length, 0),
        latestDropDate: drops.latestDate || null
      })
    );
    return;
  }

  if (urlPath === "/api/exams" || urlPath === "/data/pyq-bank.json") {
    const bank = loadBank();
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(bank));
    return;
  }

  if (urlPath === "/api/daily-drops" || urlPath === "/data/daily-drops.json") {
    const drops = loadDrops();
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(drops));
    return;
  }

  if (urlPath.startsWith("/api/exams/")) {
    const id = decodeURIComponent(urlPath.replace("/api/exams/", "").replace(/\/+$/, ""));
    const bank = loadBank();
    const exam = bank.exams.find((e) => e.id === id);
    if (!exam) {
      res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: "Exam track not found" }));
      return;
    }
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(exam));
    return;
  }

  const safePath = urlPath === "/" ? "/index.html" : urlPath;
  const resolved = path.normalize(path.join(PUBLIC_DIR, safePath));
  if (!resolved.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    res.end("Forbidden");
    return;
  }

  fs.readFile(resolved, (err, content) => {
    if (err) {
      // Fallback to SPA index.html for unknown client routes
      if (err.code === "ENOENT" && !path.extname(resolved)) {
        fs.readFile(path.join(PUBLIC_DIR, "index.html"), (idxErr, idxContent) => {
          if (idxErr) {
            res.writeHead(500);
            res.end("Server Error");
            return;
          }
          res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
          res.end(idxContent);
        });
        return;
      }
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not Found");
      return;
    }

    const ext = path.extname(resolved).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  const bank = loadBank();
  console.log(
    `Odisha Mock Test Studio running at http://localhost:${PORT} (${bank.exams.length} separated exams, ${bank.exams.reduce((a, b) => a + b.questions.length, 0)} verified PYQs)`
  );
});
