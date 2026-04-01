import { NextResponse } from "next/server";

// NOTE: In production, agents would be stored in a real DB.
// For the MVP scaffold, this shares in-memory state via module scope.
// The in-memory store is defined in the parent route handler.

interface RouteParams {
  params: { id: string };
}

// Stub agent for demo when no real store exists
function getStubAgent(id: string) {
  return {
    id,
    userId: "user_demo",
    name: "Alpha Sentinel",
    tier: "free",
    phase: "RUNNING" as const,
    region: "us-central1",
    skills: [
      { name: "weather", version: "1.2.0", enabled: true, installedAt: new Date().toISOString() },
      { name: "search", version: "2.1.0", enabled: true, installedAt: new Date().toISOString() },
      { name: "memory", version: "2.0.0", enabled: true, installedAt: new Date().toISOString() },
    ],
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
    lastActive: new Date().toISOString(),
    startedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    telegramBotUsername: "alpha_sentinel_clawd_bot",
    walletEnabled: false,
    podName: `agent-${id}-pod`,
  };
}

export async function GET(_req: Request, { params }: RouteParams) {
  const { id } = params;

  if (!id || !id.startsWith("agt_")) {
    return NextResponse.json({ error: "Agent not found" }, { status: 404 });
  }

  // Return stub agent for MVP
  const agent = getStubAgent(id);
  return NextResponse.json({ agent });
}

export async function DELETE(_req: Request, { params }: RouteParams) {
  const { id } = params;

  if (!id || !id.startsWith("agt_")) {
    return NextResponse.json({ error: "Agent not found" }, { status: 404 });
  }

  // In production: scale down K8s pod, delete namespace, revoke secrets
  return NextResponse.json(
    {
      success: true,
      message: `Agent ${id} terminated. Kubernetes resources will be cleaned up within 60 seconds.`,
      terminatedAt: new Date().toISOString(),
    }
  );
}

export async function PATCH(req: Request, { params }: RouteParams) {
  const { id } = params;

  if (!id || !id.startsWith("agt_")) {
    return NextResponse.json({ error: "Agent not found" }, { status: 404 });
  }

  const body = await req.json().catch(() => ({}));
  const { phase } = body;

  const validPhases = ["RUNNING", "SLEEPING", "SUSPENDED"];
  if (phase && !validPhases.includes(phase)) {
    return NextResponse.json(
      { error: `Invalid phase. Must be one of: ${validPhases.join(", ")}` },
      { status: 400 }
    );
  }

  const agent = { ...getStubAgent(id), phase: phase ?? "RUNNING", updatedAt: new Date().toISOString() };
  return NextResponse.json({ agent, message: `Agent phase updated to ${phase}` });
}
