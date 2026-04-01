import { v4 as uuidv4 } from "uuid";

// ─── Types (inline to avoid cross-package dep in scaffold) ───────────────────

export type AgentPhase =
  | "PROVISIONING"
  | "RUNNING"
  | "SLEEPING"
  | "SUSPENDED"
  | "TERMINATED";

export type AgentTier = "free" | "starter" | "pro" | "power" | "enterprise";

export interface AgentSkill {
  name: string;
  version: string;
  enabled: boolean;
  installedAt: string;
}

export interface Agent {
  id: string;
  userId: string;
  name: string;
  tier: AgentTier;
  phase: AgentPhase;
  region: string;
  skills: AgentSkill[];
  createdAt: string;
  updatedAt: string;
  lastActive?: string;
  startedAt?: string;
  podName?: string;
  telegramBotUsername?: string;
  walletEnabled: boolean;
}

// ─── In-Memory Store (stub — replace with CockroachDB in production) ─────────

const agents = new Map<string, Agent>();

// Seed a demo agent so dashboard isn't empty
const demoAgent: Agent = {
  id: "agent-demo01",
  userId: "usr_demo",
  name: "Demo Agent",
  tier: "pro",
  phase: "RUNNING",
  region: "us-central1",
  skills: [
    { name: "weather", version: "1.2.0", enabled: true, installedAt: new Date().toISOString() },
    { name: "search", version: "2.1.0", enabled: true, installedAt: new Date().toISOString() },
    { name: "alpha-pack", version: "3.1.0", enabled: true, installedAt: new Date().toISOString() },
  ],
  createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  updatedAt: new Date().toISOString(),
  startedAt: new Date(Date.now() - 3600000).toISOString(),
  lastActive: new Date(Date.now() - 300000).toISOString(),
  podName: "agent-demo01-7d9f8",
  telegramBotUsername: "demo_clawd_bot",
  walletEnabled: false,
};
agents.set(demoAgent.id, demoAgent);

// ─── Store Functions ──────────────────────────────────────────────────────────

export function createAgent(params: {
  name: string;
  telegramToken: string;
  skills?: string[];
  tier?: AgentTier;
  region?: string;
  userId?: string;
}): Agent {
  const id = `agent-${uuidv4().slice(0, 6)}`;
  const now = new Date().toISOString();

  const defaultSkillNames = params.skills ?? ["weather", "search", "memory"];
  const skillObjects: AgentSkill[] = defaultSkillNames.map((name) => ({
    name,
    version: "latest",
    enabled: true,
    installedAt: now,
  }));

  // Simulate provisioning → will transition to RUNNING after delay
  const agent: Agent = {
    id,
    userId: params.userId ?? "usr_anonymous",
    name: params.name,
    tier: params.tier ?? "free",
    phase: "PROVISIONING",
    region: params.region ?? "us-central1",
    skills: skillObjects,
    createdAt: now,
    updatedAt: now,
    walletEnabled: false,
    podName: undefined,
    telegramBotUsername: undefined,
  };

  agents.set(id, agent);

  // Simulate async provisioning (stub: transition to RUNNING after 5s)
  setTimeout(() => {
    const a = agents.get(id);
    if (a && a.phase === "PROVISIONING") {
      agents.set(id, {
        ...a,
        phase: "RUNNING",
        startedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        podName: `${id}-${Math.random().toString(36).slice(2, 7)}`,
        telegramBotUsername: `${a.name.toLowerCase().replace(/\s+/g, "_")}_clawd_bot`,
        lastActive: new Date().toISOString(),
      });
    }
  }, 5000);

  return agent;
}

export function getAgent(id: string): Agent | undefined {
  return agents.get(id);
}

export function listAgents(userId?: string): Agent[] {
  const all = Array.from(agents.values());
  if (userId) return all.filter((a) => a.userId === userId);
  return all;
}

export function terminateAgent(id: string): Agent | undefined {
  const agent = agents.get(id);
  if (!agent) return undefined;
  const updated: Agent = {
    ...agent,
    phase: "TERMINATED",
    updatedAt: new Date().toISOString(),
  };
  agents.set(id, updated);
  return updated;
}

export function installSkill(
  agentId: string,
  skillName: string,
  version = "latest"
): { agent: Agent; skill: AgentSkill } | undefined {
  const agent = agents.get(agentId);
  if (!agent) return undefined;

  const existing = agent.skills.find((s) => s.name === skillName);
  if (existing) {
    // Already installed — return as-is
    return { agent, skill: existing };
  }

  const skill: AgentSkill = {
    name: skillName,
    version,
    enabled: true,
    installedAt: new Date().toISOString(),
  };

  const updated: Agent = {
    ...agent,
    skills: [...agent.skills, skill],
    updatedAt: new Date().toISOString(),
  };

  agents.set(agentId, updated);
  return { agent: updated, skill };
}

export function uninstallSkill(
  agentId: string,
  skillName: string
): Agent | undefined {
  const agent = agents.get(agentId);
  if (!agent) return undefined;

  const updated: Agent = {
    ...agent,
    skills: agent.skills.filter((s) => s.name !== skillName),
    updatedAt: new Date().toISOString(),
  };

  agents.set(agentId, updated);
  return updated;
}
