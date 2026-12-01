import Link from "next/link";

export function GuaranteeStrip() {
  return (
    <div className="bg-primary text-white">
      <Link
        href="/#exchange-promise"
        className="flex min-h-9 items-center justify-center px-[var(--oak-page-x)] py-2 text-center text-[0.78rem] font-medium tracking-[-0.01em] text-white no-underline hover:underline sm:text-[0.82rem]"
      >
        14 Day Exchange Promise
      </Link>
    </div>
  );
}
