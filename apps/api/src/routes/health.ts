import { Router } from "express";
import { store } from "../store";

export const healthRoutes = Router();

healthRoutes.get("/", (_req, res) => {
  res.json({
    status: "ok",
    service: "clawd-api",
    version: "0.1.0",
    timestamp: new Date().toISOString(),
    agents: store.getAll().length,
    uptime: Math.floor(process.uptime()),
  });
});
