import { motion, AnimatePresence } from "framer-motion";
import { Check, Search, Loader2, Info } from "lucide-react";

export interface AiResult {
  name: string;
  tagline: string;
  explanation: string;
}

interface Props {
  results: AiResult[];
  selectedNames: string[];
  onToggleSelect: (name: string) => void;
  onCheckDomains: () => void;
  isChecking: boolean;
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
  onToggleSelect,
  onCheckDomains,
  isChecking,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="text-center mb-8">
        <p className="text-slate-400 text-sm">
          Select the names you like, then check domain availability.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map((result, i) => {
          const isSelected = selectedNames.includes(result.name);

          return (
            <motion.div
              key={result.name}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              onClick={() => onToggleSelect(result.name)}
              className={`glass-card rounded-xl p-6 relative group cursor-pointer transition-all duration-300 ${
                isSelected
                  ? "border-lime/40 shadow-[0_0_20px_rgba(204,255,0,0.1)]"
                  : "hover:border-white/20"
              }`}
            >
              {/* Checkbox */}
              <div
                className={`absolute top-4 right-4 h-5 w-5 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${
                  isSelected
                    ? "bg-lime border-lime"
                    : "border-white/20 group-hover:border-white/40"
                }`}
              >
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  >
                    <Check className="h-3 w-3 text-dark-bg" strokeWidth={3} />
                  </motion.div>
                )}
              </div>

              {/* Name */}
              <h3 className="text-xl font-bold text-white mb-1.5 pr-8">
                {result.name}
              </h3>

              {/* Tagline */}
              <p className="text-sm text-slate-400 leading-relaxed">
                {result.tagline}
              </p>

              {/* Explanation (hover reveal) */}
              <div className="mt-3 overflow-hidden">
                <div className="flex items-start gap-2 pt-3 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Info className="h-3.5 w-3.5 text-lime mt-0.5 shrink-0" />
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {result.explanation}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Sticky Action Bar */}
      <AnimatePresence>
        {selectedNames.length > 0 && (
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
                    <span className="text-lime font-bold text-sm">
                      {selectedNames.length}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      {selectedNames.length} name{selectedNames.length > 1 ? "s" : ""} selected
                    </p>
                    <p className="text-xs text-slate-400">
                      Ready to check domain availability
                    </p>
                  </div>
                </div>

                <button
                  onClick={onCheckDomains}
                  disabled={isChecking}
                  className="bg-lime text-dark-bg px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                >
                  {isChecking ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Checking...
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4" />
                      Check Domain Availability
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
