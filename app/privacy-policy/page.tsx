import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | PocketBudget",
  description:
    "Learn how PocketBudget collects, uses, protects, and retains account, expense, and wallet information.",
};

const summaryItems = [
  {
    label: "Product",
    value: "Personal expense tracking, monthly summaries, and wallet records.",
  },
  {
    label: "Contact",
    value: "hello@pocketbudget.org",
  },
  {
    label: "Address",
    value: "5 Olutosin Ajayi Street, Ajao Estate, Lagos.",
  },
];

const sections = [
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: [
      "PocketBudget collects the information needed to create an account, keep that account secure, and provide expense tracking features. This may include your name, email address, password credentials handled through authentication systems, and basic account settings.",
      "When you use the product, we collect the financial records you choose to enter, including expense amounts, descriptions, dates, categories, wallet funding entries, monthly totals, and related notes. We may also collect device, browser, log, and usage information so the app can stay reliable and secure.",
    ],
  },
  {
    id: "how-we-use-information",
    title: "How we use information",
    body: [
      "We use personal information to provide PocketBudget, authenticate users, store expense and wallet records, display spending summaries, respond to support requests, maintain security, prevent misuse, and improve product performance.",
      "We do not sell your personal expense records or wallet activity. We also do not use your private budget data to make lending, employment, insurance, or credit decisions.",
    ],
  },
  {
    id: "sharing",
    title: "How information is shared",
    body: [
      "PocketBudget may share limited information with trusted service providers that help us operate the product, such as hosting, authentication, database infrastructure, email delivery, analytics, security monitoring, or payment-related services if those features are added.",
      "We may disclose information if required by law, to protect users and the service, to investigate fraud or abuse, or as part of a business transfer such as a merger, acquisition, or restructuring. In each case, we only share what is reasonably necessary.",
    ],
  },
  {
    id: "security",
    title: "Security",
    body: [
      "PocketBudget is designed around private user accounts. We use reasonable technical and organizational safeguards to protect account data, expense records, and wallet activity from unauthorized access, loss, misuse, or alteration.",
      "No internet service can guarantee absolute security. You should use a strong password, keep your login details private, and contact us quickly if you believe your account has been accessed without permission.",
    ],
  },
  {
    id: "retention",
    title: "Data retention",
    body: [
      "We keep account information and budget records for as long as your account is active or as long as needed to provide the service, comply with legal obligations, resolve disputes, maintain backups, and enforce our terms.",
      "If you request deletion, we will take reasonable steps to delete or anonymize personal information unless we need to keep certain records for security, legal, accounting, or legitimate operational reasons.",
    ],
  },
  {
    id: "your-rights",
    title: "Your choices and rights",
    body: [
      "You may contact PocketBudget to request access to your personal information, correction of inaccurate details, deletion of your account information, or a copy of the information you provided, subject to applicable law.",
      "You can also choose what expense and wallet details you enter into the product. Some information is necessary to keep your account active and to provide core app features.",
    ],
  },
  {
    id: "children",
    title: "Children's privacy",
    body: [
      "PocketBudget is not intended for children under 13, and we do not knowingly collect personal information from children under 13. If you believe a child has provided personal information to PocketBudget, contact us so we can review and remove it where appropriate.",
    ],
  },
  {
    id: "updates",
    title: "Updates to this policy",
    body: [
      "We may update this Privacy Policy when PocketBudget changes, when service providers change, or when legal requirements require a clearer explanation. The date on this page shows when the policy was last updated.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#f8faf7] text-[#16221c]">
      <section className="bg-[#0d2f24] px-5 py-16 text-white sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.42fr] lg:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-normal text-[#bcebcf]">
                Policy information
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-normal sm:text-5xl">
                Privacy Policy
              </h1>
              <p className="mt-5 text-lg leading-8 text-white/75">
                This Privacy Policy explains how PocketBudget collects, uses,
                shares, and protects information when you use our website,
                mobile experience, expense tracking tools, and wallet record
                features.
              </p>
              <p className="mt-5 text-sm font-semibold text-[#f6d39c]">
                Last updated: June 20, 2026
              </p>
            </div>

            <div className="rounded-lg border border-white/12 bg-white/10 p-5 backdrop-blur">
              <p className="text-sm font-bold text-[#bcebcf]">
                Privacy at a glance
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
              PocketBudget helps users record daily expenses, review monthly
              totals, and track wallet funding. Because this information can be
              personal, we aim to collect only what we need, use it for clear
              product purposes, and explain your choices in plain language.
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

          <section className="mt-10 rounded-lg bg-[#eef8ef] p-5">
            <h2 className="text-xl font-semibold">Contact PocketBudget</h2>
            <p className="mt-3 leading-7 text-[#5f7067]">
              For privacy questions, account requests, or concerns about your
              personal information, contact us at{" "}
              <a
                href="mailto:hello@pocketbudget.org"
                className="font-bold text-[#147a45] underline decoration-[#60d394]"
              >
                hello@pocketbudget.org
              </a>
              .
            </p>
          </section>
        </article>
      </section>
    </main>
  );
}
