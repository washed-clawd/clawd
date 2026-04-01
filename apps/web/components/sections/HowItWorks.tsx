import { Bot, KeyRound, Rocket } from "lucide-react";

const steps = [
  {
    icon: KeyRound,
    number: "01",
    title: "Create your account",
    description:
      "Sign up in seconds. No credit card required for the free tier. Your account is your home base for all agents.",
    color: "from-teal-500/20 to-teal-500/5",
    iconColor: "text-teal-400",
    borderColor: "border-teal-500/20",
  },
  {
    icon: Bot,
    number: "02",
    title: "Connect your Telegram bot",
    description:
      "Paste your Telegram bot token (from @BotFather). We handle the webhook setup, hosting, and everything else.",
    color: "from-emerald-500/20 to-emerald-500/5",
    iconColor: "text-emerald-400",
    borderColor: "border-emerald-500/20",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Pick skills & launch",
    description:
      "Choose from 20+ skills — weather, crypto, web search, and more. Click Deploy. Your agent is live in Telegram in under 90 seconds.",
    color: "from-cyan-500/20 to-cyan-500/5",
    iconColor: "text-cyan-400",
    borderColor: "border-cyan-500/20",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-400 mb-3">
            How it works
          </p>
          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            From zero to AI agent
            <br />
            <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              in three steps
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            No Kubernetes. No Docker. No late nights with YAML. Just sign up and go.
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              {/* Connector line (not on last item) */}
              {i < steps.length - 1 && (
                <div className="absolute top-10 left-full z-10 hidden md:block w-6 h-px bg-gradient-to-r from-white/15 to-transparent" />
              )}

              <div
                className={`relative rounded-2xl border ${step.borderColor} bg-gradient-to-b ${step.color} p-8 h-full transition-transform group-hover:-translate-y-1 duration-300`}
              >
                {/* Step number */}
                <div className="absolute top-6 right-6 text-4xl font-bold text-white/5 select-none">
                  {step.number}
                </div>

                {/* Icon */}
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl border ${step.borderColor} bg-white/5`}
                >
                  <step.icon className={`h-6 w-6 ${step.iconColor}`} />
                </div>

                {/* Content */}
                <h3 className="mb-3 text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Time indicator */}
        <div className="mt-12 flex justify-center">
          <div className="flex items-center gap-3 rounded-full border border-white/8 bg-white/3 px-6 py-3">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm text-gray-400">
              Average time from signup to first bot message:{" "}
              <span className="font-semibold text-white">87 seconds</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
