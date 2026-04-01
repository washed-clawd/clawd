"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, LayoutDashboard, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/6 bg-[#0a0a0a]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-emerald-500 shadow-lg shadow-teal-500/20">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-white">Clawd</span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            <Link
              href="/#how-it-works"
              className="px-3 py-2 text-sm text-gray-400 hover:text-white transition-colors rounded-md hover:bg-white/5"
            >
              How it works
            </Link>
            <Link
              href="/#pricing"
              className="px-3 py-2 text-sm text-gray-400 hover:text-white transition-colors rounded-md hover:bg-white/5"
            >
              Pricing
            </Link>
            <Link
              href="/dashboard"
              className={cn(
                "px-3 py-2 text-sm transition-colors rounded-md flex items-center gap-1.5",
                pathname.startsWith("/dashboard")
                  ? "text-teal-400 bg-teal-500/10"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              Dashboard
            </Link>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">Sign in</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/onboard">
                <Zap className="h-3.5 w-3.5 mr-1.5" />
                Deploy Agent
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
