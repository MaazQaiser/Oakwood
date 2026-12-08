import { BadgePercent, CalendarDays, CarFront, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { HOME_PROOF_ITEMS } from "@/lib/home/copy";
import { countAvailableStock, homeStockProofLead } from "@/lib/home/inventory";

function ProofIcon({
  icon: Icon,
  tile,
  lip,
  ink,
}: {
  icon: LucideIcon;
  tile: string;
  lip: string;
  ink: string;
}) {
  return (
    <span className="inline-flex [perspective:72px]">
      <span
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl [transform:rotateX(18deg)]"
        style={{
          color: ink,
          background: `linear-gradient(165deg, #ffffff 0%, ${tile} 48%, ${tile} 100%)`,
          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.95), 0 4px 0 ${lip}, 0 8px 12px rgba(0,40,82,0.14)`,
        }}
      >
        <Icon size={22} strokeWidth={2.25} aria-hidden="true" />
      </span>
    </span>
  );
}

const PROOF_ICONS = {
  stock: () => <ProofIcon icon={CarFront} tile="#E6F4FB" lip="#8FBFDC" ink="#0061A2" />,
  zero: () => <ProofIcon icon={BadgePercent} tile="#E7F3C4" lip="#B5CE6E" ink="#002852" />,
  promise: () => <ProofIcon icon={CalendarDays} tile="#E6F4FB" lip="#8FBFDC" ink="#0061A2" />,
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
            <span className="inline-flex shrink-0 items-center justify-center">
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
