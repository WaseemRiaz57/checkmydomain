import { NextRequest, NextResponse } from "next/server";
import { whoisDomain } from "whoiser";
import dns from "dns/promises"; // <-- 1. NAYA ADD KIYA HAI (Fast DNS Module)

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

/** Stagger delay to avoid WHOIS rate-limiting */
const STAGGER_MS = 300;

interface DomainResult {
  domain: string;
  extension: string;
  status: "available" | "taken" | "error";
}

/**
 * Patterns in WHOIS responses that indicate a domain is NOT registered.
 * Matched case-insensitively against every string value in the whoiser result.
 */
const AVAILABLE_PATTERNS = [
  "no match",
  "not found",
  "no data found",
  "no entries found",
  "domain not found",
  "nothing found",
  "available",
  "free",
  "status: free",
  "no object found",
  "domain is available",
  "the queried object does not exist",
  "object does not exist",
  "no information available",
];

/* ──────────────────────────────────────────────
   Determine availability from the raw whoiser object.
   whoiser returns { "whois.server.tld": { ... }, ... }
   We inspect ALL server results for decisive signals.
   ────────────────────────────────────────────── */
function interpretWhoisResult(
  data: Awaited<ReturnType<typeof whoisDomain>>
): "available" | "taken" {
  // If the result is completely empty → treat as available
  if (!data || Object.keys(data).length === 0) return "available";

  // Flatten: get the first server's result object (most authoritative)
  const servers = Object.keys(data);
  for (const server of servers) {
    const record = data[server] as Record<string, unknown>;
    if (!record || typeof record !== "object") continue;

    // 1. Quick check: if there's a "Domain Name" or "Creation Date" → taken
    const domainName = record["Domain Name"] ?? record["domain_name"] ?? record["domain name"];
    const creationDate = record["Creation Date"] ?? record["created"] ?? record["Created Date"];

    if (domainName && creationDate) return "taken";

    // 2. Check domain status fields for "registered" / "active" indicators
    const statusField = record["Domain Status"] ?? record["status"] ?? record["Status"];
    if (statusField) {
      const statuses = Array.isArray(statusField) ? statusField : [String(statusField)];
      const statusStr = statuses.join(" ").toLowerCase();

      // Active registration statuses
      if (
        statusStr.includes("clienttransferprohibited") ||
        statusStr.includes("servertransferprohibited") ||
        statusStr.includes("clientdeleteprohibited") ||
        statusStr.includes("serverdeleteprohibited") ||
        statusStr.includes("ok") ||
        statusStr.includes("active") ||
        statusStr.includes("registered")
      ) {
        return "taken";
      }
    }

    // 3. Walk every string value looking for "not found" / "available" patterns
    const allValues = extractStringValues(record);
    const blob = allValues.join("\n").toLowerCase();

    for (const pattern of AVAILABLE_PATTERNS) {
      if (blob.includes(pattern)) return "available";
    }

    // 4. If the record has meaningful keys beyond just "__raw", assume taken
    const meaningful = Object.keys(record).filter((k) => k !== "__raw" && k !== "text");
    if (meaningful.length >= 3) return "taken";
  }

  // Conservative default: if we can't tell, say taken (avoids false "available")
  return "taken";
}

/** Recursively extract all string values from a nested object */
function extractStringValues(obj: unknown): string[] {
  const strings: string[] = [];
  if (typeof obj === "string") {
    strings.push(obj);
  } else if (Array.isArray(obj)) {
    for (const item of obj) strings.push(...extractStringValues(item));
  } else if (obj && typeof obj === "object") {
    for (const val of Object.values(obj)) strings.push(...extractStringValues(val));
  }
  return strings;
}

/* ──────────────────────────────────────────────
   Check a single domain via whoiser (UPDATE: Added fast DNS Check)
   ────────────────────────────────────────────── */
