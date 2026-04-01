export const CLAWD_VERSION = "0.1.0";

export const VALID_SKILLS = [
  "weather",
  "search",
  "memory",
  "alpha-pack",
  "degen-pack",
  "quant-pack",
  "calculator",
  "web-fetch",
] as const;

export type ValidSkill = (typeof VALID_SKILLS)[number];

export const TIER_RESOURCES = {
  free:       { cpu: "100m",  memory: "128Mi", maxSkills: 3  },
  starter:    { cpu: "250m",  memory: "256Mi", maxSkills: 10 },
  pro:        { cpu: "500m",  memory: "512Mi", maxSkills: -1 },
  power:      { cpu: "1000m", memory: "1Gi",   maxSkills: -1 },
  enterprise: { cpu: "2000m", memory: "2Gi",   maxSkills: -1 },
} as const;

export const TIER_PRICES = {
  free:       0,
  starter:    15,
  pro:        39,
  power:      79,
  enterprise: 299,
} as const;

export const VALID_REGIONS = [
  "us-central1",
  "us-east1",
  "eu-west1",
  "eu-central1",
  "ap-southeast1",
] as const;

export const AGENT_IDLE_TIMEOUT_MS = {
  free:    30 * 60 * 1000,   // 30 minutes
  starter: Infinity,
  pro:     Infinity,
  power:   Infinity,
  enterprise: Infinity,
} as const;
