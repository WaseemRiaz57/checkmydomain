"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lightbulb, LayoutGrid, Globe, Check } from "lucide-react";
import BusinessInputForm from "@/components/tool/BusinessInputForm";
import NameResultsGrid from "@/components/tool/NameResultsGrid";
import DomainResults from "@/components/tool/DomainResults";
import DomainCheckingOverlay from "@/components/tool/DomainCheckingOverlay";
import type { FormData } from "@/components/tool/BusinessInputForm";
import type { AiResult } from "@/components/tool/NameResultsGrid";
import type { DomainResult } from "@/components/tool/DomainResults";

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

/* ──────────────────────────────────────────────
   Step indicator config
   ────────────────────────────────────────────── */
const steps = [
  { num: 1, label: "Describe", icon: Lightbulb },
  { num: 2, label: "Choose Names", icon: LayoutGrid },
  { num: 3, label: "Check Domains", icon: Globe },
];

/* ──────────────────────────────────────────────
   Page Component
   ────────────────────────────────────────────── */
export default function ToolPage() {
  const [activeStep, setActiveStep] = useState(1);
  const [formData, setFormData] = useState<FormData | null>(null);
  const [aiResults, setAiResults] = useState<AiResult[]>([]);
  const [selectedNames, setSelectedNames] = useState<string[]>([]);
  const [selectedExtensions, setSelectedExtensions] = useState<string[]>(DEFAULT_EXTENSIONS);
  const [domainResults, setDomainResults] = useState<DomainResult[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* Step 1 → Step 2: call /api/generate-names */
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

  /* Toggle name selection */
  const handleToggleSelect = useCallback((name: string) => {
    setSelectedNames((prev) =>
      prev.includes(name)
        ? prev.filter((n) => n !== name)
        : [...prev, name]
    );
  }, []);

  /* Toggle extension selection */
  const handleToggleExtension = useCallback((ext: string) => {
    setSelectedExtensions((prev) =>
      prev.includes(ext)
        ? prev.filter((e) => e !== ext)
        : [...prev, ext]
    );
  }, []);

  /* Set extensions directly (for select-all / deselect-all) */
  const handleSetExtensions = useCallback((exts: string[]) => {
    setSelectedExtensions(exts);
  }, []);

  /* Select all names */
  const handleSelectAllNames = useCallback(() => {
    setSelectedNames(aiResults.map((r) => r.name));
  }, [aiResults]);

  /* Deselect all names */
  const handleDeselectAllNames = useCallback(() => {
    setSelectedNames([]);
  }, []);

  /* Add a custom name to the grid */
  const handleAddCustomName = useCallback((result: AiResult) => {
    setAiResults((prev) => [result, ...prev]);
  }, []);

  /* Regenerate names (re-call AI with same form data) */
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

  /* Step 2 → Step 3: call /api/check-domains */
  const handleCheckDomains = useCallback(async () => {
    setIsChecking(true);
    setError(null);

    try {
      const res = await fetch("/api/check-domains", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ names: selectedNames, extensions: selectedExtensions }),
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

  /* Regenerate → back to Step 2 */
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
        {/* Domain checking full-screen overlay */}
        <DomainCheckingOverlay visible={isChecking} />

        {/* Mesh overlay */}
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 30% 10%, rgba(204, 255, 0, 0.06) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(204, 255, 0, 0.04) 0%, transparent 50%)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Headline */}
          <div className="text-center mb-12">
            <h1 id="tool-heading" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              <span className="text-white">Find Your </span>
              <span className="text-lime-500">Perfect</span>
              <span className="text-white"> Domain</span>
            </h1>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Describe your business, let AI generate unique brand names, and
              check domain availability — all in one place.
            </p>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-3 md:gap-6 mb-10">
            {steps.map((step, i) => {
              const StepIcon = step.icon;
              const isActive = activeStep === step.num;
              const isCompleted = activeStep > step.num;

              return (
                <div key={step.num} className="flex items-center gap-3 md:gap-6">
                  <button
                    onClick={() => {
                      // Only allow going back to completed steps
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

                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div
                      className={`h-px w-8 md:w-12 transition-colors ${
                        activeStep > step.num
                          ? "bg-lime/40"
                          : "bg-white/10"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Error banner */}
          {error && (
            <div className="mb-6 flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 sm:px-5 py-3 text-sm text-red-300 break-words">
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              {error}
            </div>
          )}

          {/* Step Content */}
          <div className="rounded-3xl p-6 md:p-8 bg-[#1a1a1a] border border-neutral-800 shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
            <AnimatePresence mode="wait">
              {activeStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <BusinessInputForm
                    onSubmit={handleFormSubmit}
                    isLoading={isGenerating}
                  />
                </motion.div>
              )}

              {activeStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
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
                </motion.div>
              )}

              {activeStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <DomainResults
                    results={domainResults}
                    onRegenerate={handleRegenerate}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
    </section>
  );
}
