import { NextRequest, NextResponse } from "next/server";
import { whoisDomain } from "whoiser";
import dns from "dns/promises";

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

interface DomainResult {
  domain: string;
  extension: string;
  status: "available" | "taken" | "error";
}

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

function interpretWhoisResult(
  data: Awaited<ReturnType<typeof whoisDomain>>
): "available" | "taken" {
  if (!data || Object.keys(data).length === 0) return "available";

  const servers = Object.keys(data);
  for (const server of servers) {
    const record = data[server] as Record<string, unknown>;
    if (!record || typeof record !== "object") continue;

    const domainName = record["Domain Name"] ?? record["domain_name"] ?? record["domain name"];
    const creationDate = record["Creation Date"] ?? record["created"] ?? record["Created Date"];

    if (domainName && creationDate) return "taken";

    const statusField = record["Domain Status"] ?? record["status"] ?? record["Status"];
    if (statusField) {
      const statuses = Array.isArray(statusField) ? statusField : [String(statusField)];
      const statusStr = statuses.join(" ").toLowerCase();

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

    const allValues = extractStringValues(record);
    const blob = allValues.join("\n").toLowerCase();

    for (const pattern of AVAILABLE_PATTERNS) {
      if (blob.includes(pattern)) return "available";
    }

    const meaningful = Object.keys(record).filter((k) => k !== "__raw" && k !== "text");
    if (meaningful.length >= 3) return "taken";
  }

  return "taken";
}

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

async function checkDomain(
  fullDomain: string
): Promise<"available" | "taken"> {
  try {
    // 1. Lightning Fast DNS Check: Ab hum Name Servers (NS) check kar rahe hain.
    // Agar domain parked bhi hai, toh uske NS zaroor honge aur wo foran 'taken' ho jayega.
    try {
      await dns.resolveNs(fullDomain);
      return "taken";
    } catch {
      // Agar NS na milein, toh IP (A record) ka fallback check
      await dns.resolve4(fullDomain);
      return "taken";
    }
  } catch {
    // 2. Agar DNS mein bilkul wajood nahi, toh WHOIS check karein
    try {
      const data = await whoisDomain(fullDomain, { timeout: 8000 });
      return interpretWhoisResult(data);
    } catch (err: unknown) {
      const msg = String(err).toLowerCase();
      
      // STRICT CHECK: Sirf tab available bolo jab explicitly "Not Found" ka message ho.
      // Timeout ya Rate Limit ko available nahi bolna.
      if (
        msg.includes("no match") ||
        (msg.includes("not found") && !msg.includes("limit") && !msg.includes("error")) ||
        msg.includes("no entries")
      ) {
        return "available";
      }
      
      // Agar timeout ya rate limit hit ho, toh error throw karo (UI mein error show hoga)
      throw err;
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

    console.log("[1] names:", names);
    console.log("[1] extensions:", extensions);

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
    console.log("[2] Combos to check:", combos.map((c) => c.full));

    const tasks = combos.map((combo) => () => {
      console.log(`[3] Checking: ${combo.full}`);
      return checkDomain(combo.full);
    });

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