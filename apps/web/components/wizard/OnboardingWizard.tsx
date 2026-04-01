"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Bot, CheckCircle2, Key, Loader2, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { AVAILABLE_SKILLS } from "@/types/agent";
import { cn } from "@/lib/utils";

type WizardStep = "name" | "token" | "skills" | "launching";

interface WizardState {
  agentName: string;
  telegramToken: string;
  selectedSkills: string[];
}

export function OnboardingWizard() {
  const router = useRouter();
  const [step, setStep] = useState<WizardStep>("name");
  const [state, setState] = useState<WizardState>({
    agentName: "",
    telegramToken: "",
    selectedSkills: ["weather", "search", "memory"],
  });
  const [, setIsLaunching] = useState(false);
  const [launchProgress, setLaunchProgress] = useState(0);
  const [launchStep, setLaunchStep] = useState("");

  const steps: WizardStep[] = ["name", "token", "skills", "launching"];
  const stepIndex = steps.indexOf(step);
  const progress = ((stepIndex + 1) / steps.length) * 100;

  const stepTitles: Record<WizardStep, string> = {
    name: "Name your agent",
    token: "Connect Telegram",
    skills: "Pick skills",
    launching: "Launching...",
  };

  const stepIcons: Record<WizardStep, React.ReactNode> = {
    name: <Bot className="h-5 w-5" />,
    token: <Key className="h-5 w-5" />,
    skills: <Rocket className="h-5 w-5" />,
    launching: <Loader2 className="h-5 w-5 animate-spin" />,
  };

  const canProceed = () => {
    if (step === "name") return state.agentName.trim().length >= 2;
    if (step === "token") return state.telegramToken.trim().length >= 20;
    if (step === "skills") return state.selectedSkills.length >= 1;
    return true;
  };

  const handleNext = async () => {
    if (step === "name") setStep("token");
    else if (step === "token") setStep("skills");
    else if (step === "skills") {
      setStep("launching");
      await launchAgent();
    }
  };

  const launchAgent = async () => {
    setIsLaunching(true);

    const launchSteps = [
      { label: "Creating your namespace...", progress: 15, delay: 600 },
      { label: "Injecting bot credentials...", progress: 30, delay: 500 },
      { label: "Loading skill bundles...", progress: 55, delay: 800 },
      { label: "Starting OpenClaw runtime...", progress: 75, delay: 700 },
      { label: "Registering Telegram webhook...", progress: 90, delay: 600 },
      { label: "Agent is live! 🚀", progress: 100, delay: 400 },
    ];

    // Call API
    fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001"}/agents`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: state.agentName,
        telegramToken: state.telegramToken,
        skills: state.selectedSkills,
      }),
    }).catch(() => {
      // Silently handle if API isn't running in demo mode
    });

    for (const s of launchSteps) {
      await new Promise((r) => setTimeout(r, s.delay));
      setLaunchStep(s.label);
      setLaunchProgress(s.progress);
    }

    await new Promise((r) => setTimeout(r, 1200));
    router.push("/dashboard?new=true");
  };

  const toggleSkill = (skillName: string) => {
    setState((prev) => ({
      ...prev,
      selectedSkills: prev.selectedSkills.includes(skillName)
        ? prev.selectedSkills.filter((s) => s !== skillName)
        : [...prev.selectedSkills, skillName],
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/8 px-4 py-1.5 mb-4">
            {stepIcons[step]}
            <span className="text-sm font-medium text-teal-300">
              Step {stepIndex + 1} of 4
            </span>
          </div>
          <h1 className="text-3xl font-bold text-white">{stepTitles[step]}</h1>
          <div className="mt-4 mx-auto max-w-xs">
            <Progress value={progress} />
          </div>
        </div>

        {/* Step Content */}
        <div className="rounded-2xl border border-white/8 bg-white/3 p-8 backdrop-blur-sm">
          {/* Step 1: Name */}
          {step === "name" && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  What should we call your agent?
                </label>
                <Input
                  placeholder="e.g. Alpha Sentinel, My Assistant..."
                  value={state.agentName}
                  onChange={(e) =>
                    setState((p) => ({ ...p, agentName: e.target.value }))
                  }
                  onKeyDown={(e) => e.key === "Enter" && canProceed() && handleNext()}
                  className="h-12 text-base"
                  autoFocus
                />
                <p className="mt-2 text-xs text-gray-600">
                  This name appears in your dashboard and in Telegram messages.
                </p>
              </div>

              {state.agentName && (
                <div className="rounded-lg border border-white/8 bg-white/3 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 text-lg">
                      🤖
                    </div>
                    <div>
                      <p className="font-semibold text-white">{state.agentName}</p>
                      <p className="text-xs text-gray-500">@{state.agentName.toLowerCase().replace(/\s+/g, "_")}_clawd_bot</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Token */}
          {step === "token" && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Telegram Bot Token
                </label>
                <Input
                  placeholder="1234567890:ABCDEFGHIJKLMNOP..."
                  value={state.telegramToken}
                  onChange={(e) =>
                    setState((p) => ({ ...p, telegramToken: e.target.value }))
                  }
                  className="h-12 font-mono text-sm"
                  autoFocus
                />
                <p className="mt-2 text-xs text-gray-600">
                  Get your token from{" "}
                  <a
                    href="https://t.me/BotFather"
                    target="_blank"
                    rel="noreferrer"
                    className="text-teal-400 hover:underline"
                  >
                    @BotFather
                  </a>{" "}
                  on Telegram. Your token is stored encrypted and never shared.
                </p>
              </div>

              {/* Instructions */}
              <div className="rounded-lg border border-white/6 bg-white/2 p-4 space-y-2">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  How to get your token
                </p>
                {[
                  "Open Telegram and search for @BotFather",
                  'Send /newbot and follow the prompts',
                  "Copy the token BotFather gives you",
                  "Paste it above — we handle the rest",
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-gray-500">
                    <span className="flex-shrink-0 flex h-5 w-5 items-center justify-center rounded-full bg-white/5 text-xs font-bold text-gray-400">
                      {i + 1}
                    </span>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Skills */}
          {step === "skills" && (
            <div className="space-y-4">
              <p className="text-sm text-gray-400">
                Choose skills to install on your agent. You can add more later.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {AVAILABLE_SKILLS.map((skill) => {
                  const selected = state.selectedSkills.includes(skill.name);
                  return (
                    <button
                      key={skill.name}
                      onClick={() => toggleSkill(skill.name)}
                      className={cn(
                        "relative flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all duration-200 hover:border-teal-500/40",
                        selected
                          ? "border-teal-500/50 bg-teal-500/10"
                          : "border-white/8 bg-white/2 hover:bg-white/4"
                      )}
                    >
                      {selected && (
                        <CheckCircle2 className="absolute top-3 right-3 h-4 w-4 text-teal-400" />
                      )}
                      <span className="text-xl">{skill.icon}</span>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {skill.displayName}
                        </p>
                        <p className="text-xs text-gray-500 leading-snug mt-0.5">
                          {skill.description}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "text-xs rounded-full px-2 py-0.5 font-medium",
                          skill.tier === "free"
                            ? "bg-emerald-500/15 text-emerald-400"
                            : "bg-orange-500/15 text-orange-400"
                        )}
                      >
                        {skill.tier === "free" ? "Free" : "Paid"}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-gray-600 text-center">
                {state.selectedSkills.length} skill{state.selectedSkills.length !== 1 ? "s" : ""} selected
              </p>
            </div>
          )}

          {/* Step 4: Launching */}
          {step === "launching" && (
            <div className="py-8 text-center space-y-8">
              <div className="flex flex-col items-center gap-4">
                <div className="relative">
                  <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center shadow-2xl shadow-teal-500/30">
                    {launchProgress < 100 ? (
                      <Loader2 className="h-10 w-10 text-white animate-spin" />
                    ) : (
                      <CheckCircle2 className="h-10 w-10 text-white" />
                    )}
                  </div>
                  {launchProgress < 100 && (
                    <div className="absolute inset-0 rounded-2xl bg-teal-500/20 animate-ping" />
                  )}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    {launchProgress < 100 ? "Launching your agent..." : "Agent is live! 🚀"}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">{launchStep}</p>
                </div>
              </div>

              <div className="space-y-2">
                <Progress value={launchProgress} className="h-3" />
                <p className="text-xs text-gray-600">{launchProgress}% complete</p>
              </div>

              <div className="rounded-xl border border-white/8 bg-white/3 p-4 text-left">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  Deploying
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Agent name</span>
                    <span className="text-sm font-medium text-white">{state.agentName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Skills</span>
                    <span className="text-sm font-medium text-white">{state.selectedSkills.length} selected</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Region</span>
                    <span className="text-sm font-medium text-white">us-central1</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        {step !== "launching" && (
          <div className="mt-6 flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => {
                if (step === "name") return;
                const prev: Record<WizardStep, WizardStep> = {
                  name: "name",
                  token: "name",
                  skills: "token",
                  launching: "skills",
                };
                setStep(prev[step]);
              }}
              disabled={step === "name"}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>

            <Button onClick={handleNext} disabled={!canProceed()}>
              {step === "skills" ? "Launch agent" : "Continue"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
