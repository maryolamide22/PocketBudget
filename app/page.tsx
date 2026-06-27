const features = [
  {
    title: "Secure signup and login",
    description:
      "Give every user a private PocketBudget account with protected access to their spending history.",
  },
  {
    title: "Add daily expenses",
    description:
      "Capture amount, description, and date in a clean daily flow that works for quick mobile entries.",
  },
  {
    title: "Expense list and monthly totals",
    description:
      "Review recent transactions, spot patterns, and see month-to-date totals without spreadsheet work.",
  },
  {
    title: "Wallet funding",
    description:
      "Track money added to the wallet and compare funding activity against day-to-day expenses.",
  },
];

const expenses = [
  { label: "Groceries", amount: "-NGN 18,400", date: "Today" },
  { label: "Wallet funding", amount: "+NGN 75,000", date: "Jun 18" },
  { label: "Data subscription", amount: "-NGN 6,000", date: "Jun 16" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8faf7] text-[#16221c]">
      <section className="relative overflow-hidden bg-[#0d2f24] text-white">
        <div className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(90deg,rgba(96,211,148,0.2),rgba(255,184,77,0.16),rgba(77,176,255,0.14))]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:pb-24 lg:pt-20">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex rounded-md border border-white/15 bg-white/8 px-3 py-1 text-sm font-medium text-[#bcebcf]">
              Expense tracking for web and mobile
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-normal text-white sm:text-6xl lg:text-7xl">
              PocketBudget
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78 sm:text-xl">
              A calm, secure way to record daily expenses, review monthly
              totals, and manage wallet funding from one tidy money dashboard.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                id="signup"
                href="mailto:hello@pocketbudget.org"
                className="inline-flex items-center justify-center rounded-md bg-[#60d394] px-6 py-3 text-sm font-bold text-[#0d2f24] shadow-lg shadow-black/20 transition hover:bg-[#86e5ad]"
              >
                Start tracking
              </a>
              <a
                id="login"
                href="#features"
                className="inline-flex items-center justify-center rounded-md border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                View features
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-white/12 bg-white/10 p-3 shadow-2xl shadow-black/30 backdrop-blur">
            <div className="rounded-md bg-[#fbfdf8] p-4 text-[#16221c]">
              <div className="flex items-center justify-between border-b border-[#dfe9dd] pb-4">
                <div>
                  <p className="text-sm font-semibold text-[#577062]">
                    Monthly total
                  </p>
                  <p className="mt-1 text-3xl font-bold">NGN 246,800</p>
                </div>
                <span className="rounded-md bg-[#ddf8e8] px-3 py-2 text-sm font-bold text-[#13623a]">
                  +18%
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-md bg-[#eff7f0] p-3">
                  <p className="text-xs font-semibold uppercase text-[#64766a]">
                    Wallet
                  </p>
                  <p className="mt-2 text-xl font-bold">NGN 91,250</p>
                </div>
                <div className="rounded-md bg-[#fff4df] p-3">
                  <p className="text-xs font-semibold uppercase text-[#77603b]">
                    Today
                  </p>
                  <p className="mt-2 text-xl font-bold">NGN 24,400</p>
                </div>
                <div className="rounded-md bg-[#eaf4ff] p-3">
                  <p className="text-xs font-semibold uppercase text-[#48647c]">
                    Records
                  </p>
                  <p className="mt-2 text-xl font-bold">128</p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {expenses.map((expense) => (
                  <div
                    key={expense.label}
                    className="flex items-center justify-between rounded-md border border-[#e2eadf] bg-white px-4 py-3"
                  >
                    <div>
                      <p className="font-semibold">{expense.label}</p>
                      <p className="text-sm text-[#6a7b70]">{expense.date}</p>
                    </div>
                    <p
                      className={`font-bold ${
                        expense.amount.startsWith("+")
                          ? "text-[#147a45]"
                          : "text-[#b14f2a]"
                      }`}
                    >
                      {expense.amount}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-normal text-[#147a45]">
            Everything in one place
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[#16221c] sm:text-4xl">
            Built for everyday spending decisions.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-lg border border-[#dce8dc] bg-white p-6 shadow-sm"
            >
              <div className="mb-5 h-2 w-14 rounded-full bg-[#60d394]" />
              <h3 className="text-lg font-bold">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#5f7067]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="wallet" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1fr] lg:items-center">
          <div className="rounded-lg bg-[#12382b] p-6 text-white shadow-xl">
            <div className="rounded-md bg-white/10 p-5">
              <p className="text-sm font-semibold text-[#bcebcf]">
                Wallet funding
              </p>
              <p className="mt-3 text-4xl font-bold">NGN 350,000</p>
              <div className="mt-6 h-3 rounded-full bg-white/15">
                <div className="h-3 w-[68%] rounded-full bg-[#f6b44b]" />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-md bg-white p-4 text-[#16221c]">
                  <p className="text-[#6a7b70]">Funded</p>
                  <p className="mt-1 text-xl font-bold">NGN 210,000</p>
                </div>
                <div className="rounded-md bg-white p-4 text-[#16221c]">
                  <p className="text-[#6a7b70]">Spent</p>
                  <p className="mt-1 text-xl font-bold">NGN 118,750</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-normal text-[#147a45]">
              From funding to follow-up
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal sm:text-4xl">
              See how money moves before it disappears.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5f7067]">
              PocketBudget helps users log wallet top-ups, daily expenses, and
              monthly movement with a simple record trail that is easy to audit
              later.
            </p>
          </div>
        </div>
      </section>

      <section id="security" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="rounded-lg bg-[#eef8ef] p-6 sm:p-10 lg:flex lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-normal text-[#147a45]">
              Secure by design
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal">
              Private accounts for personal budgets.
            </h2>
            <p className="mt-4 text-[#5f7067]">
              Secure signup and login keep each user connected only to their own
              expense records, wallet transactions, and monthly summaries.
            </p>
          </div>

          <a
            href="mailto:hello@pocketbudget.org"
            className="mt-8 inline-flex rounded-md bg-[#0d2f24] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#164936] lg:mt-0"
          >
            Contact PocketBudget
          </a>
        </div>
      </section>

    </main>
  );
}
