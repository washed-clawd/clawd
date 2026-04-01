/**
 * In-memory agent store for MVP.
 * Replace with PostgreSQL/DynamoDB in production.
 */
import { Agent } from "./types";

class AgentStore {
  private agents: Map<string, Agent> = new Map();

  get(id: string): Agent | undefined {
    return this.agents.get(id);
  }

  getAll(userId?: string): Agent[] {
    const all = Array.from(this.agents.values());
    if (userId) return all.filter((a) => a.userId === userId);
    return all;
  }

  set(agent: Agent): void {
    this.agents.set(agent.id, agent);
  }

  update(id: string, patch: Partial<Agent>): Agent | null {
    const existing = this.agents.get(id);
    if (!existing) return null;
    const updated = { ...existing, ...patch, updatedAt: new Date().toISOString() };
    this.agents.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.agents.delete(id);
  }

  has(id: string): boolean {
    return this.agents.has(id);
  }
}

export const store = new AgentStore();
