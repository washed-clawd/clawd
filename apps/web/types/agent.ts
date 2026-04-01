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
  lastActive?: string;
  startedAt?: string;
  podName?: string;
  telegramBotUsername?: string;
  walletEnabled: boolean;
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

export const AVAILABLE_SKILLS: SkillCatalogEntry[] = [
  {
    name: "weather",
    displayName: "Weather",
    description: "Get current weather and forecasts for any location.",
    version: "1.2.0",
    tier: "free",
    category: "Utilities",
    icon: "🌤️",
    author: "Clawd",
    installs: 4821,
    rating: 4.8,
  },
  {
    name: "search",
    displayName: "Web Search",
    description: "Search the web and summarize results in real-time.",
    version: "2.1.0",
    tier: "free",
    category: "Research",
    icon: "🔍",
    author: "Clawd",
    installs: 6203,
    rating: 4.7,
  },
  {
    name: "memory",
    displayName: "Long-term Memory",
    description: "Remember facts, preferences, and context across sessions.",
    version: "2.0.0",
    tier: "free",
    category: "Core",
    icon: "🧠",
    author: "Clawd",
    installs: 9841,
    rating: 4.9,
  },
  {
    name: "alpha-pack",
    displayName: "Alpha Pack",
    description: "Crypto wallet tracking, smart money alerts, and alpha intel.",
    version: "3.1.0",
    tier: "paid",
    category: "Crypto",
    icon: "🐺",
    author: "woidl",
    installs: 2103,
    rating: 4.9,
  },
  {
    name: "degen-pack",
    displayName: "Degen Pack",
    description: "Meme coins, rugs radar, and on-chain shenanigans tracker.",
    version: "1.5.0",
    tier: "paid",
    category: "Crypto",
    icon: "🎰",
    author: "woidl",
    installs: 1847,
    rating: 4.6,
  },
  {
    name: "quant-pack",
    displayName: "Quant Pack",
    description: "Price alerts, portfolio tracking, and DeFi yield monitoring.",
    version: "2.0.0",
    tier: "paid",
    category: "Finance",
    icon: "📊",
    author: "Clawd",
    installs: 1204,
    rating: 4.7,
  },
  {
    name: "calculator",
    displayName: "Calculator",
    description: "Advanced math, unit conversion, and formula evaluation.",
    version: "1.0.0",
    tier: "free",
    category: "Utilities",
    icon: "🧮",
    author: "Clawd",
    installs: 3102,
    rating: 4.5,
  },
  {
    name: "web-fetch",
    displayName: "Web Fetch",
    description: "Read any webpage and extract clean content.",
    version: "1.3.0",
    tier: "free",
    category: "Research",
    icon: "🌐",
    author: "Clawd",
    installs: 4015,
    rating: 4.6,
  },
];

export interface PricingTier {
  id: AgentTier;
  name: string;
  price: number;
  agents: number | "unlimited";
  features: string[];
  highlight?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    agents: 1,
    features: [
      "1 agent",
      "Sleeps after 30min idle",
      "3 free skills",
      "Community support",
    ],
  },
  {
    id: "starter",
    name: "Starter",
    price: 15,
    agents: 1,
    features: [
      "1 agent",
      "Always-on",
      "Wallet read access",
      "Alpha Pack included",
      "Email support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: 39,
    agents: 3,
    features: [
      "3 agents",
      "Always-on",
      "Wallet read + notifications",
      "All skill packs",
      "Priority support",
    ],
    highlight: true,
  },
  {
    id: "power",
    name: "Power",
    price: 79,
    agents: 10,
    features: [
      "10 agents",
      "Wallet execution (limits)",
      "Custom skills",
      "API access",
      "Priority support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 299,
    agents: "unlimited",
    features: [
      "Unlimited agents",
      "99.9% SLA",
      "Full wallet execution",
      "Dedicated infra",
      "White-glove support",
    ],
  },
];

export function getPhaseColor(phase: AgentPhase): string {
  const colors: Record<AgentPhase, string> = {
    PROVISIONING: "text-yellow-400",
    RUNNING: "text-emerald-400",
    SLEEPING: "text-blue-400",
    SUSPENDED: "text-orange-400",
    TERMINATED: "text-red-400",
  };
  return colors[phase] ?? "text-gray-400";
}

export function getPhaseBg(phase: AgentPhase): string {
  const colors: Record<AgentPhase, string> = {
    PROVISIONING: "bg-yellow-400/10 border-yellow-400/30",
    RUNNING: "bg-emerald-400/10 border-emerald-400/30",
    SLEEPING: "bg-blue-400/10 border-blue-400/30",
    SUSPENDED: "bg-orange-400/10 border-orange-400/30",
    TERMINATED: "bg-red-400/10 border-red-400/30",
  };
  return colors[phase] ?? "bg-gray-400/10 border-gray-400/30";
}

export function getPhaseLabel(phase: AgentPhase): string {
  const labels: Record<AgentPhase, string> = {
    PROVISIONING: "Provisioning",
    RUNNING: "Running",
    SLEEPING: "Sleeping",
    SUSPENDED: "Suspended",
    TERMINATED: "Terminated",
  };
  return labels[phase] ?? phase;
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
