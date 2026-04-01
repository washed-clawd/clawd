"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Bot,
  Brain,
  MessageSquare,
  Plus,
  Settings,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AgentCard } from "@/components/dashboard/AgentCard";
import { Agent, AgentSkill, AVAILABLE_SKILLS } from "@/types/agent";
import { cn } from "@/lib/utils";

// Mock data for demo
const MOCK_AGENT: Agent = {
  id: "agent_01",
  userId: "user_01",
  name: "Alpha Sentinel",
  tier: "free",
  phase: "RUNNING",
  region: "us-central1",
  skills: [
    { name: "weather", version: "1.2.0", enabled: true, installedAt: "2024-01-15T10:00:00Z" },
    { name: "search", version: "2.1.0", enabled: true, installedAt: "2024-01-15T10:00:00Z" },
    { name: "memory", version: "2.0.0", enabled: false, installedAt: "2024-01-15T10:00:00Z" },
  ],
  createdAt: "2024-01-15T10:00:00Z",
  updatedAt: "2024-01-15T10:00:00Z",
  startedAt: new Date(Date.now() - 3 * 3600000).toISOString(),
  lastActive: new Date(Date.now() - 5 * 60000).toISOString(),
  telegramBotUsername: "alpha_sentinel_clawd_bot",
  walletEnabled: false,
};

const MOCK_STATS = {
  messagesToday: 47,
  totalConversations: 312,
  memoryEntries: 89,
};

