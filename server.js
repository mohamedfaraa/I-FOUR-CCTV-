const express = require("express");
const helmet = require("helmet");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "32kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "I FOUR CCTV", liveStreaming: "not_configured" });
});

// Demo endpoint only. Replace with authenticated, tenant-scoped database logic.
app.get("/api/plans", (_req, res) => {
  res.json([
    { name: "Free Trial", duration: "7 days", cameras: 1 },
    { name: "Basic", duration: "Monthly / Yearly", cameras: 2 },
    { name: "Professional", duration: "Monthly / Yearly", cameras: 5 },
    { name: "Business", duration: "Monthly / Yearly", cameras: 20 },
    { name: "Enterprise", duration: "Custom", cameras: "Fair-use unlimited" }
  ]);
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`I FOUR CCTV starter running at http://localhost:${PORT}`);
});