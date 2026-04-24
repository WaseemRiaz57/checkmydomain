import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Globe,
  Search,
  SlidersHorizontal,
  ChevronDown,
  Check,
  Minus,
  X,
  Star,
} from "lucide-react";

export interface DomainResult {
  domain: string;
  extension: string;
  status: "available" | "taken" | "premium" | "error";
}

interface Props {
  results: DomainResult[];
  onRegenerate: () => void;
}

/* ── Status config ── */
const statusConfig = {
  available: {
    label: "Available",
    icon: CheckCircle2,
    badge: "bg-lime/15 text-lime border border-lime/20",
    row: "hover:bg-lime/5",
    iconColor: "text-lime",
  },
  taken: {
    label: "Taken",
    icon: XCircle,
    badge: "bg-red-500/15 text-red-400 border border-red-500/20",
    row: "opacity-60",
    iconColor: "text-red-400",
  },
  premium: {
    label: "Premium",
    icon: CheckCircle2,
    badge: "bg-amber-500/15 text-amber-400 border border-amber-500/20",
    row: "hover:bg-amber-500/5",
    iconColor: "text-amber-400",
  },
  error: {
    label: "Error",
    icon: XCircle,
    badge: "bg-slate-500/15 text-slate-400 border border-slate-500/20",
    row: "opacity-40",
    iconColor: "text-slate-400",
  },
};

type SortOption = "default" | "a-z" | "z-a" | "extension" | "status";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default", label: "Default Order" },
  { value: "a-z", label: "Name: A → Z" },
  { value: "z-a", label: "Name: Z → A" },
  { value: "extension", label: "Group by Extension" },
  { value: "status", label: "Available First" },
];

const rowVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: Math.min(i * 0.03, 0.6), duration: 0.3 },
  }),
};

