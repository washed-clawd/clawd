# 🤖 Clawd

> Deploy your own AI agent, live in Telegram, in under 90 seconds. No code required.

Clawd is a platform that lets non-technical users spin up a fully operational, skill-powered AI agent backed by [OpenClaw](https://openclaw.dev). You fill out a 4-step wizard, paste your Telegram bot token, pick skills, and your agent is live.

---

## Monorepo Structure

```
clawd/
├── apps/
│   ├── web/          # Next.js 14 frontend — landing, wizard, dashboard
│   └── api/          # Node.js/Express control plane API
├── operator/         # Kubernetes operator (Kubebuilder skeleton)
├── packages/
│   └── shared/       # Shared TypeScript types and utilities
├── k8s/              # Kubernetes manifests
│   ├── crd-clawdagent.yaml   # ClawdAgent CRD
│   ├── rbac.yaml             # Operator RBAC
│   └── sample-agent.yaml     # Sample ClawdAgent resource
└── README.md
```

---

## Quick Start (Local Dev)

### Prerequisites

- Node.js 18+
- npm 9+

### 1. Install dependencies

```bash
cd clawd
npm install
```

### 2. Start the web app

```bash
npm run dev:web
# → http://localhost:3000
```

### 3. Start the API (optional — web has built-in API routes)

```bash
cd apps/api
npm install
npm run dev
# → http://localhost:3001
```

### 4. Open the app

- **Landing page:** http://localhost:3000
- **Onboarding wizard:** http://localhost:3000/onboard
- **Dashboard:** http://localhost:3000/dashboard
- **API health:** http://localhost:3001/health

---

## Architecture Overview

```
                     ┌─────────────────┐
                     │  Telegram User   │
                     └────────┬────────┘
                              │ message
                              ▼
                     ┌─────────────────┐
                     │ Telegram API     │
                     └────────┬────────┘
                              │ webhook
                              ▼
┌──────────┐         ┌─────────────────────────────┐
│  Clawd   │         │   clawd-agent-{id}           │
│  Web App │         │   Kubernetes Namespace       │
│          │         │  ┌─────────────────────┐     │
│  Onboard │         │  │  OpenClaw Runtime   │     │
│  Wizard  │──POST──▶│  │  (Pod)              │     │
│          │  /agents│  │                     │     │
│  Dash-   │         │  │  ┌──────────────┐  │     │
│  board   │         │  │  │ Skills:      │  │     │
└──────────┘         │  │  │  • weather   │  │     │
                     │  │  │  • search    │  │     │
┌──────────┐         │  │  │  • memory    │  │     │
│  Clawd   │         │  │  └──────────────┘  │     │
│  API     │◀────────│  └─────────────────────┘     │
│ :3001    │ status  └─────────────────────────────┘
└────┬─────┘
     │
     ▼ ClawdAgent CR
┌──────────────┐
│  K8s Operator │
│  (reconciler) │
└──────────────┘
```

### Key Design Decisions

1. **One namespace per agent** — strong isolation, easy cleanup
2. **CRD-driven lifecycle** — operator is source of truth, API just writes CRDs
3. **Skills as ConfigMaps** — hot-reloadable without pod restart
4. **Tier-based resource quotas** — enforced at K8s namespace level
5. **Free tier sleeps** — scale to 0 after 30min idle, wake on next message

---

## API Reference

### Agents

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/agents` | List all agents |
| `POST` | `/agents` | Create a new agent |
| `GET` | `/agents/:id` | Get agent status |
| `PATCH` | `/agents/:id` | Update agent (phase, name) |
| `DELETE` | `/agents/:id` | Terminate agent |

### Skills

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/agents/:id/skills` | List installed skills |
| `POST` | `/agents/:id/skills` | Install a skill |
| `DELETE` | `/agents/:id/skills/:name` | Remove a skill |

### Create Agent Request

```json
POST /agents
{
  "name": "Alpha Sentinel",
  "telegramToken": "1234567890:ABCDEFGH...",
  "skills": ["weather", "search", "memory", "alpha-pack"],
  "tier": "starter",
  "region": "us-central1"
}
```

### Create Agent Response

```json
{
  "agent": {
    "id": "agt_abc123def456ghi7",
    "phase": "PROVISIONING",
    "telegramBotUsername": "alpha_sentinel_clawd_bot",
    ...
  },
  "webhookUrl": "https://api.clawd.io/webhooks/telegram/agt_abc123...",
  "dashboardUrl": "https://app.clawd.io/dashboard?agent=agt_abc123..."
}
```

---

## Kubernetes Setup

### Install CRDs

```bash
kubectl apply -f k8s/crd-clawdagent.yaml
kubectl apply -f k8s/rbac.yaml
```

### Deploy a Sample Agent

```bash
# Edit the secret first!
kubectl apply -f k8s/sample-agent.yaml

# Check status
kubectl get clawdagents -A
kubectl describe clawdagent alpha-sentinel -n clawd-system
```

---

## Pricing

| Tier | Price | Agents | Always-on | Skills |
|------|-------|--------|-----------|--------|
| Free | $0/mo | 1 | No (sleeps) | 3 max |
| Starter | $15/mo | 1 | ✅ | 10 max |
| Pro | $39/mo | 3 | ✅ | Unlimited |
| Power | $79/mo | 10 | ✅ + wallet | Unlimited |
| Enterprise | $299/mo | Unlimited | ✅ dedicated | Unlimited |

---

## What's Stubbed (Next Steps)

### MVP → Beta

- [ ] **Auth** — Clerk or Supabase auth (currently no real auth)
- [ ] **Database** — PostgreSQL for agent state (currently in-memory)
- [ ] **Operator** — Implement Kubebuilder reconciliation loop
- [ ] **Billing** — Stripe integration for paid tiers
- [ ] **Telegram webhook** — Real webhook registration via Bot API
- [ ] **Skill registry** — Pull skill bundles from GitHub releases
- [ ] **Usage metrics** — Message count, latency, error rates

### Beta → Production

- [ ] **Multi-region** — Deploy agents to GCP/AWS regions
- [ ] **Wallet execution** — Privy-powered embedded wallets
- [ ] **Skill marketplace** — Community-submitted skills
- [ ] **Usage analytics** — Dashboard charts
- [ ] **Alerting** — Agent down notifications

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, TypeScript, Tailwind CSS |
| API | Node.js, Express, TypeScript |
| Infra | Kubernetes, Kubebuilder |
| Runtime | OpenClaw (agent engine) |
| Auth (planned) | Clerk |
| DB (planned) | PostgreSQL via Prisma |
| Billing (planned) | Stripe |

---

## Contributing

This is a monorepo. Each package has its own `package.json` and scripts.

```bash
# Install all deps
npm install

# Run everything
npm run dev

# Build for production
npm run build
```

---

Built by [washed-clawd](https://github.com/washed-clawd) · Powered by [OpenClaw](https://openclaw.dev)
