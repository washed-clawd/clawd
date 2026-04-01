import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Pricing } from "@/components/sections/Pricing";
import Link from "next/link";
import { Bot } from "lucide-react";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Pricing />

        {/* Footer CTA */}
        <section className="py-24 px-4 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to deploy?
            </h2>
            <p className="text-gray-500 mb-8 text-lg">
              Your AI agent is 90 seconds away. No credit card required.
            </p>
            <Link
              href="/onboard"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-teal-500/20 hover:from-teal-400 hover:to-emerald-400 transition-all hover:-translate-y-0.5"
            >
              <Bot className="h-5 w-5" />
              Deploy your agent — free
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/6 py-10 px-4">
          <div className="mx-auto max-w-7xl flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-teal-500 to-emerald-500">
                <Bot className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-sm font-semibold text-white">Clawd</span>
            </div>
            <p className="text-xs text-gray-600">
              © 2024 Clawd. Built by washed-clawd. Powered by OpenClaw.
            </p>
            <div className="flex items-center gap-4 text-xs text-gray-600">
              <Link href="#" className="hover:text-gray-400 transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-gray-400 transition-colors">Terms</Link>
              <Link href="#" className="hover:text-gray-400 transition-colors">Status</Link>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
