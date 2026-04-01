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
  lastActive: string;
  startedAt: string;
  telegramBotUsername: string;
  walletEnabled: boolean;
  podName?: string;
  namespace?: string;
}

export interface CreateAgentBody {
  name: string;
  telegramToken: string;
  skills?: string[];
  tier?: AgentTier;
  region?: string;
}

export interface InstallSkillBody {
  skill: string;
  version?: string;
}
