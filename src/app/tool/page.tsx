import ToolClient from "@/components/tool/ToolClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "AI Business Name Generator and Domain Checker | CheckMyDomain",
  description:
    "Describe your business, generate brandable company names with AI, and check matching domain availability in one simple workflow.",
  path: "/tool",
});

export const dynamic = "force-static";

export default function ToolPage() {
  return <ToolClient />;
}
