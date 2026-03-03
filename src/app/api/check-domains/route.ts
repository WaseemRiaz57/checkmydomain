import { NextRequest, NextResponse } from "next/server";
import dns from "dns/promises";

const DEFAULT_EXTENSIONS = [".com"];

interface DomainResult {
  domain: string;
  extension: string;
  status: "available" | "taken" | "error";
}

/* ──────────────────────────────────────────────
   Strategy 1: RDAP (free, no API key)
   - Works reliably for: .com, .net, .org, .ai, .co, .dev, .app, etc.
   - 200 = domain exists (taken)
   - 404 = domain not found (available)
   - Anything else = unsupported TLD, fall back to DNS
   ────────────────────────────────────────────── */
async function checkViaRdap(
  fullDomain: string
): Promise<"available" | "taken" | "unsupported"> {
  try {
    const res = await fetch(`https://rdap.org/domain/${fullDomain}`, {
      method: "GET",
      headers: { Accept: "application/rdap+json" },
      redirect: "follow",
    });

    if (res.status === 200) return "taken";
    if (res.status === 404) return "available";

    // Any other status (3xx loop, 5xx, etc.) → TLD likely not in RDAP bootstrap
    return "unsupported";
  } catch {
    return "unsupported";
  }
}

/* ──────────────────────────────────────────────
   Strategy 2: DNS fallback (free, works for ALL TLDs)
   - If the domain resolves to any A/AAAA record → taken
   - ENOTFOUND / ENODATA → available
   ────────────────────────────────────────────── */
async function checkViaDns(
  fullDomain: string
): Promise<"available" | "taken"> {
  try {
    await dns.resolve(fullDomain);
    return "taken";
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "ENOTFOUND" || code === "ENODATA") return "available";
    // Other DNS errors (timeout, etc.) — assume taken to be safe
    return "taken";
  }
}

/* ──────────────────────────────────────────────
   Combined check: RDAP first, DNS fallback
   ────────────────────────────────────────────── */
async function checkDomain(fullDomain: string): Promise<"available" | "taken"> {
  const rdapResult = await checkViaRdap(fullDomain);
  if (rdapResult !== "unsupported") return rdapResult;

  console.log(`[RDAP] unsupported for ${fullDomain}, falling back to DNS`);
  return checkViaDns(fullDomain);
}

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
      const clean = rawName.toLowerCase().replace(/[^a-z0-9]/g, "");
      for (const ext of extensions) {
        combos.push({ name: clean, extension: ext, full: `${clean}${ext}` });
      }
    }
    console.log("[2] Combos to check:", combos.map((c) => c.full));

    /* ── 3. Check each combo (RDAP → DNS fallback) ── */
    const results: DomainResult[] = await Promise.all(
      combos.map(async (combo) => {
        try {
          console.log(`[3] Checking: ${combo.full}`);
          const status = await checkDomain(combo.full);
          console.log(`[3] ${combo.full} → ${status}`);

          return {
            domain: combo.name,
            extension: combo.extension,
            status,
          };
        } catch (err) {
          console.error(`[3] ❌ Failed for ${combo.full}:`, err);
          return {
            domain: combo.name,
            extension: combo.extension,
            status: "error" as const,
          };
        }
      })
    );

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
