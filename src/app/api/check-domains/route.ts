import { NextRequest, NextResponse } from "next/server";
import { whoisDomain } from "whoiser";
import dns from "dns/promises";

const DEFAULT_EXTENSIONS = [
  ".com", ".net", ".org", ".io", ".co", ".ai", ".biz", ".info", ".me", ".us", ".uk", ".de", ".fr", ".it", ".br", ".in", ".pk",
];

interface DomainResult {
  domain: string;
  extension: string;
  status: "available" | "taken" | "error";
}

function interpretWhoisResult(data: any): "available" | "taken" {
  if (!data || Object.keys(data).length === 0) return "available";

  for (const server in data) {
    const record = data[server];
    if (!record || typeof record !== "object") continue;

    // 1. Sirf in main cheezon ko check karein
    const domainName = record["Domain Name"] ?? record["domain_name"] ?? record["domain name"] ?? record["domain"];
    const nameServers = record["Name Server"] ?? record["name server"] ?? record["nserver"];
    const status = record["Domain Status"] ?? record["status"] ?? record["Status"];

    // GDPR FIX: Agar in mein se koi ek bhi cheez exist karti hai, toh domain 100% taken hai.
    // Hum "Creation Date" par depend nahi kar rahe kyunke wo hidden ho sakti hai.
    if (domainName || nameServers || status) {
      return "taken";
    }
  }

  // Agar poora data check kar liya aur upper wali koi cheez nahi mili, tab hi usay available declare karein
  return "available";
}

async function checkDomain(fullDomain: string): Promise<"available" | "taken"> {
  try {
    // 1. IP Record Check
    await dns.resolve4(fullDomain);
    return "taken";
  } catch {
    try {
      // 2. Name Server Check (For Parked Domains)
      await dns.resolveNs(fullDomain);
      return "taken";
    } catch {
      // 3. Fallback to WHOIS
      try {
        const data = await whoisDomain(fullDomain, { timeout: 8000 });
        return interpretWhoisResult(data);
      } catch (err: unknown) {
        const msg = String(err).toLowerCase();
        
        // Agar clearly 'no match' hai tab hi available dein
        if (
          msg.includes("no match") ||
          msg.includes("no entries") ||
          (msg.includes("not found") && !msg.includes("limit") && !msg.includes("error"))
        ) {
          return "available";
        }
        
        // Agar timeout aaye toh error throw karein taake UI mein (❌) show ho, galat available na ho
        throw err;
      }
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
      } else {
        console.error(`[❌] Failed for ${combo.full}:`, outcome.reason);
        return {
          domain: combo.name,
          extension: combo.extension,
          status: "error" as const, // Timeout hone par error status jayega
        };
      }
    });

    return NextResponse.json({ results });
  } catch (error) {
    console.error("[CATCH] ❌ Unhandled error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}