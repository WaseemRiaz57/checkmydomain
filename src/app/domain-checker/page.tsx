import Link from "next/link";
import DomainCheckerClient from "@/components/domain-checker/DomainCheckerClient";
import { createPageMetadata } from "@/lib/seo";

const title = "Free Bulk Domain Availability Checker | CheckMyDomain";
const description =
  "Free bulk domain checker: check multiple domain names at once across .com, .ai, .io and more. See bulk domain availability results in one search — no signup.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/domain-checker",
});

export const dynamic = "force-static";

const faqs = [
  {
    question: "Can I check multiple domain names at once?",
    answer:
      "Yes. A bulk domain check lets you add several names, choose one or more extensions, and the tool checks every name-and-extension combination in the same search.",
  },
  {
    question: "Can I check .com, .ai and .io domains together?",
    answer:
      "Yes. .com, .ai, and .io are built-in choices and can be selected together. You can combine them with other listed or custom extensions.",
  },
  {
    question: "How accurate are the domain availability results?",
    answer:
      "The checker uses DNS lookups followed by an RDAP request when DNS has no registration signal. Results are a useful screening step, but availability can change and should be confirmed with a registrar before purchase.",
  },
  {
    question: "How many domains can I check in one search?",
    answer:
      "The interface does not publish a fixed maximum. Each added name is checked against every selected extension, so a larger combination creates more requests and may take longer or return unknown results.",
  },
  {
    question: "What should I do after finding an available domain?",
    answer:
      "Confirm the current status and price with a registrar, review the name for trademark conflicts, and register it promptly if it still fits your brand and budget.",
  },
  {
    question: "What is a bulk domain availability checker?",
    answer:
        "It checks a list of names against a set of extensions in one search, so a shortlist can be compared across .com, .ai, .io and more instead of checking one name at a time.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

export default function DomainCheckerPage() {
  return (
    <>
      <DomainCheckerClient />

      <section
        className="border-t border-rule px-4 py-20 text-ink sm:px-6 md:py-24"
        aria-labelledby="domain-checker-guide-heading"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-5xl space-y-12 text-ink-2 [&_p]:max-w-prose">
            <div>
              <h2
                id="domain-checker-guide-heading"
                className="mb-5 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl"
              >
                Bulk domain checker: check several domain ideas in one search
              </h2>
              <p className="text-lg leading-8">
                A bulk domain availability checker takes a list of names and a
                set of extensions, then checks every combination. Instead of
                testing northstar.com, northstar.ai, and northstar.io one at a
                time, you can add “northstar” once and select all three
                extensions. Add more name ideas and the same selections apply
                to each one. This makes it easier to compare a shortlist while
                keeping the naming decision separate from AI name generation.
                The results are grouped in one view, where you can filter by
                extension, show available options, and save promising domains
                while you compare them. That shared view is the main advantage
                over opening a separate search for every possibility: it keeps
                the same criteria across the entire shortlist and makes gaps
                easier to notice.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="mb-3 text-xl font-semibold text-ink">
                  Who the bulk checker is for
                </h3>
                <p className="leading-7">
                  Use this page when you already have possible company,
                  product, campaign, or project names. It is useful for
                  founders comparing a shortlist, agencies checking options
                  for a client, and teams deciding whether a name works across
                  several extensions. If you still need ideas, start with the{" "}
                  <Link
                    href="/tool"
                    className="font-semibold text-lime underline decoration-lime/40 underline-offset-4 hover:decoration-lime"
                  >
                    AI business name generator
                  </Link>{" "}
                  to create brandable names and check matching domains.
                </p>
              </div>
              <div>
                <h3 className="mb-3 text-xl font-semibold text-ink">
                  How to check multiple names
                </h3>
                <ol className="list-decimal space-y-2 pl-5 leading-7 marker:font-semibold marker:text-lime">
                  <li>Enter a name and select Add; repeat for each idea.</li>
                  <li>Select the extensions relevant to your audience.</li>
                  <li>Review the estimated number of combinations.</li>
                  <li>Select Check Availability and compare the results.</li>
                </ol>
                <p className="mt-3 leading-7">
                  Inputs are normalized to lowercase domain labels. Spaces and
                  unsupported characters are removed, so review the added name
                  chips before starting the search.
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-xl font-semibold text-ink">
                Choose extensions that fit the brand
              </h3>
              <p className="leading-7">
                The built-in extension list is .com, .net, .org, .io, .co,
                .ai, .biz, .info, .me, .us, .uk, .de, .fr, .it, .br, .in,
                and .pk. Six common options are selected initially, and you
                can select all, clear the selection, or add a custom extension.
                Custom entries let you attempt another suffix, but they do not
                guarantee that its registry provides compatible data. Checking
                several relevant extensions can reveal which name offers the
                clearest overall brand choice. It can also help you spot
                conflicts before committing to a name whose preferred .com is
                already registered. Choose extensions intentionally: a country
                extension may suit a local audience, while .org may communicate
                a different expectation than .com or a technology-oriented
                suffix. The checker compares availability; it does not decide
                which extension is appropriate for your organization.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="panel p-5">
                <h3 className="mb-2 font-semibold text-lime">Available</h3>
                <p className="text-sm leading-6">
                  DNS did not indicate an active domain and the fallback RDAP
                  service returned a not-found response. Confirm with a
                  registrar before buying.
                </p>
              </div>
              <div className="panel p-5">
                <h3 className="mb-2 font-semibold text-ink">Taken / unavailable</h3>
                <p className="text-sm leading-6">
                  The checker found name servers, an address record, or an RDAP
                  domain record that indicates the domain is already in use or
                  registered.
                </p>
              </div>
              <div className="panel p-5">
                <h3 className="mb-2 font-semibold text-warn">Error / unknown</h3>
                <p className="text-sm leading-6">
                  A lookup failed or returned an unexpected response. Treat
                  this as inconclusive and check the domain directly with a
                  registrar.
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-xl font-semibold text-ink">
                Understand the limits before deciding
              </h3>
              <p className="leading-7">
                Results combine DNS checks with an RDAP fallback. A domain can
                be registered without the DNS records this tool tests, RDAP
                services can be unavailable, and status may change between
                your search and checkout. The tool does not quote registration
                or renewal prices, reserve a name, assess trademark risk, or
                guarantee that a registrar will sell it. Large searches create
                one lookup per name-and-extension combination and may take
                longer. Use the results to narrow your shortlist, not as a
                substitute for final registrar and legal checks.
              </p>
            </div>

            <div>
              <h3 className="mb-3 text-xl font-semibold text-ink">
                After you find an available domain
              </h3>
              <p className="leading-7">
                Open a registrar and confirm that the domain remains available,
                including its first-year price, renewal price, and any premium
                fee. Check whether the wording conflicts with existing brands
                or trademarks, and consider how it sounds when spoken aloud.
                If the name still works, register it promptly because this
                checker does not hold domains. You may also secure a small set
                of relevant extensions to protect a clear launch plan, but
                avoid buying unrelated variations that your audience will not
                use.
              </p>
            </div>
          </div>

          <section className="mt-20 max-w-5xl [&_p]:max-w-prose" aria-labelledby="domain-checker-faq-heading">
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(faqJsonLd).replace(/</g, "\u003c"),
              }}
            />
            <h2
              id="domain-checker-faq-heading"
              className="mb-8 text-3xl font-bold text-ink"
            >
              Bulk domain checker questions
            </h2>
            <div className="border-t border-rule">
              {faqs.map(({ question, answer }) => (
                <details
                  key={question}
                  className="group border-b border-rule open:bg-transparent"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-ink">
                    <span>{question}</span>
                    <span className="text-muted group-open:text-lime">+</span>
                  </summary>
                  <p className="pb-5 leading-7 text-ink-2">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
