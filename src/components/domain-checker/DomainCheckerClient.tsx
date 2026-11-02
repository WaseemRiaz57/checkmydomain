"use client";

import { FormEvent, KeyboardEvent, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
// Yahan Check icon import kiya gaya hai
import { Loader2, Plus, Search, X, Check } from "lucide-react";
import type { DomainResult } from "@/components/tool/DomainResults";

const DomainResults = dynamic(() => import("@/components/tool/DomainResults"), {
  loading: () => (
    <div className="rounded-lg panel p-6 text-center text-sm text-ink-2">
      Loading domain results...
    </div>
  ),
});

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

function normalizeDomainName(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeExtension(value: string) {
  const cleaned = value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[^a-z0-9.-]/g, "")
    .replace(/^\.+/, "")
    .replace(/\.+/g, ".");

  if (!cleaned) return "";

  const withoutDot = cleaned.replace(/\./g, "");
  if (!withoutDot) return "";

  return `.${withoutDot}`;
}

export default function DomainCheckerClient() {
  const [nameInput, setNameInput] = useState("");
  const [customExtensionInput, setCustomExtensionInput] = useState("");
  const [namesList, setNamesList] = useState<string[]>([]);
  const [submittedNames, setSubmittedNames] = useState<string[]>([]);
  const [availableExtensions, setAvailableExtensions] = useState<string[]>(
    DEFAULT_EXTENSIONS
  );
  const [selectedExtensions, setSelectedExtensions] = useState<string[]>([
    ".com",
    ".net",
    ".org",
    ".io",
    ".co",
    ".ai",
  ]);
  const [results, setResults] = useState<DomainResult[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Prefill from the homepage (/domain-checker?name=yourbrand.com)
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("name");
    const prefilled = normalizeDomainName((raw ?? "").split(".")[0]);
    if (prefilled) setNamesList((prev) => (prev.length ? prev : [prefilled]));
  }, []);

  const checksPreview = useMemo(
    () => namesList.length * selectedExtensions.length,
    [namesList.length, selectedExtensions.length]
  );
  const checksCount = submittedNames.length * selectedExtensions.length;
  const allExtensionsSelected =
    availableExtensions.length > 0 &&
    selectedExtensions.length === availableExtensions.length;

  function addName() {
    const normalized = normalizeDomainName(nameInput);

    if (!normalized) {
      setError("Please enter a valid brand name.");
      return;
    }

    if (namesList.includes(normalized)) {
      setError("This name is already added.");
      setNameInput("");
      return;
    }

    setNamesList((prev) => [...prev, normalized]);
    setNameInput("");
    setError(null);
  }

  function removeName(name: string) {
    setNamesList((prev) => prev.filter((item) => item !== name));
  }

  function handleNameInputEnter(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      addName();
    }
  }

  function addCustomExtension() {
    const normalized = normalizeExtension(customExtensionInput);

    if (!normalized) {
      setError("Please enter a valid extension, like .xyz");
      return;
    }

    if (availableExtensions.includes(normalized)) {
      if (!selectedExtensions.includes(normalized)) {
        setSelectedExtensions((prev) => [...prev, normalized]);
      }
      setCustomExtensionInput("");
      setError("This extension already exists and is now selected.");
      return;
    }

    setAvailableExtensions((prev) => [...prev, normalized]);
    setSelectedExtensions((prev) => [...prev, normalized]);
    setCustomExtensionInput("");
    setError(null);
  }

  function toggleExtension(ext: string) {
    setSelectedExtensions((prev) =>
      prev.includes(ext) ? prev.filter((item) => item !== ext) : [...prev, ext]
    );
  }

  function selectAllExtensions() {
    setSelectedExtensions(availableExtensions);
  }

  function deselectAllExtensions() {
    setSelectedExtensions([]);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const namesToCheck = namesList;

    if (namesToCheck.length === 0) {
      setResults([]);
      setSubmittedNames([]);
      setError("Please add at least one brand name.");
      return;
    }

    if (selectedExtensions.length === 0) {
      setResults([]);
      setSubmittedNames([]);
      setError("Please select at least one extension.");
      return;
    }

    setIsChecking(true);
    setSubmittedNames(namesToCheck);

    try {
      const response = await fetch("/api/check-domains", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          names: namesToCheck,
          extensions: selectedExtensions,
        }),
      });

      const json = await response.json();

      if (!response.ok) {
        setResults([]);
        setError(json.error || "Failed to check domain availability.");
        return;
      }

      setResults((json.results || []) as DomainResult[]);
    } catch {
      setResults([]);
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsChecking(false);
    }
  }

  function handleReset() {
    setNameInput("");
    setCustomExtensionInput("");
    setNamesList([]);
    setSubmittedNames([]);
    setResults([]);
    setError(null);
  }

  return (
    <>
    <section aria-labelledby="bulk-domain-checker-heading" className="px-4 pt-16 sm:px-6 md:pt-24">
      <div className="mx-auto max-w-6xl">
          <header>
            <h1
              id="bulk-domain-checker-heading"
              className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-6xl"
            >
              Bulk Domain Availability Checker
            </h1>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-2">
              Paste or add multiple names, select the domain extensions you
              want, and check every combination at once. No signup required.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
              {["Add multiple names", "Select extensions", "Check all combinations", "No signup required"].map((item) => (
                <li key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </header>
      </div>
    </section>

    <section className="px-4 pb-24 pt-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
          <article className="panel mb-10 p-4 sm:p-5">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="domain-name-input"
                  className="block text-sm font-medium text-ink-2 mb-2"
                >
                  Add Brand Names
                </label>
                <div className="flex flex-col sm:flex-row items-stretch gap-2">
                  <div className="relative flex-1 min-w-0">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted" />
                    <input
                      id="domain-name-input"
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      onKeyDown={handleNameInputEnter}
                      placeholder="Enter a brand name..."
                      className="w-full h-12 rounded-lg bg-paper border border-muted/60 pl-12 pr-4 text-ink placeholder:text-muted text-base focus:outline-none focus:border-lime/60 focus:ring-2 focus:ring-lime/20"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={addName}
                    className="h-12 px-4 rounded-lg bg-lime text-paper font-semibold hover:bg-lime transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Plus className="h-4 w-4" />
                    Add
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {namesList.length === 0 ? (
                    <p className="text-xs text-muted">No names added yet.</p>
                  ) : (
                    namesList.map((name) => (
                      <span
                        key={name}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ink/10 border border-rule text-sm text-ink"
                      >
                        <span className="max-w-[180px] truncate">{name}</span>
                        <button
                          type="button"
                          onClick={() => removeName(name)}
                          aria-label={`Remove ${name}`}
                          className="text-muted hover:text-ink transition-colors"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <p className="text-sm font-medium text-ink-2">Select Extensions</p>
                  
                  {/* Yahan Checkbox ki UI update ki gayi hai */}
                  <label htmlFor="select-all-extensions" className="inline-flex items-center gap-2 text-sm text-ink-2 cursor-pointer select-none group relative">
                    <input
                      id="select-all-extensions"
                      type="checkbox"
                      checked={allExtensionsSelected}
                      onChange={(e) => {
                        if (e.target.checked) {
                          selectAllExtensions();
                        } else {
                          deselectAllExtensions();
                        }
                      }}
                      className="peer appearance-none shrink-0 w-5 h-5 rounded-[4px] border border-muted/60 bg-ink/5 checked:bg-lime checked:border-lime cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-lime focus:ring-offset-0"
                    />
                    <Check className="absolute left-[2px] top-[2px] w-4 h-4 text-paper-2 pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" strokeWidth={4} />
                    <span className="group-hover:text-ink transition-colors">Select All</span>
                  </label>
                </div>

                <div className="flex flex-wrap gap-2">
                  {availableExtensions.map((ext) => {
                    const selected = selectedExtensions.includes(ext);
                    return (
                      <button
                        key={ext}
                        type="button"
                        onClick={() => toggleExtension(ext)}
                        className={`px-3.5 py-1.5 rounded-full text-sm font-semibold border transition-colors ${
                          selected
                            ? "bg-lime text-paper border-lime"
                            : "bg-paper-2 text-ink border-rule hover:bg-paper-2"
                        }`}
                        aria-pressed={selected}
                      >
                        {ext}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 flex flex-col sm:flex-row items-stretch gap-2">
                  <input
                    type="text"
                    value={customExtensionInput}
                    onChange={(e) => setCustomExtensionInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addCustomExtension();
                      }
                    }}
                    aria-label="Add a custom domain extension"
                    placeholder="e.g. .xyz"
                    className="h-10 sm:max-w-[220px] w-full rounded-lg bg-paper border border-muted/60 px-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-lime/60 focus:ring-2 focus:ring-lime/20"
                  />
                  <button
                    type="button"
                    onClick={addCustomExtension}
                    className="h-10 px-3.5 rounded-lg border border-lime/40 bg-lime/10 text-lime hover:bg-lime/20 transition-colors text-sm font-medium"
                  >
                    Add Custom Extension
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <p className="text-xs text-muted">
                  Estimated checks: {namesList.length} name{namesList.length !== 1 ? "s" : ""} × {selectedExtensions.length} ext{selectedExtensions.length !== 1 ? "s" : ""} = {checksPreview}
                </p>
                <button
                  type="submit"
                  disabled={isChecking}
                  className="h-12 sm:h-14 px-6 rounded-lg bg-lime text-paper font-bold text-sm sm:text-base hover:bg-lime transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isChecking ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Checking...
                    </>
                  ) : (
                    "Check Availability"
                  )}
                </button>
              </div>
            </form>
          </article>

        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-lg border border-error/20 bg-error/10 px-4 sm:px-5 py-3 text-sm text-error break-words">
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

        {results.length > 0 && (
          <section aria-labelledby="bulk-results-heading" className="space-y-4">
            <header className="px-1">
              <h2 id="bulk-results-heading" className="text-xl font-semibold text-ink mb-1">
                Bulk Availability Results
              </h2>
              <p className="text-sm text-muted">
                Checked {submittedNames.length} brand name{submittedNames.length !== 1 ? "s" : ""} across {selectedExtensions.length} extension{selectedExtensions.length !== 1 ? "s" : ""} ({checksCount} total checks).
              </p>
            </header>

            <article className="min-w-0">
              <DomainResults results={results} onRegenerate={handleReset} />
            </article>

            <div className="px-1 text-xs text-muted break-words">
              Names checked: {submittedNames.join(", ")}
            </div>
          </section>
        )}
      </div>
    </section>
    </>
  );
}
