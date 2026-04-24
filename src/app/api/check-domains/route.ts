import { NextRequest, NextResponse } from "next/server";
import { whoisDomain } from "whoiser";
import dns from "dns/promises";

const DEFAULT_EXTENSIONS = [
  ".com", ".net", ".org", ".io", ".co", ".ai", ".biz", ".info", ".me", ".us", ".uk", ".de", ".fr", ".it", ".br", ".in", ".pk",
];

const MAX_CHECK_CONCURRENCY = 8;

interface DomainResult {
  domain: string;
  extension: string;
  status: "available" | "taken" | "error";
}

type DomainStatus = "available" | "taken" | "error";

const WHOIS_AVAILABLE_PATTERNS = [
  "no match for",
  "no entries found",
  "domain not found",
  "status: free",
  "no data found",
  "is free",
  "object does not exist",
  "no object found",
  "is available",
];

const WHOIS_TAKEN_PATTERNS = [
  "domain name:",
  "registrar:",
  "creation date",
  "created on",
  "registry expiry",
  "name server",
  "domain status",
  "registered",
  "updated date",
];

function toSearchText(value: unknown): string {
  if (!value) return "";
  if (typeof value === "string") return value.toLowerCase();
  return JSON.stringify(value).toLowerCase();
}

function interpretWhoisResult(
  data: Awaited<ReturnType<typeof whoisDomain>>
): DomainStatus {
  // Empty or unparseable WHOIS response should not be treated as available.
  if (!data || Object.keys(data).length === 0) return "error";

  const raw = toSearchText(data);

  const servers = Object.keys(data);
  for (const server of servers) {
    const record = (data as Record<string, unknown>)[server] as Record<string, unknown>;
    if (!record || typeof record !== "object") continue;

    const domainName =
      record["Domain Name"] ??
      record["domain_name"] ??
      record["domain name"] ??
      record["domain"];

    const nameServers =
      record["Name Server"] ??
      record["name server"] ??
      record["nserver"];

    const status =
      record["Domain Status"] ??
      record["status"] ??
      record["Status"];

    // GDPR can hide registrant identity, but these registry-level signals still indicate registration.
    if (domainName || nameServers || status) {
      return "taken";
    }
  }

  const hasTakenSignal = WHOIS_TAKEN_PATTERNS.some((token) => raw.includes(token));
  if (hasTakenSignal) return "taken";

  const hasAvailableSignal = WHOIS_AVAILABLE_PATTERNS.some((token) => raw.includes(token));
  if (hasAvailableSignal) return "available";

  // Ambiguous WHOIS output should be retried, not shown as available.
  return "error";
}

async function checkDomain(fullDomain: string): Promise<DomainStatus> {
  try {
    await dns.resolve4(fullDomain);
    return "taken";
  } catch {
    try {
      await dns.resolveNs(fullDomain);
      return "taken";
    } catch {
      try {
        const data = await whoisDomain(fullDomain, { timeout: 8000 });
        return interpretWhoisResult(data);
      } catch (err: unknown) {
        const msg = String(err).toLowerCase();

        if (
          msg.includes("timed out") ||
          msg.includes("timeout") ||
          msg.includes("too many requests") ||
          msg.includes("rate limit") ||
          msg.includes("quota") ||
          msg.includes("try again later")
        ) {
          return "error";
        }

        if (
          msg.includes("no match") ||
          msg.includes("no entries") ||
          msg.includes("domain not found") ||
          msg.includes("object does not exist") ||
          msg.includes("status: free")
        ) {
          return "available";
        }

        return "error";
      }
    }
  }
}

async function runChecksWithLimit(
  combos: { name: string; extension: string; full: string }[],
  limit: number
): Promise<PromiseSettledResult<DomainStatus>[]> {
  const settled: PromiseSettledResult<DomainStatus>[] = new Array(combos.length);
  let cursor = 0;

  const worker = async () => {
    while (true) {
      const index = cursor++;
      if (index >= combos.length) return;

      try {
        const status = await checkDomain(combos[index].full);
        settled[index] = { status: "fulfilled", value: status };
      } catch (reason) {
        settled[index] = { status: "rejected", reason };
      }
    }
  };

  const workers = Array.from(
    { length: Math.min(limit, combos.length) },
    () => worker()
  );

  await Promise.all(workers);
  return settled;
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

    const settled = await runChecksWithLimit(combos, MAX_CHECK_CONCURRENCY);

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
