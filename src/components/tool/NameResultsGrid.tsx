"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Search, Loader2, Info, RefreshCw, Plus, Minus } from "lucide-react";

export interface AiResult {
  name: string;
  tagline: string;
  explanation: string;
}

const PRESET_EXTENSIONS = [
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

interface Props {
  results: AiResult[];
  selectedNames: string[];
  selectedExtensions: string[];
  onToggleSelect: (name: string) => void;
  onSelectAllNames: () => void;
  onDeselectAllNames: () => void;
  onToggleExtension: (ext: string) => void;
  onSetExtensions: (exts: string[]) => void;
  onAddCustomName: (result: AiResult) => void;
  onCheckDomains: () => void;
  onRegenerate: () => void;
  isChecking: boolean;
  isRegenerating: boolean;
}

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.08, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
};

export default function NameResultsGrid({
  results,
  selectedNames,
  selectedExtensions,
  onToggleSelect,
  onSelectAllNames,
  onDeselectAllNames,
  onToggleExtension,
  onSetExtensions,
  onAddCustomName,
  onCheckDomains,
  onRegenerate,
  isChecking,
  isRegenerating,
}: Props) {
  const [customName, setCustomName] = useState("");
  const [customExt, setCustomExt] = useState("");

  /* ── All extensions currently in play (presets + any custom ones already selected) ── */
  const allExtensions = useMemo(() => {
    const set = new Set([...PRESET_EXTENSIONS, ...selectedExtensions]);
    return Array.from(set);
  }, [selectedExtensions]);

  /* ── Derived select-all states ── */
  const allNamesSelected = results.length > 0 && selectedNames.length === results.length;
  const someNamesSelected = selectedNames.length > 0 && !allNamesSelected;

  const allExtsSelected = allExtensions.length > 0 && selectedExtensions.length === allExtensions.length;
  const someExtsSelected = selectedExtensions.length > 0 && !allExtsSelected;

  const handleAddCustomName = () => {
    const trimmed = customName.trim();
    if (!trimmed) return;
    if (results.some((r) => r.name.toLowerCase() === trimmed.toLowerCase())) return;
    onAddCustomName({
      name: trimmed,
      tagline: "Custom name",
      explanation: "Added manually by you.",
    });
    setCustomName("");
  };

  const handleAddCustomExt = () => {
    let ext = customExt.trim().toLowerCase();
    if (!ext) return;
    if (!ext.startsWith(".")) ext = `.${ext}`;
    // Only allow valid-looking extensions
    if (!/^\.[a-z]{2,10}$/.test(ext)) return;
    if (allExtensions.includes(ext)) {
      // If it exists but isn't selected, select it
      if (!selectedExtensions.includes(ext)) onToggleExtension(ext);
      setCustomExt("");
      return;
    }
    // Add it by toggling (it will be new, so it gets added)
    onToggleExtension(ext);
    setCustomExt("");
  };

  const handleToggleAllExtensions = () => {
    if (allExtsSelected) {
      onSetExtensions([]);
    } else {
      onSetExtensions([...allExtensions]);
    }
  };

  const handleToggleAllNames = () => {
    if (allNamesSelected) {
      onDeselectAllNames();
    } else {
      onSelectAllNames();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="sr-only">Generated Business Names</h2>

      {/* Header */}
      <div className="text-center mb-6">
        <p className="text-muted text-sm">
          Select the names you like, then check domain availability.
        </p>
      </div>

      {/* ════════════════════════════════════════════
          EXTENSION SELECTOR
          ════════════════════════════════════════════ */}
      <div className="mb-6 p-4 rounded-lg bg-ink/[0.02] border border-rule">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-semibold  text-muted">
            Domain Extensions
          </p>
          {/* Select All Extensions */}
          <button
            onClick={handleToggleAllExtensions}
            className="flex items-center gap-1.5 text-xs font-medium text-muted hover:text-lime transition-colors"
          >
            <span
              className={`h-4 w-4 rounded border-2 flex items-center justify-center transition-colors ${
                allExtsSelected
                  ? "bg-lime border-lime"
                  : someExtsSelected
                    ? "border-lime/60 bg-lime/20"
                    : "border-muted/60"
              }`}
            >
              {allExtsSelected && <Check className="h-2.5 w-2.5 text-paper" strokeWidth={3} />}
              {someExtsSelected && !allExtsSelected && <Minus className="h-2.5 w-2.5 text-lime" strokeWidth={3} />}
            </span>
            {allExtsSelected ? "Deselect All" : "Select All"}
          </button>
        </div>

        {/* Extension Pills */}
        <div className="flex flex-wrap gap-2 mb-3">
          {allExtensions.map((ext) => {
            const isActive = selectedExtensions.includes(ext);
            const isCustom = !PRESET_EXTENSIONS.includes(ext);
            return (
              <button
                key={ext}
                onClick={() => onToggleExtension(ext)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-semibold border transition-colors duration-200 ${
                  isActive
                    ? "bg-lime/15 border-lime/40 text-lime "
                    : "bg-ink/[0.03] border-rule text-muted hover:border-muted/60 hover:text-ink-2"
                }`}
              >
                {ext}
                {isCustom && (
                  <span className="ml-1 text-xs opacity-60">✦</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Custom Extension Input */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={customExt}
            onChange={(e) => setCustomExt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddCustomExt()}
            aria-label="Add custom domain extension"
            placeholder=".store, .dev, .xyz..."
            className="flex-1 max-w-[200px] bg-paper border border-muted/60 rounded-lg px-3 py-1.5 text-xs text-ink placeholder:text-muted focus:outline-none focus:border-lime/40 focus:ring-1 focus:ring-lime/20 transition-colors"
          />
          <button
            onClick={handleAddCustomExt}
            disabled={!customExt.trim()}
            className="h-[30px] px-3 rounded-lg bg-ink/[0.06] border border-rule text-xs font-semibold text-ink-2 flex items-center gap-1 hover:bg-ink/10 hover:border-muted/60 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Plus className="h-3 w-3" />
            Add
          </button>
        </div>
      </div>

      {/* ════════════════════════════════════════════
          CUSTOM NAME INPUT + REGENERATE
          ════════════════════════════════════════════ */}
      <div className="mb-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="flex flex-1 items-center gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddCustomName()}
              aria-label="Add a custom business name"
              placeholder="Add your own name..."
              className="w-full bg-paper border border-muted/60 rounded-lg px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-lime/40 focus:ring-1 focus:ring-lime/20 transition-colors"
            />
          </div>
          <button
            onClick={handleAddCustomName}
            disabled={!customName.trim()}
            className="shrink-0 h-[42px] px-4 rounded-lg bg-ink/[0.06] border border-rule text-sm font-semibold text-ink-2 flex items-center gap-1.5 hover:bg-ink/10 hover:border-muted/60 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>
        </div>

        <button
          onClick={onRegenerate}
          disabled={isRegenerating}
          className="shrink-0 h-[42px] px-5 rounded-lg border border-rule text-sm font-semibold text-ink-2 flex items-center justify-center gap-2 hover:bg-ink/[0.06] hover:border-muted/60 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRegenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <RefreshCw className="h-4 w-4" />
              Regenerate
            </>
          )}
        </button>
      </div>

      {/* ════════════════════════════════════════════
          SELECT ALL NAMES + GRID
          ════════════════════════════════════════════ */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-semibold  text-muted">
          Generated Names ({results.length})
        </p>
        <button
          onClick={handleToggleAllNames}
          className="flex items-center gap-1.5 text-xs font-medium text-muted hover:text-lime transition-colors"
        >
          <span
            className={`h-4 w-4 rounded border-2 flex items-center justify-center transition-colors ${
              allNamesSelected
                ? "bg-lime border-lime"
                : someNamesSelected
                  ? "border-lime/60 bg-lime/20"
                  : "border-muted/60"
            }`}
          >
            {allNamesSelected && <Check className="h-2.5 w-2.5 text-paper" strokeWidth={3} />}
            {someNamesSelected && !allNamesSelected && <Minus className="h-2.5 w-2.5 text-lime" strokeWidth={3} />}
          </span>
          {allNamesSelected ? "Deselect All" : "Select All"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map((result, i) => {
          const isSelected = selectedNames.includes(result.name);
          const isCustom = result.explanation === "Added manually by you.";

          return (
            <motion.div
              key={result.name}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              onClick={() => onToggleSelect(result.name)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onToggleSelect(result.name);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              className={`panel rounded-lg p-6 relative group cursor-pointer transition-colors duration-300 ${
                isSelected
                  ? "border-lime/40 "
                  : "hover:border-muted/60"
              }`}
            >
              {/* Checkbox */}
              <div
                aria-hidden="true"
                className={`absolute top-4 right-4 h-5 w-5 rounded-md border-2 flex items-center justify-center transition-colors duration-200 ${
                  isSelected
                    ? "bg-lime border-lime"
                    : "border-muted/60 group-hover:border-muted/60"
                }`}
              >
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  >
                    <Check className="h-3 w-3 text-paper" strokeWidth={3} />
                  </motion.div>
                )}
              </div>

              {/* Custom badge */}
              {isCustom && (
                <span className="absolute top-4 left-4 bg-lime/10 border border-lime/20 text-lime text-xs font-bold  px-2 py-0.5 rounded-full">
                  Custom
                </span>
              )}

              {/* Name */}
              <h3 className={`text-xl font-bold text-ink mb-1.5 pr-8 ${isCustom ? "mt-5" : ""}`}>
                {result.name}
              </h3>

              {/* Tagline */}
              <p className="text-sm text-muted leading-relaxed">
                {result.tagline}
              </p>

              {/* Explanation (hover reveal) */}
              {!isCustom && (
                <div className="mt-3 overflow-hidden">
                  <div className="flex items-start gap-2 pt-3 border-t border-rule opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Info className="h-3.5 w-3.5 text-lime mt-0.5 shrink-0" />
                    <p className="text-xs text-muted leading-relaxed">
                      {result.explanation}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* ════════════════════════════════════════════
          STICKY ACTION BAR
          ════════════════════════════════════════════ */}
      <AnimatePresence>
        {selectedNames.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-50 p-4"
          >
            <div className="max-w-4xl mx-auto panel rounded-lg p-4 border-lime/20">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-10 w-10 rounded-lg bg-lime/10 flex items-center justify-center shrink-0">
                    <span className="text-lime font-bold text-sm">
                      {selectedNames.length}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink">
                      {selectedNames.length} name{selectedNames.length > 1 ? "s" : ""} × {selectedExtensions.length} ext{selectedExtensions.length !== 1 ? "s" : ""}
                      <span className="text-muted ml-1">
                        = {selectedNames.length * selectedExtensions.length} checks
                      </span>
                    </p>
                    <p className="text-xs text-muted truncate hidden sm:block">
                      {selectedExtensions.join(", ")}
                    </p>
                  </div>
                </div>

                <button
                  onClick={onCheckDomains}
                  disabled={isChecking || selectedExtensions.length === 0}
                  className="bg-lime text-paper w-full sm:w-auto px-6 py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                >
                  {isChecking ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Checking...
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4" />
                      Check Availability
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
