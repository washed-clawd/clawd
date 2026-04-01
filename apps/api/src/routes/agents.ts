import { Router, Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { store } from "../store";
import { Agent, CreateAgentBody, InstallSkillBody, AgentPhase } from "../types";

export const agentRoutes = Router();

const VALID_SKILLS = [
  "weather", "search", "memory", "alpha-pack", "degen-pack",
  "quant-pack", "calculator", "web-fetch",
];

const VALID_PHASES: AgentPhase[] = ["RUNNING", "SLEEPING", "SUSPENDED"];

// GET /agents — list all agents
agentRoutes.get("/", (_req: Request, res: Response) => {
  const agents = store.getAll();
  res.json({ agents, total: agents.length });
});

// POST /agents — create a new agent
agentRoutes.post("/", (req: Request, res: Response) => {
  const { name, telegramToken, skills = [], tier = "free", region = "us-central1" } =
    req.body as CreateAgentBody;

  // Validation
  if (!name || typeof name !== "string" || name.trim().length < 2 || name.trim().length > 64) {
    return res.status(400).json({ error: "name must be 2–64 characters" });
  }
  if (!telegramToken || typeof telegramToken !== "string" || telegramToken.trim().length < 20) {
    return res.status(400).json({ error: "telegramToken is required and must be valid" });
  }

  const id = `agt_${uuidv4().replace(/-/g, "").slice(0, 16)}`;
  const now = new Date().toISOString();

  const agent: Agent = {
    id,
    userId: "user_demo", // TODO: extract from JWT auth header
    name: name.trim(),
    tier,
    phase: "PROVISIONING",
    region,
    skills: (skills as string[]).map((s: string) => ({
      name: s,
      version: "latest",
      enabled: true,
      installedAt: now,
    })),
    createdAt: now,
    updatedAt: now,
    lastActive: now,
    startedAt: now,
    telegramBotUsername: `${name.trim().toLowerCase().replace(/\s+/g, "_")}_clawd_bot`,
    walletEnabled: false,
    podName: `agent-${id}`,
    namespace: `clawd-agent-${id}`,
  };

  store.set(agent);

  // Simulate phase transition: PROVISIONING → RUNNING after 15s
  // In production: K8s operator watches ClawdAgent CRD and reconciles
  setTimeout(() => {
    store.update(id, { phase: "RUNNING" });
    console.log(`[agent:${id}] Phase → RUNNING`);
  }, 15000);

  res.status(201).json({
    agent,
    message: "Agent provisioning started. It will be live within 90 seconds.",
    webhookUrl: `https://api.clawd.io/webhooks/telegram/${id}`,
    dashboardUrl: `https://app.clawd.io/dashboard?agent=${id}`,
  });
});

// GET /agents/:id — get agent status
agentRoutes.get("/:id", (req: Request, res: Response) => {
  const agent = store.get(req.params.id);
  if (!agent) return res.status(404).json({ error: "Agent not found" });
  res.json({ agent });
});

// PATCH /agents/:id — update agent (phase, name, etc.)
agentRoutes.patch("/:id", (req: Request, res: Response) => {
  const agent = store.get(req.params.id);
  if (!agent) return res.status(404).json({ error: "Agent not found" });

  const { phase, name } = req.body as { phase?: AgentPhase; name?: string };

  const patch: Partial<Agent> = {};

  if (phase) {
    if (!VALID_PHASES.includes(phase)) {
      return res.status(400).json({
        error: `Invalid phase. Must be one of: ${VALID_PHASES.join(", ")}`,
      });
    }
    patch.phase = phase;
  }

  if (name) {
    if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 64) {
      return res.status(400).json({ error: "name must be 2–64 characters" });
    }
    patch.name = name.trim();
  }

  const updated = store.update(req.params.id, patch);
  res.json({ agent: updated, message: "Agent updated" });
});

// DELETE /agents/:id — terminate agent
agentRoutes.delete("/:id", (req: Request, res: Response) => {
  const agent = store.get(req.params.id);
  if (!agent) return res.status(404).json({ error: "Agent not found" });

  // Mark as terminated first, then cleanup
  store.update(req.params.id, { phase: "TERMINATED" });

  // Simulate cleanup delay
  setTimeout(() => {
    store.delete(req.params.id);
    console.log(`[agent:${req.params.id}] Cleaned up from store`);
  }, 60000);

  // In production: delete K8s namespace, revoke Telegram webhook, clean secrets
  res.json({
    success: true,
    message: `Agent ${req.params.id} terminated. Kubernetes resources will be cleaned up within 60 seconds.`,
    terminatedAt: new Date().toISOString(),
  });
});

// GET /agents/:id/skills — list skills
agentRoutes.get("/:id/skills", (req: Request, res: Response) => {
  const agent = store.get(req.params.id);
  if (!agent) return res.status(404).json({ error: "Agent not found" });
  res.json({ agentId: agent.id, skills: agent.skills });
});

// POST /agents/:id/skills — install a skill
agentRoutes.post("/:id/skills", (req: Request, res: Response) => {
  const agent = store.get(req.params.id);
  if (!agent) return res.status(404).json({ error: "Agent not found" });

  const { skill, version = "latest" } = req.body as InstallSkillBody;

  if (!skill || typeof skill !== "string") {
    return res.status(400).json({ error: "skill name is required" });
  }
  if (!VALID_SKILLS.includes(skill)) {
    return res.status(400).json({
      error: `Unknown skill: ${skill}`,
      available: VALID_SKILLS,
    });
  }
  if (agent.skills.some((s) => s.name === skill)) {
    return res.status(409).json({ error: `Skill "${skill}" is already installed` });
  }

  const newSkill = {
    name: skill,
    version,
    enabled: true,
    installedAt: new Date().toISOString(),
  };

  store.update(req.params.id, {
    skills: [...agent.skills, newSkill],
  });

  // In production: pull skill bundle from registry, inject into pod via reload signal
  res.status(201).json({
    skill: newSkill,
    message: `Skill "${skill}" installed. Agent will reload in ~5 seconds.`,
    reloadEta: 5,
  });
});

// DELETE /agents/:id/skills/:skillName — uninstall a skill
agentRoutes.delete("/:id/skills/:skillName", (req: Request, res: Response) => {
  const agent = store.get(req.params.id);
  if (!agent) return res.status(404).json({ error: "Agent not found" });

  const { skillName } = req.params;

  if (!agent.skills.some((s) => s.name === skillName)) {
    return res.status(404).json({ error: `Skill "${skillName}" not installed` });
  }

  store.update(req.params.id, {
    skills: agent.skills.filter((s) => s.name !== skillName),
  });

  res.json({
    success: true,
    message: `Skill "${skillName}" removed from agent ${req.params.id}.`,
  });
});
