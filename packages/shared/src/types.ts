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

export interface CreateAgentRequest {
  name: string;
  telegramToken: string;
  skills?: string[];
  tier?: AgentTier;
  region?: string;
}

export interface CreateAgentResponse {
  agent: Agent;
  message: string;
  webhookUrl: string;
  dashboardUrl: string;
}

export interface SkillCatalogEntry {
  name: string;
  displayName: string;
  description: string;
  version: string;
  tier: "free" | "paid";
  category: string;
  icon: string;
  author: string;
  installs: number;
  rating: number;
}

export interface ApiError {
  error: string;
  code?: string;
  statusCode?: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
