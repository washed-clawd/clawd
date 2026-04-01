import Link from "next/link";
import { Bot } from "lucide-react";
import { OnboardingWizard } from "@/components/wizard/OnboardingWizard";

export default function OnboardPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Minimal nav */}
      <div className="fixed top-0 z-50 w-full border-b border-white/6 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-emerald-500">
              <Bot className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="font-bold text-white">Clawd</span>
          </Link>
          <p className="text-xs text-gray-600">Deploy a new agent</p>
        </div>
      </div>

      <OnboardingWizard />
    </div>
  );
}
