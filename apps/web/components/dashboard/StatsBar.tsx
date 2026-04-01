"use client";

import { Activity, Bot, MessageSquare, Zap } from "lucide-react";

interface StatItem {
  label: string;
  value: string;
  icon: React.ReactNode;
  trend?: string;
}

const stats: StatItem[] = [
  {
    label: "Total Agents",
    value: "1",
    icon: <Bot className="h-4 w-4 text-teal-400" />,
  },
  {
    label: "Messages Today",
    value: "—",
    icon: <MessageSquare className="h-4 w-4 text-blue-400" />,
    trend: "Coming soon",
  },
  {
    label: "Skills Installed",
    value: "3",
    icon: <Zap className="h-4 w-4 text-yellow-400" />,
  },
  {
    label: "Uptime",
    value: "99.9%",
    icon: <Activity className="h-4 w-4 text-emerald-400" />,
  },
];

export function StatsBar() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-white/8 bg-white/3 p-4 backdrop-blur-sm"
        >
          <div className="flex items-center gap-2 mb-2">
            {stat.icon}
            <span className="text-xs text-gray-500">{stat.label}</span>
          </div>
          <p className="text-2xl font-bold text-white">{stat.value}</p>
          {stat.trend && (
            <p className="text-xs text-gray-600 mt-1">{stat.trend}</p>
          )}
        </div>
      ))}
    </div>
  );
}
