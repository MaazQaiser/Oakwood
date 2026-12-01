import { IconGuaranteeBadge, IconProofStock } from "@/components/home/HomeProofIcons";
import { cn } from "@/lib/cn";
import { HOME_PROOF_ITEMS } from "@/lib/home/copy";
import { countAvailableStock, homeStockProofLead } from "@/lib/home/inventory";

function IconZero() {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#E7F3C4" />
      <text
        x="20"
        y="25"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fill="#002852"
      >
        0%
      </text>
    </svg>
  );
}

const PROOF_ICONS = {
  stock: IconProofStock,
  zero: IconZero,
  promise: IconGuaranteeBadge,
} as const;

export function HomeProofStrip({ className }: { className?: string }) {
  const stockCount = countAvailableStock();

  return (
    <ul
      aria-label="Oakwood at a glance"
      className={cn(
        "grid w-full overflow-hidden rounded-[28px] bg-white shadow-[0_16px_40px_rgba(16,40,72,0.08)] ring-1 ring-[#E7EEF4] sm:grid-cols-3",
        className,
      )}
    >
      {HOME_PROOF_ITEMS.map((point, index) => {
        const Icon = PROOF_ICONS[point.id];
        const lead =
          point.id === "stock"
            ? homeStockProofLead()
            : point.id === "zero"
              ? stockCount > 0
                ? `${stockCount} at 0%`
                : point.lead
              : point.lead;
        return (
          <li
            key={point.id}
            className={cn(
              "flex min-w-0 items-center gap-4 px-5 py-5 sm:flex-col sm:px-6 sm:py-7 sm:text-center",
              index > 0 && "border-t border-[#E7EEF4] sm:border-t-0 sm:border-l",
            )}
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center">
              <Icon />
            </span>
            <div className="min-w-0">
              <p className="m-0 text-base font-semibold leading-tight tracking-[-0.02em] text-navy">
                {lead}
              </p>
              <p className="m-0 mt-1 text-xs leading-snug text-secondary">
                {point.detail}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
