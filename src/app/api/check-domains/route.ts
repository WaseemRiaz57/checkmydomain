import { NextRequest, NextResponse } from "next/server";
import dns from "dns/promises";

const DEFAULT_EXTENSIONS = [
  ".com", ".net", ".org", ".io", ".co", ".ai", ".biz", ".info", ".me", ".us", ".uk", ".de", ".fr", ".it", ".br", ".in", ".pk",
];

// At most 5 domain checks run at once, so a full batch no longer fires
// all lookups (e.g. 12 names x 17 extensions = 204) in parallel and
// gets refused as a burst by RDAP.
const CHECK_CONCURRENCY = 5;
const RDAP_MAX_RETRIES = 2;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

interface DomainResult {
  domain: string;
  extension: string;
  status: "available" | "taken" | "error";
}

async function queryRdap(fullDomain: string): Promise<"available" | "taken"> {
  let lastStatus: number | null = null;
  for (let attempt = 0; attempt <= RDAP_MAX_RETRIES; attempt++) {
    const response = await fetch(`https://rdap.org/domain/${fullDomain}`, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/rdap+json",
      },
      signal: AbortSignal.timeout(5000),
    });

    if (response.status === 200) return "taken";
    if (response.status === 404) return "available";

    lastStatus = response.status;
    // 403/429 are typically burst/rate-limit refusals: back off briefly and retry.
    if ((response.status === 403 || response.status === 429) && attempt < RDAP_MAX_RETRIES) {
      await sleep(500 * (attempt + 1));
      continue;
    }

    throw new Error(`RDAP unexpected status ${response.status} for ${fullDomain}`);
  }
  throw new Error(`RDAP unexpected status ${lastStatus} for ${fullDomain}`);
}

async function checkDomain(fullDomain: string): Promise<"available" | "taken"> {
  try {
    // 1) NS lookup first: parked/active domains usually have name servers.
    await dns.resolveNs(fullDomain);
    return "taken";
  } catch {
    try {
      // 2) Fallback to A lookup.
      await dns.resolve4(fullDomain);
      return "taken";
    } catch {
      // 3) RDAP fallback when DNS has no signal, with retry on 403/429.
      return queryRdap(fullDomain);
    }
  }
}

export async function POST(req: NextRequest) {
  console.log("\n========== /api/check-domains HIT ==========");

  try {
    const body = await req.json();
    const names: string[] = body.names;
    const extensions: string[] =
      Array.isArray(body.extensions) && body.extensions.length > 0
        ? body.extensions
        : DEFAULT_EXTENSIONS;

    if (!names || !Array.isArray(names) || names.length === 0) {
      return NextResponse.json(
        { error: "An array of names is required" },
        { status: 400 }
      );
    }

    const combos: { name: string; extension: string; full: string }[] = [];
    for (const rawName of names) {
      const clean = rawName.toLowerCase().replace(/[^a-z0-9-]/g, "");
      for (const ext of extensions) {
        combos.push({ name: clean, extension: ext, full: `${clean}${ext}` });
      }
    }

    // Run checks in small batches instead of firing all of them at once.
    const results: DomainResult[] = [];
    for (let i = 0; i < combos.length; i += CHECK_CONCURRENCY) {
      const batch = combos.slice(i, i + CHECK_CONCURRENCY);
      const settled = await Promise.allSettled(
        batch.map((combo) => checkDomain(combo.full))
      );
      settled.forEach((outcome, idx) => {
        const combo = batch[idx];
        if (outcome.status === "fulfilled") {
          results.push({
            domain: combo.name,
            extension: combo.extension,
            status: outcome.value,
          });
        } else {
          console.error(`[FAILED] ${combo.full}:`, outcome.reason);
          results.push({
            domain: combo.name,
            extension: combo.extension,
            status: "error",
          });
        }
      });
    }

    return NextResponse.json({ results });
  } catch (error) {
    console.error("[CATCH] Unhandled error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
