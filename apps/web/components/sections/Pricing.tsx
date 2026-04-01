"use client";

import Link from "next/link";
import { Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRICING_TIERS } from "@/types/agent";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-400 mb-3">
            Pricing
          </p>
          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Start free. Upgrade when your agent needs to stay awake.
          </p>
        </div>

        {/* Tiers */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={cn(
                "relative flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1",
                tier.highlight
                  ? "border-2 border-teal-500/50 bg-gradient-to-b from-teal-500/10 to-transparent shadow-xl shadow-teal-500/10"
                  : "border border-white/8 bg-white/3 hover:border-white/15"
              )}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
                    <Zap className="h-3 w-3" />
                    Most popular
                  </div>
                </div>
              )}

              <div className="mb-4">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                  {tier.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">
                    ${tier.price}
                  </span>
                  <span className="text-sm text-gray-500">/mo</span>
                </div>
                <p className="mt-1 text-xs text-gray-600">
                  {tier.agents === "unlimited"
                    ? "Unlimited agents"
                    : `${tier.agents} agent${typeof tier.agents === "number" && tier.agents > 1 ? "s" : ""}`}
                </p>
              </div>

              <ul className="mb-6 space-y-2.5 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check
                      className={cn(
                        "mt-0.5 h-4 w-4 flex-shrink-0",
                        tier.highlight ? "text-teal-400" : "text-gray-500"
                      )}
                    />
                    <span className="text-sm text-gray-400">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={tier.highlight ? "default" : "outline"}
                size="sm"
                className="w-full"
                asChild
              >
                <Link href="/onboard">
                  {tier.price === 0 ? "Start free" : "Get started"}
                </Link>
              </Button>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="mt-8 text-center text-sm text-gray-600">
          All plans include unlimited Telegram messages, automatic updates, and 99.9% uptime SLA on paid tiers.
        </p>
      </div>
    </section>
  );
}