export default function DashboardPage() {
  const [agent, setAgent] = useState<Agent>(MOCK_AGENT);
  const [skills, setSkills] = useState<AgentSkill[]>(MOCK_AGENT.skills);

  const toggleSkill = (skillName: string) => {
    setSkills((prev) =>
      prev.map((s) =>
        s.name === skillName ? { ...s, enabled: !s.enabled } : s
      )
    );
    setAgent((prev) => ({
      ...prev,
      skills: prev.skills.map((s) =>
        s.name === skillName ? { ...s, enabled: !s.enabled } : s
      ),
    }));
  };

  const isOnFree = agent.tier === "free";

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/6 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-emerald-500">
              <Bot className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="font-bold text-white">Clawd</span>
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Link href="/onboard">
              <Button size="sm" className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white hover:from-teal-400 hover:to-emerald-400 border-0">
                <Plus className="h-4 w-4 mr-1.5" />
                New Agent
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-20 pb-16 px-4">
        <div className="mx-auto max-w-7xl space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">Manage your AI agents and skills</p>
          </div>

          {/* Usage Stats */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <StatCard
              label="Messages Today"
              value={MOCK_STATS.messagesToday.toString()}
              icon={<MessageSquare className="h-4 w-4 text-blue-400" />}
              sublabel="+12 from yesterday"
            />
            <StatCard
              label="Conversations"
              value={MOCK_STATS.totalConversations.toString()}
              icon={<Activity className="h-4 w-4 text-teal-400" />}
              sublabel="All time"
            />
            <StatCard
              label="Memory Entries"
              value={MOCK_STATS.memoryEntries.toString()}
              icon={<Brain className="h-4 w-4 text-purple-400" />}
              sublabel="Stored facts"
            />
            <StatCard
              label="Skills Active"
              value={skills.filter((s) => s.enabled).toString()}
              icon={<Zap className="h-4 w-4 text-yellow-400" />}
              sublabel={`of ${skills.length} installed`}
            />
          </div>

          {/* Free tier upgrade prompt */}
          {isOnFree && (
            <div className="relative overflow-hidden rounded-2xl border border-teal-500/20 bg-gradient-to-r from-teal-500/8 to-emerald-500/8 p-6">
              <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="flex items-start justify-between gap-4 relative">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-4 w-4 text-teal-400" />
                    <span className="text-sm font-semibold text-teal-300">
                      You&apos;re on the Free plan
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 max-w-md">
                    Your agent sleeps after 30 minutes of inactivity. Upgrade to keep it always-on, unlock Alpha Pack, wallet access, and more.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {["Always-on agent", "Alpha Pack", "Wallet alerts", "Priority support"].map((feat) => (
                      <span
                        key={feat}
                        className="inline-flex items-center gap-1 text-xs text-teal-400 bg-teal-500/10 border border-teal-500/20 rounded-full px-2.5 py-1"
                      >
                        ✓ {feat}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <Link href="/#pricing">
                    <Button className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white hover:from-teal-400 hover:to-emerald-400 border-0 whitespace-nowrap">
                      Upgrade — $15/mo
                      <ArrowUpRight className="h-4 w-4 ml-1.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Agent card */}
            <div className="lg:col-span-1 space-y-4">
              <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                Your Agent
              </h2>
              <AgentCard
                agent={agent}
                onTerminate={(id) => console.log("terminate", id)}
              />
            </div>

            {/* Skills */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                  Installed Skills
                </h2>
                <Link href="/onboard">
                  <Button variant="ghost" size="sm" className="text-xs text-gray-500 hover:text-white">
                    <Plus className="h-3.5 w-3.5 mr-1" />
                    Add skill
                  </Button>
                </Link>
              </div>

              <Card>
                <CardContent className="p-0">
                  {skills.length === 0 ? (
                    <div className="p-8 text-center">
                      <p className="text-sm text-gray-500">No skills installed yet.</p>
                      <Link href="/onboard">
                        <Button size="sm" className="mt-4">Install skills</Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="divide-y divide-white/5">
                      {skills.map((skill) => {
                        const catalog = AVAILABLE_SKILLS.find((s) => s.name === skill.name);
                        return (
                          <div
                            key={skill.name}
                            className="flex items-center gap-4 px-6 py-4 hover:bg-white/2 transition-colors"
                          >
                            <span className="text-2xl flex-shrink-0">
                              {catalog?.icon ?? "⚙️"}
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-medium text-white">
                                  {catalog?.displayName ?? skill.name}
                                </p>
                                <Badge
                                  variant={catalog?.tier === "free" ? "success" : "warning"}
                                  className="text-[10px] py-0"
                                >
                                  {catalog?.tier === "free" ? "Free" : "Paid"}
                                </Badge>
                              </div>
                              <p className="text-xs text-gray-600 mt-0.5 truncate">
                                {catalog?.description ?? ""}
                              </p>
                            </div>
                            <div className="flex items-center gap-3 flex-shrink-0">
                              <span className="text-xs text-gray-600">
                                v{skill.version}
                              </span>
                              <button
                                onClick={() => toggleSkill(skill.name)}
                                className={cn(
                                  "transition-colors",
                                  skill.enabled ? "text-teal-400" : "text-gray-600 hover:text-gray-400"
                                )}
                                title={skill.enabled ? "Disable skill" : "Enable skill"}
                              >
                                {skill.enabled ? (
                                  <ToggleRight className="h-6 w-6" />
                                ) : (
                                  <ToggleLeft className="h-6 w-6" />
                                )}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Skill store teaser */}
              <div className="rounded-xl border border-dashed border-white/10 p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Available to install
                </p>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_SKILLS.filter(
                    (s) => !skills.find((installed) => installed.name === s.name)
                  )
                    .slice(0, 4)
                    .map((skill) => (
                      <button
                        key={skill.name}
                        className="flex items-center gap-1.5 rounded-lg border border-white/8 bg-white/2 px-3 py-1.5 text-xs text-gray-400 hover:border-teal-500/30 hover:text-white transition-all"
                      >
                        <span>{skill.icon}</span>
                        {skill.displayName}
                        <Plus className="h-3 w-3 text-gray-600" />
                      </button>
                    ))}
                  <Link
                    href="/onboard"
                    className="flex items-center gap-1.5 rounded-lg border border-teal-500/20 bg-teal-500/5 px-3 py-1.5 text-xs text-teal-400 hover:bg-teal-500/10 transition-all"
                  >
                    Browse all
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  sublabel,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  sublabel?: string;
}) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/3 p-4 backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <span className="text-xs text-gray-500">{label}</span>
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
      {sublabel && <p className="text-xs text-gray-600 mt-1">{sublabel}</p>}
    </div>
  );
}
