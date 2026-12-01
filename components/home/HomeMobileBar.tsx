import { showrooms } from "@/config/locations";
import { countAvailableStock } from "@/lib/home/inventory";

export function HomeMobileBar() {
  const count = countAvailableStock();
  const phone = showrooms.find((item) => item.telephone)?.telephone;
  if (!phone) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-40 md:hidden">
      <div className="flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-4 shadow-[0_12px_32px_rgba(16,40,72,0.16)] ring-1 ring-[#E7EEF4]">
        <p className="min-w-0 flex-1 text-sm font-semibold text-navy">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#12805b] align-middle" />
          {count > 0 ? `${count} cars in stock` : "Cars in stock"}
        </p>
        <a
          href={`tel:${phone.replace(/\s/g, "")}`}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#002852] px-5 text-sm font-semibold text-white no-underline"
        >
          Call
        </a>
      </div>
    </div>
  );
}
