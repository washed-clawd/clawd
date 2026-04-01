import Link from "next/link";
import { ArrowRight, Bot, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-16">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[500px] w-[800px] rounded-full bg-teal-500/5 blur-[120px]" />
      </div>
      <div className="pointer-events-none absolute top-1/4 left-1/4 h-[300px] w-[300px] rounded-full bg-emerald-500/5 blur-[80px]" />

      {/* Badge */}
      <div className="mb-6 flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/8 px-4 py-1.5">
        <Zap className="h-3.5 w-3.5 text-teal-400" />
        <span className="text-xs font-medium text-teal-300">
          Deploy in under 90 seconds
        </span>
      </div>

      {/* Headline */}
      <h1 className="max-w-4xl text-center text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
        Your own AI agent,{" "}
        <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
          live in Telegram
        </span>
        <br />
        in 90 seconds
      </h1>

      {/* Subheadline */}
      <p className="mt-6 max-w-2xl text-center text-lg text-gray-400 sm:text-xl">
        Clawd deploys a fully operational, skill-powered AI agent just for you.
        No code, no devops, no config. Just sign up and your bot is ready.
      </p>

      {/* CTAs */}
      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <Button size="xl" asChild className="group">
          <Link href="/onboard">
            Deploy your agent
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
        <Button size="xl" variant="outline" asChild>
          <Link href="/#how-it-works">See how it works</Link>
        </Button>
      </div>

      {/* Social proof */}
      <div className="mt-16 flex items-center gap-6 text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {["🧑", "👩", "👨", "🧑‍💻", "👩‍💻"].map((emoji, i) => (
              <div
                key={i}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs"
              >
                {emoji}
              </div>
            ))}
          </div>
          <span>1,200+ agents deployed</span>
        </div>
        <div className="hidden sm:block h-4 w-px bg-white/10" />
        <div className="hidden sm:flex items-center gap-1.5">
          <Bot className="h-4 w-4 text-teal-400" />
          <span>Powered by OpenClaw</span>
        </div>
      </div>

      {/* Mock terminal */}
      <div className="mt-16 w-full max-w-2xl">
        <div className="rounded-xl border border-white/8 bg-white/3 p-6 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-3 w-3 rounded-full bg-red-500/60" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
            <div className="h-3 w-3 rounded-full bg-emerald-500/60" />
            <span className="ml-2 text-xs text-gray-500">Your Telegram bot</span>
          </div>
          <div className="space-y-3 font-mono text-sm">
            <div className="flex gap-3">
              <span className="text-gray-600">You:</span>
              <span className="text-gray-300">What&apos;s the weather in London?</span>
            </div>
            <div className="flex gap-3">
              <span className="text-teal-400">Agent:</span>
              <span className="text-gray-300">
                ☀️ London is currently 18°C, partly cloudy. Feels like 16°C.
                Wind SW 12 km/h. No rain expected until tomorrow evening.
              </span>
            </div>
            <div className="flex gap-3">
              <span className="text-gray-600">You:</span>
              <span className="text-gray-300">Track my Solana wallet 7xKf...</span>
            </div>
            <div className="flex gap-3">
              <span className="text-teal-400">Agent:</span>
              <span className="text-gray-300">
                🐺 Alpha Pack active. Tracking 7xKf... — 3 smart wallets you follow
                just bought this token in the last 2h. Want alerts?
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
