import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

// In-memory store for MVP (replace with DB in production)
const agents: Record<string, Agent> = {};

interface Agent {
  id: string;
  userId: string;
  name: string;
  tier: string;
  phase: "PROVISIONING" | "RUNNING" | "SLEEPING" | "SUSPENDED" | "TERMINATED";
  region: string;
  skills: Array<{ name: string; version: string; enabled: boolean; installedAt: string }>;
  createdAt: string;
  updatedAt: string;
  lastActive: string;
  startedAt: string;
  telegramBotUsername: string;
  walletEnabled: boolean;
}

export async function GET() {
  return NextResponse.json({
    agents: Object.values(agents),
    total: Object.values(agents).length,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, telegramToken, skills = [] } = body;

    if (!name || typeof name !== "string") {
      return NextResponse.json(
        { error: "name is required" },
        { status: 400 }
      );
    }
    if (!telegramToken || typeof telegramToken !== "string") {
      return NextResponse.json(
        { error: "telegramToken is required" },
        { status: 400 }
      );
    }
    if (name.length < 2 || name.length > 64) {
      return NextResponse.json(
        { error: "name must be 2-64 characters" },
        { status: 400 }
      );
    }

    const agentId = `agt_${uuidv4().replace(/-/g, "").slice(0, 16)}`;
    const now = new Date().toISOString();

    const agent: Agent = {
      id: agentId,
      userId: "user_demo", // In production: extract from JWT
      name,
      tier: "free",
      phase: "PROVISIONING",
      region: "us-central1",
      skills: (skills as string[]).map((s) => ({
        name: s,
        version: "latest",
        enabled: true,
        installedAt: now,
      })),
      createdAt: now,
      updatedAt: now,
      lastActive: now,
      startedAt: now,
      telegramBotUsername: `${name.toLowerCase().replace(/\s+/g, "_")}_clawd_bot`,
      walletEnabled: false,
    };

    agents[agentId] = agent;

    // Simulate provisioning → running transition
    setTimeout(() => {
      if (agents[agentId]) {
        agents[agentId].phase = "RUNNING";
        agents[agentId].updatedAt = new Date().toISOString();
      }
    }, 15000);

    return NextResponse.json(
      {
        agent,
        message: "Agent provisioning started. It will be live within 90 seconds.",
        webhookUrl: `https://api.clawd.io/webhooks/telegram/${agentId}`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
