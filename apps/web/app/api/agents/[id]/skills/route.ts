import { NextResponse } from "next/server";

interface RouteParams {
  params: { id: string };
}

const VALID_SKILLS = [
  "weather", "search", "memory", "alpha-pack", "degen-pack",
  "quant-pack", "calculator", "web-fetch",
];

export async function GET(_req: Request, { params }: RouteParams) {
  const { id } = params;

  if (!id || !id.startsWith("agt_")) {
    return NextResponse.json({ error: "Agent not found" }, { status: 404 });
  }

  // Stub response
  return NextResponse.json({
    agentId: id,
    skills: [
      { name: "weather", version: "1.2.0", enabled: true, installedAt: new Date().toISOString() },
      { name: "search", version: "2.1.0", enabled: true, installedAt: new Date().toISOString() },
      { name: "memory", version: "2.0.0", enabled: true, installedAt: new Date().toISOString() },
    ],
  });
}

export async function POST(req: Request, { params }: RouteParams) {
  const { id } = params;

  if (!id || !id.startsWith("agt_")) {
    return NextResponse.json({ error: "Agent not found" }, { status: 404 });
  }

  const body = await req.json().catch(() => ({}));
  const { skill, version = "latest" } = body;

  if (!skill || typeof skill !== "string") {
    return NextResponse.json(
      { error: "skill name is required" },
      { status: 400 }
    );
  }

  if (!VALID_SKILLS.includes(skill)) {
    return NextResponse.json(
      { error: `Unknown skill: ${skill}. Available: ${VALID_SKILLS.join(", ")}` },
      { status: 400 }
    );
  }

  // In production: pull skill from registry, inject into agent's running pod via SIGTERM reload
  const installedSkill = {
    name: skill,
    version,
    enabled: true,
    installedAt: new Date().toISOString(),
  };

  return NextResponse.json(
    {
      skill: installedSkill,
      message: `Skill "${skill}" installed successfully. Agent will reload in ~5 seconds.`,
      reloadEta: 5,
    },
    { status: 201 }
  );
}

export async function DELETE(req: Request, { params }: RouteParams) {
  const { id } = params;
  const url = new URL(req.url);
  const skillName = url.searchParams.get("name");

  if (!id || !id.startsWith("agt_")) {
    return NextResponse.json({ error: "Agent not found" }, { status: 404 });
  }

  if (!skillName) {
    return NextResponse.json(
      { error: "skill name query param required" },
      { status: 400 }
    );
  }

  return NextResponse.json({
    success: true,
    message: `Skill "${skillName}" removed from agent ${id}.`,
  });
}
