import Image from "next/image";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="bg-[#0d2f24] px-5 py-5 text-white sm:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="PocketBudget home"
        >
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg bg-white p-1.5 shadow-sm">
            <Image
              src="/PocketBudget logo - Copy.png"
              alt="PocketBudget logo"
              width={36}
              height={36}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="text-lg font-semibold tracking-normal">
            PocketBudget
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-white/80 md:flex">
          <Link href="/#features" className="transition hover:text-white">
            Features
          </Link>
          <Link href="/#wallet" className="transition hover:text-white">
            Wallet
          </Link>
          <Link href="/#security" className="transition hover:text-white">
            Security
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#login"
            className="hidden rounded-md px-4 py-2 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-white sm:inline-flex"
          >
            Login
          </Link>
          <Link
            href="/#signup"
            className="rounded-md bg-[#f6b44b] px-4 py-2 text-sm font-semibold text-[#172018] shadow-sm transition hover:bg-[#ffd080]"
          >
            Sign up
          </Link>
        </div>
      </div>
    </header>
  );
}
