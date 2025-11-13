const express = require("express");
const path = require("path");
const fs = require("fs");
const http = require("http");
const WebSocket = require("ws");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const PUBLIC_DIR = path.join(__dirname, "public");
const VIDEOS_DIR = path.join(PUBLIC_DIR, "videos");

app.use(express.static(PUBLIC_DIR));
app.use(express.json());

app.get("/api/videos", (req, res) => {
  const videosPath = path.join(PUBLIC_DIR, "videos.json");
  fs.readFile(videosPath, "utf8", (err, data) => {
    if (err) return res.json([]);
    try {
      res.json(JSON.parse(data));
    } catch {
      res.json([]);
    }
  });
});

app.get("/tv", (req, res) => res.sendFile(path.join(PUBLIC_DIR, "tv.html")));
app.get("/control", (req, res) => res.sendFile(path.join(PUBLIC_DIR, "control.html")));
app.get("/", (req, res) => res.redirect("/tv"));

wss.on("connection", (ws) => {
  console.log("Client connected");
  ws.on("message", (msg) => {
    try {
      const data = JSON.parse(msg);
      if (data.type === "broadcast") {
        const payload = JSON.stringify({ type: "popup", text: data.text, duration: data.duration || 10000 });
        wss.clients.forEach(c => { if (c.readyState === WebSocket.OPEN) c.send(payload); });
      }
    } catch(e) { console.error("Invalid message", e); }
  });
});

const PORT = 3000;
server.listen(PORT, () => console.log(`Server ready at http://localhost:${PORT}`));
