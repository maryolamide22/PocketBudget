import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use | PocketBudget",
  description:
    "Review the terms that apply when using PocketBudget for expense tracking, monthly summaries, and wallet records.",
};

const summaryItems = [
  {
    label: "Service",
    value: "Expense tracking, monthly summaries, and wallet record keeping.",
  },
  {
    label: "Use",
    value: "For lawful personal budgeting and responsible account activity.",
  },
  {
    label: "Contact",
    value: "hello@pocketbudget.org",
  },
];

const sections = [
  {
    id: "acceptance",
    title: "Acceptance of these terms",
    body: [
      "By accessing or using PocketBudget, you agree to these Terms of Use and any policies referenced here, including our Privacy Policy and Cookie Policy. If you do not agree, you should not use the service.",
      "PocketBudget may be offered through a website, mobile experience, or related tools. These terms apply to all ways you access the product unless a separate written agreement says otherwise.",
    ],
  },
  {
    id: "accounts",
    title: "Accounts and security",
    body: [
      "You are responsible for providing accurate account information, keeping your login details confidential, and making sure activity under your account is authorized. You should contact PocketBudget promptly if you believe your account has been accessed without permission.",
      "We may suspend or restrict access if we reasonably believe an account is being misused, creates security risk, violates these terms, or could harm PocketBudget or other users.",
    ],
  },
  {
    id: "permitted-use",
    title: "Permitted use",
    body: [
      "You may use PocketBudget for lawful personal budgeting, expense tracking, wallet record keeping, and reviewing your own financial summaries. You agree not to use the service to break the law, harm others, interfere with the product, attempt unauthorized access, or upload malicious content.",
      "You may not copy, resell, reverse engineer, scrape, overload, or commercially exploit PocketBudget except where we have given written permission or the law clearly allows it.",
    ],
  },
  {
    id: "financial-records",
    title: "Expense and wallet records",
    body: [
      "PocketBudget helps you organize information you enter, including expenses, descriptions, dates, wallet funding entries, and monthly totals. You are responsible for checking that your entries are accurate and complete.",
      "PocketBudget is not a bank, wallet provider, accounting firm, investment adviser, tax adviser, or financial adviser. Information in the product is for personal record keeping and should not be treated as professional financial, tax, legal, or accounting advice.",
    ],
  },
  {
    id: "availability",
    title: "Service availability and changes",
    body: [
      "We aim to keep PocketBudget useful and available, but we do not guarantee that the service will always be uninterrupted, error-free, or available on every device or network. Maintenance, updates, service provider issues, or events outside our control may affect availability.",
      "We may improve, change, suspend, or remove features from time to time. When changes materially affect how personal information is handled, we will update the relevant policy page.",
    ],
  },
  {
    id: "content-and-data",
    title: "Your content and data",
    body: [
      "You keep ownership of the expense records, wallet entries, and other content you submit to PocketBudget. You give PocketBudget permission to host, process, display, and use that content as needed to provide, secure, support, and improve the service.",
      "Our handling of personal information is described in the Privacy Policy. Cookie and browser storage practices are described in the Cookie Policy.",
    ],
  },
  {
    id: "third-party-services",
    title: "Third-party services",
    body: [
      "PocketBudget may rely on third-party providers for hosting, authentication, database services, email delivery, analytics, security, payments, or other operational support. Those providers may have their own terms and privacy practices.",
      "We are not responsible for third-party websites, services, or content that are not controlled by PocketBudget, even if they are linked from the product.",
    ],
  },
  {
    id: "termination",
    title: "Suspension and termination",
    body: [
      "You may stop using PocketBudget at any time. You may also contact us to request account deletion, subject to legal, security, backup, and operational retention needs described in the Privacy Policy.",
      "We may suspend or terminate access if you violate these terms, create risk for the service, misuse the product, fail to comply with applicable law, or use PocketBudget in a way that harms other users or our operations.",
    ],
  },
  {
    id: "disclaimers",
    title: "Disclaimers and limits",
    body: [
      "PocketBudget is provided on an as-is and as-available basis. To the fullest extent permitted by law, we disclaim implied warranties, including warranties of merchantability, fitness for a particular purpose, and non-infringement.",
      "To the fullest extent permitted by law, PocketBudget will not be liable for indirect, incidental, special, consequential, punitive, or lost-profit damages arising from your use of the service. Nothing in these terms limits liability that cannot legally be limited.",
    ],
  },
  {
    id: "updates",
    title: "Updates to these terms",
    body: [
      "We may update these Terms of Use as PocketBudget changes or as legal requirements evolve. The date on this page shows when the terms were last updated. Continued use of PocketBudget after updates means you accept the revised terms.",
    ],
  },
];

