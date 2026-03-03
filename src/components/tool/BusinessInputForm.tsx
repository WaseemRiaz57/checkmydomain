import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ChevronDown, Loader2 } from "lucide-react";

export interface FormData {
  businessDescription: string;
  industry: string;
  vibe: string;
}

interface Props {
  onSubmit: (data: FormData) => void;
  isLoading: boolean;
}

const industries = [
  "Technology / SaaS",
  "E-Commerce / Retail",
  "Health & Wellness",
  "Finance / Fintech",
  "Education / EdTech",
  "Food & Beverage",
  "Travel & Hospitality",
  "Real Estate",
  "Media & Entertainment",
  "Agency / Consulting",
  "Fashion & Beauty",
  "Sports & Fitness",
  "Non-Profit / Social",
  "Other",
];

const vibes = [
  "Modern & Minimal",
  "Bold & Playful",
  "Professional & Trustworthy",
  "Techy & Futuristic",
  "Warm & Friendly",
  "Luxurious & Premium",
  "Quirky & Creative",
  "Clean & Corporate",
];

function CustomSelect({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-slate-300 mb-2">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-left transition-all hover:border-white/20 focus:border-lime/50 focus:outline-none focus:ring-1 focus:ring-lime/50"
      >
        <span className={value ? "text-white" : "text-slate-500"}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.15 }}
          className="absolute z-50 mt-2 w-full max-h-60 overflow-y-auto rounded-xl border border-white/10 bg-dark-card/95 backdrop-blur-xl shadow-2xl no-scrollbar"
        >
          {options.map((opt) => (
            <button
              type="button"
              key={opt}
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-white/5 ${
                value === opt
                  ? "text-lime bg-lime/5"
                  : "text-slate-300"
              }`}
            >
              {opt}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
}

export default function BusinessInputForm({ onSubmit, isLoading }: Props) {
  const [formData, setFormData] = useState<FormData>({
    businessDescription: "",
    industry: "",
    vibe: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.businessDescription.trim()) return;
    onSubmit(formData);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Describe your business
        </label>
        <textarea
          value={formData.businessDescription}
          onChange={(e) =>
            setFormData({ ...formData, businessDescription: e.target.value })
          }
          placeholder="e.g. An AI-powered platform that helps small businesses generate unique brand names and check domain availability instantly..."
          required
          rows={5}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-lime/50 focus:outline-none focus:ring-1 focus:ring-lime/50 transition-all resize-none leading-relaxed"
        />
        <p className="text-xs text-slate-500 mt-1.5">
          Be as detailed as possible — the AI uses this to generate better names.
        </p>
      </div>

      {/* Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <CustomSelect
          label="Industry"
          value={formData.industry}
          onChange={(v) => setFormData({ ...formData, industry: v })}
          options={industries}
          placeholder="Select your industry"
        />
        <CustomSelect
          label="Brand Vibe"
          value={formData.vibe}
          onChange={(v) => setFormData({ ...formData, vibe: v })}
          options={vibes}
          placeholder="Select a vibe"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading || !formData.businessDescription.trim()}
        className="bg-lime text-dark-bg px-10 py-5 rounded-lg font-bold text-lg w-full flex justify-center items-center gap-2 hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Generating Names...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate AI Names
          </>
        )}
      </button>
    </motion.form>
  );
}
