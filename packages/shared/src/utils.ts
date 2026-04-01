import { AgentPhase } from "./types";

export function generateAgentId(prefix = "agt"): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let suffix = "";
  for (let i = 0; i < 16; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}_${suffix}`;
}

export function generateNamespace(agentId: string): string {
  return `clawd-agent-${agentId}`;
}

export function generateBotUsername(name: string): string {
  return `${name.toLowerCase().replace(/[^a-z0-9]/g, "_")}_clawd_bot`;
}

export function formatUptime(startedAt?: string): string {
  if (!startedAt) return "—";
  const diff = Date.now() - new Date(startedAt).getTime();
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  if (hours > 24) return `${Math.floor(hours / 24)}d ${hours % 24}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

export function isValidAgentId(id: string): boolean {
  return /^agt_[a-z0-9]{16}$/.test(id);
}

export function isValidTelegramToken(token: string): boolean {
  return /^\d+:[A-Za-z0-9_-]{35,}$/.test(token);
}

export function getPhaseColor(phase: AgentPhase): string {
  const map: Record<AgentPhase, string> = {
    PROVISIONING: "yellow",
    RUNNING: "emerald",
    SLEEPING: "blue",
    SUSPENDED: "orange",
    TERMINATED: "red",
  };
  return map[phase] ?? "gray";
}

export function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}
