import type { Metadata } from "next";
import DomainCheckerClient from "@/components/domain-checker/DomainCheckerClient";

export const metadata: Metadata = {
  title: "Bulk Domain Availability Checker | CheckMyDomain",
  description:
    "Instantly check multiple domain names at once. Bulk search custom domain extensions (.com, .net, .io, .ai, .pk, etc.) for free. Fast, accurate, and AI-ready.",
};

export const dynamic = "force-static";

export default function DomainCheckerPage() {
  return <DomainCheckerClient />;
}
