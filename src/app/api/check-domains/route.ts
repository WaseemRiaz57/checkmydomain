import { NextRequest, NextResponse } from "next/server";
import dns from "dns/promises";

const DEFAULT_EXTENSIONS = [
  ".com", ".net", ".org", ".io", ".co", ".ai", ".biz", ".info", ".me", ".us", ".uk", ".de", ".fr", ".it", ".br", ".in", ".pk",
];

interface DomainResult {
  domain: string;
  extension: string;
  status: "available" | "taken" | "error";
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
      // 3) RDAP fallback when DNS has no signal.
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

      throw new Error(`RDAP unexpected status ${response.status} for ${fullDomain}`);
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

    const tasks = combos.map((combo) => () => checkDomain(combo.full));
    const settled = await Promise.allSettled(tasks.map((task) => task()));

    const results: DomainResult[] = settled.map((outcome, idx) => {
      const combo = combos[idx];
      if (outcome.status === "fulfilled") {
        return {
          domain: combo.name,
          extension: combo.extension,
          status: outcome.value,
        };
      }

      console.error(`[FAILED] ${combo.full}:`, outcome.reason);
      return {
        domain: combo.name,
        extension: combo.extension,
        status: "error",
      };
    });

    return NextResponse.json({ results });
  } catch (error) {
    console.error("[CATCH] Unhandled error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
