import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="bg-[#0d2f24] px-5 py-12 text-white sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-white p-1.5">
              <Image
                src="/PocketBudget logo - Copy.png"
                alt="PocketBudget logo"
                width={32}
                height={32}
                className="h-full w-full object-contain"
              />
            </span>
            <span className="text-lg font-semibold">PocketBudget</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/68">
            Expense tracking for web and mobile users who want clearer daily
            money records.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-normal text-[#bcebcf]">
            Company
          </h3>
          <div className="mt-4 space-y-2 text-sm text-white/72">
            <p>hello@pocketbudget.org</p>
            <p>5 Olutosin Ajayi Street, Ajao Estate, Lagos.</p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-normal text-[#bcebcf]">
            Policies
          </h3>
          <div className="mt-4 flex flex-col gap-2 text-sm text-white/72">
            <Link href="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms of Use
            </Link>
            <Link href="/cookie-policy" className="transition hover:text-white">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/12 pt-6 text-sm text-white/58">
        Copyright: @PocketBudget.
      </div>
    </footer>
  );
}
