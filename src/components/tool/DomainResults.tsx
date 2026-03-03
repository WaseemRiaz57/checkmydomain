import { motion } from "framer-motion";
import {
  ExternalLink,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Crown,
  Globe,
} from "lucide-react";

export interface DomainResult {
  domain: string;
  extension: string;
  status: "available" | "taken" | "premium";
}

interface Props {
  results: DomainResult[];
  onRegenerate: () => void;
}

const statusConfig = {
  available: {
    label: "Available",
    icon: CheckCircle2,
    badge: "bg-lime/15 text-lime border border-lime/20",
    row: "hover:bg-lime/5",
  },
  taken: {
    label: "Taken",
    icon: XCircle,
    badge: "bg-red-500/15 text-red-400 border border-red-500/20",
    row: "opacity-60",
  },
  premium: {
    label: "Premium",
    icon: Crown,
    badge: "bg-amber-500/15 text-amber-400 border border-amber-500/20",
    row: "hover:bg-amber-500/5",
  },
};

const rowVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.06, duration: 0.35 },
  }),
};

export default function DomainResults({ results, onRegenerate }: Props) {
  const availableCount = results.filter((r) => r.status === "available").length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Globe className="h-5 w-5 text-lime" />
            <p className="text-sm font-medium text-white">
              {results.length} domains checked
            </p>
          </div>
          <p className="text-xs text-slate-500">
            {availableCount} available domain{availableCount !== 1 ? "s" : ""} found
          </p>
        </div>
      </div>

      {/* Domain List */}
      <div className="glass-card rounded-xl overflow-hidden">
        {results.map((result, i) => {
          const config = statusConfig[result.status];
          const StatusIcon = config.icon;

          return (
            <motion.div
              key={`${result.domain}${result.extension}`}
              custom={i}
              variants={rowVariants}
              initial="hidden"
              animate="visible"
              className={`p-4 border-b border-white/5 last:border-b-0 flex justify-between items-center transition-colors ${config.row}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <StatusIcon
                  className={`h-4 w-4 shrink-0 ${
                    result.status === "available"
                      ? "text-lime"
                      : result.status === "taken"
                        ? "text-red-400"
                        : "text-amber-400"
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {result.domain}
                    <span className="text-slate-400">{result.extension}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {/* Status badge */}
                <span
                  className={`${config.badge} px-3 py-1 rounded-full text-xs font-bold`}
                >
                  {config.label}
                </span>

                {/* Action button */}
                {result.status === "available" && (
                  <a
                    href={`https://www.namecheap.com/domains/registration/results/?domain=${result.domain}${result.extension}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-lime text-dark-bg px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 hover:brightness-110 transition-all"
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
                    className="border border-amber-500/30 text-amber-400 px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 hover:bg-amber-500/10 transition-all"
                  >
                    Inquire
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Regenerate */}
      <div className="mt-8 flex justify-center">
        <button
          onClick={onRegenerate}
          className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-sm font-medium text-slate-300 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all"
        >
          <RefreshCw className="h-4 w-4" />
          Regenerate Names
        </button>
      </div>
    </motion.div>
  );
}
