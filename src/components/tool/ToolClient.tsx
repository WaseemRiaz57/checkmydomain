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
      <div className="panel p-6 text-center text-sm text-ink-2">
        Loading name options...
      </div>
    ),
  }
);

const DomainResults = dynamic(() => import("@/components/tool/DomainResults"), {
  loading: () => (
    <div className="panel p-6 text-center text-sm text-ink-2">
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
    <>
    <section
      aria-labelledby="tool-heading"
      className="px-4 pt-16 sm:px-6 md:pt-24"
    >
      <div className="mx-auto max-w-6xl">
        <div>
          <h1
            id="tool-heading"
            className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-6xl"
          >
            Free AI Business Name Generator with Domain Check
          </h1>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-2">
            Describe your business, generate brandable company names with AI,
            then check matching domain availability in one guided workflow, a free domain name generator and checker for founders.
          </p>
        </div>
      </div>
    </section>

    <section className="px-4 pb-24 pt-10 sm:px-6 md:pb-32">
      {isChecking && <DomainCheckingOverlay visible />}

      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center gap-3 md:gap-6">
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
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-card text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-lime/10 border border-lime text-lime"
                      : isCompleted
                        ? "bg-ink/5 border border-rule text-ink-2 cursor-pointer hover:bg-ink/10"
                        : "bg-ink/[0.02] border border-rule text-muted"
                  }`}
                >
                  {isCompleted ? (
                    <div className="h-5 w-5 rounded-full bg-lime flex items-center justify-center">
                      <Check className="h-3 w-3 text-paper" strokeWidth={3} />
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
                      activeStep > step.num ? "bg-lime/40" : "bg-ink/10"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-card border border-error/20 bg-error/10 px-4 sm:px-5 py-3 text-sm text-error break-words">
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

        <div className="rounded-card p-6 md:p-8 bg-paper-2 border border-paper-3 ">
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
    </>
  );
}