export default function Terms() {
  return (
    <main className="min-h-screen bg-[#f8faf7] text-[#16221c]">
      <section className="bg-[#0d2f24] px-5 py-16 text-white sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.42fr] lg:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-normal text-[#bcebcf]">
                Legal information
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-normal sm:text-5xl">
                Terms of Use
              </h1>
              <p className="mt-5 text-lg leading-8 text-white/75">
                These terms explain the rules for using PocketBudget, including
                account responsibilities, acceptable use, expense and wallet
                records, service availability, and limitations.
              </p>
              <p className="mt-5 text-sm font-semibold text-[#f6d39c]">
                Last updated: June 20, 2026
              </p>
            </div>

            <div className="rounded-lg border border-white/12 bg-white/10 p-5 backdrop-blur">
              <p className="text-sm font-bold text-[#bcebcf]">
                Terms at a glance
              </p>
              <div className="mt-4 space-y-4">
                {summaryItems.map((item) => (
                  <div key={item.label}>
                    <p className="text-xs font-bold uppercase tracking-normal text-white/45">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-white/82">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.34fr_1fr] lg:items-start">
        <aside className="rounded-lg border border-[#dce8dc] bg-white p-5 shadow-sm lg:sticky lg:top-6">
          <p className="text-sm font-bold text-[#147a45]">Contents</p>
          <nav className="mt-4 space-y-3 text-sm font-semibold text-[#5f7067]">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="block transition hover:text-[#147a45]"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </aside>

        <article className="rounded-lg border border-[#dce8dc] bg-white p-6 shadow-sm sm:p-8">
          <section>
            <h2 className="text-2xl font-semibold">Overview</h2>
            <p className="mt-4 leading-8 text-[#5f7067]">
              PocketBudget is built to help users keep clear personal records
              of spending, monthly totals, and wallet funding. These terms keep
              that experience fair, secure, and understandable for everyone who
              uses the product.
            </p>
          </section>

          {sections.map((section) => (
            <section
              id={section.id}
              key={section.id}
              className="scroll-mt-8 border-t border-[#e2eadf] pt-8 first:border-t-0"
            >
              <h2 className="text-2xl font-semibold">{section.title}</h2>
              <div className="mt-4 space-y-4">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="leading-8 text-[#5f7067]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}

          <section className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg bg-[#eef8ef] p-5">
              <h2 className="text-xl font-semibold">Related policies</h2>
              <div className="mt-3 flex flex-col gap-2 text-sm font-bold text-[#147a45]">
                <Link
                  href="/privacy-policy"
                  className="underline decoration-[#60d394]"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/cookie-policy"
                  className="underline decoration-[#60d394]"
                >
                  Cookie Policy
                </Link>
              </div>
            </div>

            <div className="rounded-lg bg-[#eef8ef] p-5">
              <h2 className="text-xl font-semibold">Questions</h2>
              <p className="mt-3 leading-7 text-[#5f7067]">
                Contact PocketBudget at{" "}
                <a
                  href="mailto:hello@pocketbudget.org"
                  className="font-bold text-[#147a45] underline decoration-[#60d394]"
                >
                  hello@pocketbudget.org
                </a>
                .
              </p>
            </div>
          </section>
        </article>
      </section>
    </main>
  );
}