export default function DomainResults({ results, onRegenerate }: Props) {
  /* ── Local state ── */
  const [searchQuery, setSearchQuery] = useState("");
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);
  const [showOnlySelected, setShowOnlySelected] = useState(false);
  const [activeExtFilters, setActiveExtFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [sortOpen, setSortOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [selectedDomains, setSelectedDomains] = useState<Set<string>>(new Set());

  /* ── Derived: unique extensions from results ── */
  const uniqueExtensions = useMemo(() => {
    const exts = new Set(results.map((r) => r.extension));
    return Array.from(exts).sort();
  }, [results]);

  /* ── Toggle extension filter ── */
  const toggleExtFilter = useCallback((ext: string) => {
    setActiveExtFilters((prev) =>
      prev.includes(ext) ? prev.filter((e) => e !== ext) : [...prev, ext]
    );
  }, []);

  /* ── Toggle domain selection ── */
  const toggleDomainSelection = useCallback((key: string) => {
    setSelectedDomains((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

  /* ── Filtered + Sorted results ── */
  const filteredResults = useMemo(() => {
    let list = [...results];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (r) =>
          r.domain.toLowerCase().includes(q) ||
          r.extension.toLowerCase().includes(q) ||
          `${r.domain}${r.extension}`.toLowerCase().includes(q)
      );
    }

    // Status filter
    if (showOnlyAvailable) {
      list = list.filter((r) => r.status === "available");
    }

    // Extension filter
    if (activeExtFilters.length > 0) {
      list = list.filter((r) => activeExtFilters.includes(r.extension));
    }

    // Selected-only filter
    if (showOnlySelected) {
      list = list.filter((r) => selectedDomains.has(`${r.domain}${r.extension}`));
    }

    // Sort
    switch (sortBy) {
      case "a-z":
        list.sort((a, b) => a.domain.localeCompare(b.domain));
        break;
      case "z-a":
        list.sort((a, b) => b.domain.localeCompare(a.domain));
        break;
      case "extension":
        list.sort((a, b) => a.extension.localeCompare(b.extension) || a.domain.localeCompare(b.domain));
        break;
      case "status": {
        const order = { available: 0, premium: 1, error: 2, taken: 3 };
        list.sort((a, b) => order[a.status] - order[b.status] || a.domain.localeCompare(b.domain));
        break;
      }
    }

    return list;
  }, [results, searchQuery, showOnlyAvailable, activeExtFilters, showOnlySelected, selectedDomains, sortBy]);

  /* ── Select-all on filtered list ── */
  const allFilteredSelected = filteredResults.length > 0 && filteredResults.every((r) => selectedDomains.has(`${r.domain}${r.extension}`));
  const someFilteredSelected = !allFilteredSelected && filteredResults.some((r) => selectedDomains.has(`${r.domain}${r.extension}`));

  const handleSelectAllFiltered = () => {
    if (allFilteredSelected) {
      setSelectedDomains((prev) => {
        const next = new Set(prev);
        filteredResults.forEach((r) => next.delete(`${r.domain}${r.extension}`));
        return next;
      });
    } else {
      setSelectedDomains((prev) => {
        const next = new Set(prev);
        filteredResults.forEach((r) => next.add(`${r.domain}${r.extension}`));
        return next;
      });
    }
  };

  /* ── Counts ── */
  const totalAvailable = results.filter((r) => r.status === "available").length;
  const totalTaken = results.filter((r) => r.status === "taken").length;
  const totalError = results.filter((r) => r.status === "error").length;
  const activeFilterCount =
    (showOnlyAvailable ? 1 : 0) +
    (showOnlySelected ? 1 : 0) +
    activeExtFilters.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ════════════════════════════════════════
          HEADER + STATS
         ════════════════════════════════════════ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Globe className="h-5 w-5 text-lime" />
            <p className="text-sm font-medium text-white">
              {results.length} domains checked
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="text-lime">{totalAvailable} available</span>
            <span className="text-slate-500">·</span>
            <span className="text-red-400">{totalTaken} taken</span>
            {totalError > 0 && (
              <>
                <span className="text-slate-500">·</span>
                <span className="text-slate-400">{totalError} error</span>
              </>
            )}
          </div>
        </div>

        {/* Regenerate */}
        <button
          onClick={onRegenerate}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-xs font-medium text-slate-300 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Start Over
        </button>
      </div>

      {/* ════════════════════════════════════════
          SEARCH + SORT BAR
         ════════════════════════════════════════ */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search domains..."
            className="w-full bg-white/[0.04] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-lime/40 focus:ring-1 focus:ring-lime/20 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Sort Dropdown */}
        <div className="relative shrink-0">
          <button
            onClick={() => setSortOpen(!sortOpen)}
            className="h-[42px] px-4 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-slate-300 flex items-center gap-2 hover:bg-white/[0.08] hover:border-white/20 transition-all w-full sm:w-auto"
          >
            <span className="text-slate-500 text-xs">Sort:</span>
            <span className="font-medium">{SORT_OPTIONS.find((o) => o.value === sortBy)?.label}</span>
            <ChevronDown className={`h-3.5 w-3.5 ml-1 transition-transform ${sortOpen ? "rotate-180" : ""}`} />
          </button>
          <AnimatePresence>
            {sortOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 z-50 w-52 bg-[#1a1a2e] border border-white/10 rounded-xl shadow-2xl overflow-hidden"
              >
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setSortBy(opt.value);
                      setSortOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm flex items-center justify-between transition-colors ${
                      sortBy === opt.value
                        ? "bg-lime/10 text-lime"
                        : "text-slate-300 hover:bg-white/5"
                    }`}
                  >
                    {opt.label}
                    {sortBy === opt.value && <Check className="h-3.5 w-3.5" />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Filter Toggle */}
        <button
          onClick={() => setFiltersOpen(!filtersOpen)}
          className={`h-[42px] px-4 rounded-xl border text-sm font-medium flex items-center gap-2 transition-all shrink-0 ${
            filtersOpen || activeFilterCount > 0
              ? "bg-lime/10 border-lime/30 text-lime"
              : "bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]"
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {activeFilterCount > 0 && (
            <span className="h-5 w-5 rounded-full bg-lime text-dark-bg text-[10px] font-bold flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* ════════════════════════════════════════
          FILTER BAR (collapsible)
         ════════════════════════════════════════ */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mb-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              {/* Toggle Filters Row */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                {/* Available Only */}
                <button
                  onClick={() => setShowOnlyAvailable(!showOnlyAvailable)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                    showOnlyAvailable
                      ? "bg-lime/15 border-lime/40 text-lime"
                      : "bg-white/[0.03] border-white/10 text-slate-400 hover:border-white/20"
                  }`}
                >
                  <CheckCircle2 className="h-3 w-3" />
                  Available Only
                </button>

                {/* Selected Only */}
                <button
                  onClick={() => setShowOnlySelected(!showOnlySelected)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                    showOnlySelected
                      ? "bg-lime/15 border-lime/40 text-lime"
                      : "bg-white/[0.03] border-white/10 text-slate-400 hover:border-white/20"
                  }`}
                >
                  <Star className="h-3 w-3" />
                  Selected Only
                  {selectedDomains.size > 0 && (
                    <span className="text-[10px] opacity-70">({selectedDomains.size})</span>
                  )}
                </button>

                {/* Clear all filters */}
                {activeFilterCount > 0 && (
                  <button
                    onClick={() => {
                      setShowOnlyAvailable(false);
                      setShowOnlySelected(false);
                      setActiveExtFilters([]);
                      setSearchQuery("");
                    }}
                    className="px-3 py-1.5 rounded-full text-xs font-medium text-red-400 border border-red-500/20 hover:bg-red-500/10 transition-all flex items-center gap-1"
                  >
                    <X className="h-3 w-3" />
                    Clear All
                  </button>
                )}
              </div>

              {/* Extension Filter Pills */}
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-600 mb-2">
                  Filter by Extension
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {uniqueExtensions.map((ext) => {
                    const isActive = activeExtFilters.includes(ext);
                    const extCount = results.filter((r) => r.extension === ext).length;
                    return (
                      <button
                        key={ext}
                        onClick={() => toggleExtFilter(ext)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                          isActive
                            ? "bg-lime/15 border-lime/40 text-lime"
                            : "bg-white/[0.03] border-white/10 text-slate-400 hover:border-white/20"
                        }`}
                      >
                        {ext}
                        <span className="ml-1 opacity-50">{extCount}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ════════════════════════════════════════
          SELECT ALL + RESULTS COUNT
         ════════════════════════════════════════ */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-slate-500">
          Showing <span className="text-white font-medium">{filteredResults.filter((r) => r.status === "available").length}</span> of {results.length} results
        </p>
        <button
          onClick={handleSelectAllFiltered}
          className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-lime transition-colors"
        >
          <span
            className={`h-4 w-4 rounded border-2 flex items-center justify-center transition-all ${
              allFilteredSelected
                ? "bg-lime border-lime"
                : someFilteredSelected
                  ? "border-lime/60 bg-lime/20"
                  : "border-white/20"
            }`}
          >
            {allFilteredSelected && <Check className="h-2.5 w-2.5 text-dark-bg" strokeWidth={3} />}
            {someFilteredSelected && !allFilteredSelected && <Minus className="h-2.5 w-2.5 text-lime" strokeWidth={3} />}
          </span>
          {allFilteredSelected ? "Deselect All" : "Select All"}
        </button>
      </div>

      {/* ════════════════════════════════════════
          DOMAIN LIST
         ════════════════════════════════════════ */}
      <div className="glass-card rounded-xl overflow-hidden">
        {filteredResults.filter((r) => r.status === "available").length === 0 ? (
          <div className="p-8 text-center">
            <Search className="h-8 w-8 text-slate-600 mx-auto mb-3" />
            <p className="text-sm text-slate-400">No domains match your filters.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setShowOnlyAvailable(false);
                setShowOnlySelected(false);
                setActiveExtFilters([]);
              }}
              className="mt-3 text-xs text-lime hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          filteredResults
            .filter((result) => result.status === "available")
            .map((result, i) => {
            const config = statusConfig[result.status];
            const StatusIcon = config.icon;
            const domainKey = `${result.domain}${result.extension}`;
            const isSelected = selectedDomains.has(domainKey);

            return (
              <motion.div
                key={domainKey}
                custom={i}
                variants={rowVariants}
                initial="hidden"
                animate="visible"
                className={`flex items-center justify-between gap-2 p-2 sm:p-3 border-b border-white/5 last:border-b-0 transition-colors ${config.row}`}
              >
                {/* Left: checkbox + icon + domain text */}
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  {/* Selection checkbox */}
                  <button
                    onClick={() => toggleDomainSelection(domainKey)}
                    className={`h-5 w-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                      isSelected
                        ? "bg-lime border-lime"
                        : "border-white/15 hover:border-white/30"
                    }`}
                  >
                    {isSelected && <Check className="h-3 w-3 text-dark-bg" strokeWidth={3} />}
                  </button>

                  {/* Status icon */}
                  <StatusIcon className={`h-4 w-4 flex-shrink-0 ${config.iconColor}`} />

                  {/* Domain name */}
                  <p className="truncate text-sm sm:text-base font-medium text-white">
                    {result.domain}
                    <span className="text-slate-400">{result.extension}</span>
                  </p>
                </div>

                {/* Right: status badge + action button */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {/* Status badge */}
                  <span className={`${config.badge} px-3 py-1 rounded-full text-xs font-bold hidden sm:inline-flex`}>
                    {config.label}
                  </span>

                  {/* Action button */}
                  {result.status === "available" && (
                    <a
                      href={`https://www.hostinger.com/domain-name-search?domain=${encodeURIComponent(`${result.domain}${result.extension}`)}&REFERRALCODE=S2RWASEEMHYI`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-lime-500 text-black text-xs px-2 py-1.5 sm:text-sm sm:px-4 sm:py-2 rounded-md font-semibold flex items-center gap-1 sm:gap-1.5 hover:bg-lime-400 transition-colors whitespace-nowrap"
                    >
                      Buy Now
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {result.status === "premium" && (
                    <a
                      href={`https://www.namecheap.com/domains/registration/results/?domain=${result.domain}${result.extension}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-amber-500/30 text-amber-400 text-xs px-2 py-1.5 sm:text-sm sm:px-4 sm:py-2 rounded-lg font-bold flex items-center gap-1 sm:gap-1.5 hover:bg-amber-500/10 transition-all whitespace-nowrap"
                    >
                      Inquire
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {(result.status === "taken" || result.status === "error") && (
                    <span className={`${config.badge} px-3 py-1 rounded-full text-xs font-bold sm:hidden`}>
                      {config.label}
                    </span>
                  )}
                </div>
              </motion.div>
            );
            })
        )}
      </div>

      {/* ════════════════════════════════════════
          STICKY BAR (when items are selected)
         ════════════════════════════════════════ */}
      <AnimatePresence>
        {selectedDomains.size > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-50 p-4"
          >
            <div className="max-w-4xl mx-auto glass-card rounded-2xl p-4 glow-lime border-lime/20">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-lime/10 flex items-center justify-center">
                    <Star className="h-4 w-4 text-lime" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      {selectedDomains.size} domain{selectedDomains.size > 1 ? "s" : ""} saved
                    </p>
                    <p className="text-xs text-slate-400">
                      Use &quot;Selected Only&quot; filter to view
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedDomains(new Set())}
                  className="px-4 py-2 rounded-xl border border-white/10 text-xs font-medium text-slate-300 hover:bg-white/5 transition-all"
                >
                  Clear Selection
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
