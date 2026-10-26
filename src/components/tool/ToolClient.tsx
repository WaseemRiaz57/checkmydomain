"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { Check, Globe, LayoutGrid, Lightbulb } from "lucide-react";
import BusinessInputForm from "@/components/tool/BusinessInputForm";
import type { FormData } from "@/components/tool/BusinessInputForm";
import type { AiResult } from "@/components/tool/NameResultsGrid";
import type { DomainResult } from "@/components/tool/DomainResults";

const NameResultsGrid = dynamic(
  () => import("@/components/tool/NameResultsGrid"),
  {
    loading: () => (
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center text-sm text-slate-300">
        Loading name options...
      </div>
    ),
  }
);

const DomainResults = dynamic(() => import("@/components/tool/DomainResults"), {
  loading: () => (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center text-sm text-slate-300">
      Loading domain results...
    </div>
  ),
});

const DomainCheckingOverlay = dynamic(
  () => import("@/components/tool/DomainCheckingOverlay"),
  {
    ssr: false,
    loading: () => null,
  }
);

const DEFAULT_EXTENSIONS = [
  ".com",
  ".net",
  ".org",
  ".io",
  ".co",
  ".ai",
  ".biz",
  ".info",
  ".me",
  ".us",
  ".uk",
  ".de",
  ".fr",
  ".it",
  ".br",
  ".in",
  ".pk",
];

const steps = [
  { num: 1, label: "Describe", icon: Lightbulb },
  { num: 2, label: "Choose Names", icon: LayoutGrid },
  { num: 3, label: "Check Domains", icon: Globe },
];

export default function ToolClient() {
  const [activeStep, setActiveStep] = useState(1);
  const [formData, setFormData] = useState<FormData | null>(null);
  const [aiResults, setAiResults] = useState<AiResult[]>([]);
  const [selectedNames, setSelectedNames] = useState<string[]>([]);
  const [selectedExtensions, setSelectedExtensions] =
    useState<string[]>(DEFAULT_EXTENSIONS);
  const [domainResults, setDomainResults] = useState<DomainResult[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = useCallback(async (data: FormData) => {
    setFormData(data);
    setIsGenerating(true);
    setError(null);

    try {
      const res = await fetch("/api/generate-names", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessDescription: data.businessDescription,
          industry: data.industry,
          vibe: data.vibe,
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        setError(json.error || "Failed to generate names");
        return;
      }

      setAiResults(json.results);
      setSelectedNames([]);
      setActiveStep(2);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const handleToggleSelect = useCallback((name: string) => {
    setSelectedNames((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  }, []);

  const handleToggleExtension = useCallback((ext: string) => {
    setSelectedExtensions((prev) =>
      prev.includes(ext) ? prev.filter((e) => e !== ext) : [...prev, ext]
    );
  }, []);

  const handleSetExtensions = useCallback((exts: string[]) => {
    setSelectedExtensions(exts);
  }, []);

  const handleSelectAllNames = useCallback(() => {
    setSelectedNames(aiResults.map((r) => r.name));
  }, [aiResults]);

  const handleDeselectAllNames = useCallback(() => {
    setSelectedNames([]);
  }, []);

  const handleAddCustomName = useCallback((result: AiResult) => {
    setAiResults((prev) => [result, ...prev]);
  }, []);

  const handleRegenerateNames = useCallback(async () => {
    if (!formData) return;
    setIsRegenerating(true);
    setError(null);

    try {
      const res = await fetch("/api/generate-names", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessDescription: formData.businessDescription,
          industry: formData.industry,
          vibe: formData.vibe,
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        setError(json.error || "Failed to regenerate names");
        return;
      }

      setAiResults(json.results);
      setSelectedNames([]);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsRegenerating(false);
    }
  }, [formData]);

  const handleCheckDomains = useCallback(async () => {
    setIsChecking(true);
    setError(null);

    try {
      const res = await fetch("/api/check-domains", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          names: selectedNames,
          extensions: selectedExtensions,
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        setError(json.error || "Failed to check domains");
        return;
      }

      setDomainResults(json.results);
      setActiveStep(3);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsChecking(false);
    }
  }, [selectedNames, selectedExtensions]);

  const handleRegenerate = useCallback(() => {
    setDomainResults([]);
    setSelectedNames([]);
    setActiveStep(2);
  }, []);

  return (
    <section
      aria-labelledby="tool-heading"
      className="bg-dark-bg text-white min-h-screen pt-20 sm:pt-24 pb-32 px-4 sm:px-6 overflow-x-hidden"
    >
      {isChecking && <DomainCheckingOverlay visible />}

      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 30% 10%, rgba(204, 255, 0, 0.06) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(204, 255, 0, 0.04) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1
            id="tool-heading"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
          >
            <span className="text-white">AI Business Name Generator </span>
            <span className="text-lime-500">and Domain Checker</span>
          </h1>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Describe your business, generate brandable company names with AI,
            then check matching domain availability in one guided workflow, a free domain name generator and checker for founders.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 md:gap-6 mb-10">
          {steps.map((step, i) => {
            const StepIcon = step.icon;
            const isActive = activeStep === step.num;
            const isCompleted = activeStep > step.num;

            return (
              <div key={step.num} className="flex items-center gap-3 md:gap-6">
                <button
                  onClick={() => {
                    if (isCompleted) setActiveStep(step.num);
                  }}
                  disabled={!isCompleted}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-lime-500/10 border border-lime-500 text-lime-500"
                      : isCompleted
                        ? "bg-white/5 border border-white/10 text-neutral-300 cursor-pointer hover:bg-white/10"
                        : "bg-white/[0.02] border border-white/5 text-neutral-400"
                  }`}
                >
                  {isCompleted ? (
                    <div className="h-5 w-5 rounded-full bg-lime flex items-center justify-center">
                      <Check className="h-3 w-3 text-dark-bg" strokeWidth={3} />
                    </div>
                  ) : (
                    <StepIcon className="h-4 w-4" />
                  )}
                  <span className="hidden md:inline">{step.label}</span>
                  <span className="md:hidden">{step.num}</span>
                </button>

                {i < steps.length - 1 && (
                  <div
                    className={`h-px w-8 md:w-12 transition-colors ${
                      activeStep > step.num ? "bg-lime/40" : "bg-white/10"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 sm:px-5 py-3 text-sm text-red-300 break-words">
            <svg
              aria-hidden="true"
              className="h-4 w-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            {error}
          </div>
        )}

        <div className="rounded-3xl p-6 md:p-8 bg-[#1a1a1a] border border-neutral-800 shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
          {activeStep === 1 && (
            <BusinessInputForm
              onSubmit={handleFormSubmit}
              isLoading={isGenerating}
            />
          )}

          {activeStep === 2 && (
            <NameResultsGrid
              results={aiResults}
              selectedNames={selectedNames}
              selectedExtensions={selectedExtensions}
              onToggleSelect={handleToggleSelect}
              onSelectAllNames={handleSelectAllNames}
              onDeselectAllNames={handleDeselectAllNames}
              onToggleExtension={handleToggleExtension}
              onSetExtensions={handleSetExtensions}
              onAddCustomName={handleAddCustomName}
              onCheckDomains={handleCheckDomains}
              onRegenerate={handleRegenerateNames}
              isChecking={isChecking}
              isRegenerating={isRegenerating}
            />
          )}

          {activeStep === 3 && (
            <DomainResults results={domainResults} onRegenerate={handleRegenerate} />
          )}
        </div>
      </div>
    </section>
  );
}
