import { NextRequest, NextResponse } from "next/server";

const EXTENSIONS = [".com", ".io", ".co", ".pk"];

interface DomainResult {
  domain: string;
  extension: string;
  status: "available" | "taken" | "premium";
}

/**
 * Map Domainr status strings to our simplified status.
 * Domainr returns zone/status combos like:
 *   "undelegated inactive" → available
 *   "active"              → taken
 *   "marketed premium"    → premium
 *   "inactive"            → available
 *   "undelegated"         → available
 */
function mapStatus(
  domainrStatus: string
): "available" | "taken" | "premium" {
  const s = (domainrStatus || "").toLowerCase();

  if (s.includes("premium") || s.includes("marketed")) {
    return "premium";
  }
  if (
    s.includes("undelegated") ||
    s.includes("inactive") ||
    s.includes("unknown")
  ) {
    return "available";
  }
  // "active", "reserved", "parked", etc.
  return "taken";
}

export async function POST(req: NextRequest) {
  try {
    const { names } = (await req.json()) as { names: string[] };

    if (!names || !Array.isArray(names) || names.length === 0) {
      return NextResponse.json(
        { error: "An array of names is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.DOMAIN_API_KEY;
    const apiUrl = process.env.DOMAIN_API_URL;

    if (!apiKey || !apiUrl) {
      console.error(
        "Missing DOMAIN_API_KEY or DOMAIN_API_URL environment variables"
      );
      return NextResponse.json(
        { error: "Domain checking service is not configured" },
        { status: 500 }
      );
    }

    // Build all domain + extension combinations
    const combos: { name: string; extension: string; full: string }[] = [];
    for (const rawName of names) {
      // Sanitize: lowercase, remove spaces & special chars
      const clean = rawName.toLowerCase().replace(/[^a-z0-9]/g, "");
      for (const ext of EXTENSIONS) {
        combos.push({
          name: clean,
          extension: ext,
          full: `${clean}${ext}`,
        });
      }
    }

    // Check all domains in parallel via Domainr
    const results: DomainResult[] = await Promise.all(
      combos.map(async (combo) => {
        try {
          const url = `${apiUrl}?domain=${encodeURIComponent(combo.full)}`;
          const res = await fetch(url, {
            method: "GET",
            headers: {
              "x-rapidapi-host": "domainr.p.rapidapi.com",
              "x-rapidapi-key": apiKey,
            },
          });

          if (!res.ok) {
            console.error(
              `Domainr error for ${combo.full}:`,
              res.status,
              await res.text()
            );
            // Default to "taken" when we can't verify
            return {
              domain: combo.name,
              extension: combo.extension,
              status: "taken" as const,
            };
          }

          const data = await res.json();

          // Domainr returns: { status: [ { domain, zone, status } ] }
          const entry = data?.status?.[0];
          const rawStatus: string = entry?.status ?? "active";

          return {
            domain: combo.name,
            extension: combo.extension,
            status: mapStatus(rawStatus),
          };
        } catch (err) {
          console.error(`Domain check failed for ${combo.full}:`, err);
          return {
            domain: combo.name,
            extension: combo.extension,
            status: "taken" as const,
          };
        }
      })
    );

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Check domains error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