async function checkDomain(
  fullDomain: string
): Promise<"available" | "taken"> {
  try {
    // <-- 2. NAYA ADD KIYA HAI: Lightning Fast DNS Check (0.05s)
    await dns.lookup(fullDomain);
    return "taken"; // Agar DNS exist karta hai toh domain taken hai
  } catch (dnsError) {
    // Fallback to WHOIS agar DNS nahi mila
    try {
      const data = await whoisDomain(fullDomain, { timeout: 8000 });
      return interpretWhoisResult(data);
    } catch (err: unknown) {
      const msg = String(err).toLowerCase();
      // Certain WHOIS errors mean the domain doesn't exist
      if (
        msg.includes("no match") ||
        msg.includes("not found") ||
        msg.includes("no entries") ||
        msg.includes("timeout") // <-- NAYA ADD KIYA HAI: Handle timeouts gracefully
      ) {
        return "available";
      }
      // Re-throw so the caller can mark it as "error"
      throw err;
    }
  }
}

/* ──────────────────────────────────────────────
   Helper: staggered Promise.allSettled
   Launches lookups with a small delay between each
   to stay under WHOIS rate limits while keeping
   total wall-time reasonable.
   ────────────────────────────────────────────── */
function staggeredLookups<T>(
  tasks: (() => Promise<T>)[],
  delayMs: number
): Promise<PromiseSettledResult<T>[]> {
  const promises = tasks.map(
    (task, i) =>
      new Promise<T>((resolve, reject) =>
        setTimeout(() => task().then(resolve, reject), i * delayMs)
      )
  );
  return Promise.allSettled(promises);
}

/* ──────────────────────────────────────────────
   POST handler
   ────────────────────────────────────────────── */
export async function POST(req: NextRequest) {
  console.log("\n========== /api/check-domains HIT ==========");

  try {
    /* ── 1. Parse request body ── */
    const body = await req.json();
    const names: string[] = body.names;
    const extensions: string[] =
      Array.isArray(body.extensions) && body.extensions.length > 0
        ? body.extensions
        : DEFAULT_EXTENSIONS;

    console.log("[1] names:", names);
    console.log("[1] extensions:", extensions);

    if (!names || !Array.isArray(names) || names.length === 0) {
      return NextResponse.json(
        { error: "An array of names is required" },
        { status: 400 }
      );
    }

    /* ── 2. Build combos ── */
    const combos: { name: string; extension: string; full: string }[] = [];
    for (const rawName of names) {
      const clean = rawName.toLowerCase().replace(/[^a-z0-9-]/g, "");
      for (const ext of extensions) {
        combos.push({ name: clean, extension: ext, full: `${clean}${ext}` });
      }
    }
    console.log("[2] Combos to check:", combos.map((c) => c.full));

    /* ── 3. Check each combo via whoiser (Parallel approach) ── */
    const tasks = combos.map((combo) => () => {
      console.log(`[3] Checking: ${combo.full}`);
      return checkDomain(combo.full);
    });

    // <-- 3. NAYA ADD KIYA HAI: Sab ko ek sath check karein bina kisi delay ke (Parallel)
    const settled = await Promise.allSettled(tasks.map((task) => task()));

    const results: DomainResult[] = settled.map((outcome, idx) => {
      const combo = combos[idx];
      if (outcome.status === "fulfilled") {
        console.log(`[3] ${combo.full} → ${outcome.value}`);
        return {
          domain: combo.name,
          extension: combo.extension,
          status: outcome.value,
        };
      } else {
        console.error(`[3] ❌ Failed for ${combo.full}:`, outcome.reason);
        return {
          domain: combo.name,
          extension: combo.extension,
          status: "error" as const,
        };
      }
    });

    /* ── 4. Summary ── */
    const summary = {
      total: results.length,
      available: results.filter((r) => r.status === "available").length,
      taken: results.filter((r) => r.status === "taken").length,
      error: results.filter((r) => r.status === "error").length,
    };
    console.log("[4] ✅ Results summary:", summary);
    console.log("========== /api/check-domains DONE ==========\n");

    return NextResponse.json({ results });
  } catch (error) {
    console.error("[CATCH] ❌ Unhandled error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}