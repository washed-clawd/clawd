"use client";

import { useState } from "react";
import { Activity, Bot, Clock, MoreHorizontal, Power, RefreshCw, Trash2 } from "lucide-react";
import { Agent, getPhaseColor, getPhaseBg, getPhaseLabel, formatUptime } from "@/types/agent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface AgentCardProps {
  agent: Agent;
  onTerminate?: (id: string) => void;
}

export function AgentCard({ agent, onTerminate }: AgentCardProps) {
  const [showMenu, setShowMenu] = useState(false);

  const isPulsing = agent.phase === "RUNNING" || agent.phase === "PROVISIONING";

  return (
    <Card className="relative overflow-hidden transition-all duration-300 hover:border-white/15 hover:shadow-xl hover:shadow-black/20">
      {/* Accent bar */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r",
          agent.phase === "RUNNING"
            ? "from-teal-500 to-emerald-500"
            : agent.phase === "PROVISIONING"
            ? "from-yellow-500 to-orange-500"
            : agent.phase === "SLEEPING"
            ? "from-blue-500 to-indigo-500"
            : "from-gray-600 to-gray-700"
        )}
      />

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-500/20 border border-white/8">
              <Bot className="h-5 w-5 text-teal-400" />
              {isPulsing && (
                <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500" />
                </span>
              )}
            </div>

            <div>
              <h3 className="font-semibold text-white">{agent.name}</h3>
              {agent.telegramBotUsername && (
                <p className="text-xs text-gray-500">@{agent.telegramBotUsername}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Phase badge */}
            <div
              className={cn(
                "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
                getPhaseBg(agent.phase)
              )}
            >
              <div
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  agent.phase === "RUNNING"
                    ? "bg-emerald-400"
                    : agent.phase === "PROVISIONING"
                    ? "bg-yellow-400 animate-pulse"
                    : agent.phase === "SLEEPING"
                    ? "bg-blue-400"
                    : "bg-gray-500"
                )}
              />
              <span className={getPhaseColor(agent.phase)}>
                {getPhaseLabel(agent.phase)}
              </span>
            </div>

            {/* Menu */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => setShowMenu(!showMenu)}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>

              {showMenu && (
                <div className="absolute right-0 top-full mt-1 z-50 min-w-[160px] rounded-xl border border-white/10 bg-[#111] p-1 shadow-2xl">
                  <button className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
                    <RefreshCw className="h-4 w-4" />
                    Restart
                  </button>
                  <button className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
                    <Power className="h-4 w-4" />
                    {agent.phase === "SLEEPING" ? "Wake up" : "Sleep"}
                  </button>
                  <div className="my-1 h-px bg-white/5" />
                  <button
                    onClick={() => {
                      setShowMenu(false);
                      onTerminate?.(agent.id);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                    Terminate
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg bg-white/3 border border-white/5 p-3 text-center">
            <p className="text-xs text-gray-500 mb-1">Uptime</p>
            <p className="text-sm font-semibold text-white">
              {formatUptime(agent.startedAt)}
            </p>
          </div>
          <div className="rounded-lg bg-white/3 border border-white/5 p-3 text-center">
            <p className="text-xs text-gray-500 mb-1">Skills</p>
            <p className="text-sm font-semibold text-white">{agent.skills.length}</p>
          </div>
          <div className="rounded-lg bg-white/3 border border-white/5 p-3 text-center">
            <p className="text-xs text-gray-500 mb-1">Tier</p>
            <p className="text-sm font-semibold text-white capitalize">{agent.tier}</p>
          </div>
        </div>

        {/* Skills */}
        {agent.skills.length > 0 && (
          <div>
            <p className="text-xs text-gray-500 mb-2">Active Skills</p>
            <div className="flex flex-wrap gap-1.5">
              {agent.skills.map((skill) => (
                <Badge key={skill.name} variant="secondary" className="text-xs">
                  {skill.name}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Meta */}
        <div className="flex items-center justify-between text-xs text-gray-600">
          <div className="flex items-center gap-1.5">
            <Activity className="h-3 w-3" />
            <span>{agent.region}</span>
          </div>
          {agent.lastActive && (
            <div className="flex items-center gap-1.5">
              <Clock className="h-3 w-3" />
              <span>Active {new Date(agent.lastActive).toLocaleDateString()}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
