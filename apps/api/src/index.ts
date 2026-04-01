import express from "express";
import cors from "cors";
import { agentRoutes } from "./routes/agents";
import { healthRoutes } from "./routes/health";

const app = express();
const PORT = process.env.PORT ?? 3001;

// Middleware
app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://clawd.io",
    process.env.ALLOWED_ORIGIN ?? "*",
  ],
  credentials: true,
}));
app.use(express.json({ limit: "1mb" }));

// Request logging
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Routes
app.use("/health", healthRoutes);
app.use("/agents", agentRoutes);

// 404
app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("[ERROR]", err.message);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`\n🤖 Clawd API running on http://localhost:${PORT}`);
  console.log(`   GET  /health`);
  console.log(`   GET  /agents`);
  console.log(`   POST /agents`);
  console.log(`   GET  /agents/:id`);
  console.log(`   DEL  /agents/:id`);
  console.log(`   POST /agents/:id/skills`);
});
