"use client";

import { useEffect, useState } from "react";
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
  const selectId = `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-select`;

  return (
    <div className="relative">
      <label htmlFor={selectId} className="block text-sm font-medium text-ink-2 mb-2">
        {label}
      </label>
      <button
        id={selectId}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="w-full flex items-center justify-between rounded-card border border-muted/60 bg-paper px-4 py-3.5 text-sm text-left transition-colors hover:border-muted focus:border-transparent focus:outline-none focus:ring-1 focus:ring-lime"
      >
        <span className={value ? "text-ink" : "text-muted"}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-labelledby={selectId}
          className="absolute z-50 mt-2 w-full max-h-60 overflow-y-auto rounded-card border border-rule bg-paper-2/95 no-scrollbar"
        >
          {options.map((opt) => (
            <button
              type="button"
              key={opt}
              role="option"
              aria-selected={value === opt}
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-ink/5 ${
                value === opt
                  ? "text-lime bg-lime/10"
                  : "text-ink-2"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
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

  // Prefill from the homepage search (/tool?q=...)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q")?.trim();
    if (q) {
      setFormData((prev) =>
        prev.businessDescription ? prev : { ...prev, businessDescription: q.slice(0, 300) }
      );
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.businessDescription.trim()) return;
    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Description */}
      <div>
        <label htmlFor="business-description" className="block text-sm font-medium text-ink-2 mb-2">
          Describe your business
        </label>
        <textarea
          id="business-description"
          value={formData.businessDescription}
          onChange={(e) =>
            setFormData({ ...formData, businessDescription: e.target.value })
          }
          placeholder="e.g. An AI-powered platform that helps small businesses generate unique brand names and check domain availability instantly..."
          required
          rows={5}
          className="w-full rounded-card border border-muted/60 bg-paper px-4 py-3.5 text-sm text-ink placeholder:text-muted focus:border-transparent focus:outline-none focus:ring-1 focus:ring-lime transition-colors resize-none leading-relaxed"
        />
        <p className="text-xs text-muted mt-1.5">
          Be as detailed as possible. The AI uses this to generate better names.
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
        className="bg-lime text-lime-ink px-6 py-3 rounded-card font-bold text-base sm:text-lg w-full whitespace-nowrap flex justify-center items-center gap-2 hover:bg-lime transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
    </form>
  );
}
