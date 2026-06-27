import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | PocketBudget",
  description:
    "Learn how PocketBudget uses cookies and local browser storage for security, preferences, and app functionality.",
};

const cookieTypes = [
  {
    title: "Strictly necessary",
    status: "Always active",
    description:
      "Used to keep PocketBudget secure, remember your cookie consent choice, support login sessions, and make core app features work.",
    examples: "Authentication, security checks, consent preference, app routing.",
  },
  {
    title: "Preferences",
    status: "Optional",
    description:
      "Used to remember choices that make the app easier to use, such as display preferences or settings you choose inside the product.",
    examples: "Saved interface preferences, dismissed notices, selected views.",
  },
  {
    title: "Analytics",
    status: "Optional if enabled",
    description:
      "May be used to understand aggregate product usage and improve PocketBudget. These should not be used to sell personal information.",
    examples: "Page performance, feature usage, anonymous product trends.",
  },
];

export default function CookiePolicy() {
  return (
    <main className="min-h-screen bg-[#f8faf7] text-[#16221c]">
      <section className="bg-[#0d2f24] px-5 py-16 text-white sm:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-normal text-[#bcebcf]">
              Policy information
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-normal sm:text-5xl">
              Cookie Policy
            </h1>
            <p className="mt-5 text-lg leading-8 text-white/75">
              This Cookie Policy explains how PocketBudget uses cookies and
              similar browser storage to operate the website and app, protect
              user accounts, remember preferences, and improve the product.
            </p>
            <p className="mt-5 text-sm font-semibold text-[#f6d39c]">
              Last updated: June 20, 2026
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-[#dce8dc] bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-[#147a45]">Contact</p>
            <p className="mt-3 text-sm leading-6 text-[#5f7067]">
              hello@pocketbudget.org
            </p>
          </div>
          <div className="rounded-lg border border-[#dce8dc] bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-[#147a45]">Address</p>
            <p className="mt-3 text-sm leading-6 text-[#5f7067]">
              5 Olutosin Ajayi Street, Ajao Estate, Lagos.
            </p>
          </div>
          <div className="rounded-lg border border-[#dce8dc] bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-[#147a45]">Control</p>
            <p className="mt-3 text-sm leading-6 text-[#5f7067]">
              You can manage cookies through your browser settings and the
              consent controls shown on PocketBudget.
            </p>
          </div>
        </div>

        <article className="mt-8 rounded-lg border border-[#dce8dc] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-semibold">What are cookies?</h2>
          <p className="mt-4 leading-8 text-[#5f7067]">
            Cookies are small text files stored on your device when you visit a
            website. PocketBudget may also use similar technologies, including
            local storage, to remember consent choices, keep the app working,
            and improve the user experience.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">
            How PocketBudget uses cookies
          </h2>
          <p className="mt-4 leading-8 text-[#5f7067]">
            PocketBudget uses cookies and browser storage only for reasonable
            product purposes: secure signup and login, daily expense tracking,
            wallet funding workflows, saved preferences, and basic product
            improvement. We do not use cookies to publish your expense records
            or wallet activity.
          </p>

          <div className="mt-8 grid gap-4">
            {cookieTypes.map((type) => (
              <section
                key={type.title}
                className="rounded-lg border border-[#e2eadf] bg-[#fbfdf8] p-5"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold">{type.title}</h3>
                    <p className="mt-2 leading-7 text-[#5f7067]">
                      {type.description}
                    </p>
                  </div>
                  <span className="inline-flex w-fit rounded-md bg-[#ddf8e8] px-3 py-2 text-xs font-bold text-[#13623a]">
                    {type.status}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-[#6a7b70]">
                  <span className="font-bold text-[#16221c]">Examples: </span>
                  {type.examples}
                </p>
              </section>
            ))}
          </div>

          <h2 className="mt-10 text-2xl font-semibold">
            Third-party services
          </h2>
          <p className="mt-4 leading-8 text-[#5f7067]">
            PocketBudget may rely on trusted service providers for hosting,
            authentication, database services, email delivery, payments, or
            analytics. These providers may set cookies or similar technologies
            only where needed to deliver their services. If analytics or
            marketing tools are added later, this policy should be updated to
            name those tools clearly.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">Your choices</h2>
          <p className="mt-4 leading-8 text-[#5f7067]">
            You can accept or reject optional cookies where PocketBudget offers
            those controls. You can also block or delete cookies in your browser
            settings. Blocking strictly necessary cookies may prevent secure
            login, account access, or core app features from working correctly.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">Policy updates</h2>
          <p className="mt-4 leading-8 text-[#5f7067]">
            We may update this Cookie Policy when PocketBudget changes how it
            uses cookies, local storage, analytics, security tools, or service
            providers. The date above shows when this page was last updated.
          </p>

          <div className="mt-10 rounded-lg bg-[#eef8ef] p-5">
            <h2 className="text-xl font-semibold">Questions</h2>
            <p className="mt-3 leading-7 text-[#5f7067]">
              For cookie or privacy questions, contact PocketBudget at{" "}
              <a
                href="mailto:hello@pocketbudget.org"
                className="font-bold text-[#147a45] underline decoration-[#60d394]"
              >
                hello@pocketbudget.org
              </a>
              .
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}
