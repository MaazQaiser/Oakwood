import { cn } from "@/lib/cn";

export function AaWarrantyMark({
  className,
  title = "AA Warranty",
  decorative = false,
  framed = true,
}: {
  className?: string;
  title?: string;
  decorative?: boolean;
  /** Yellow disc. Turn off when the mark sits on its own square. */
  framed?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("shrink-0", className)}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative || undefined}
    >
      {decorative ? null : <title>{title}</title>}
      {framed ? <circle cx="32" cy="32" r="32" fill="#FFCC00" /> : null}
      <g fill="#111111" transform="translate(32 33) skewX(-12) translate(-32 -33)">
        <path
          fillRule="evenodd"
          d="M7.2 47.4 16.6 16.6h5.6L31.6 47.4h-5.6l-1.9-5.8H15.1l-1.9 5.8H7.2Zm7.2-10h8l-4-12.2-4 12.2Z"
        />
        <path
          fillRule="evenodd"
          d="M32.4 47.4 41.8 16.6h5.6L56.8 47.4h-5.6l-1.9-5.8H40.3l-1.9 5.8h-6Zm7.2-10h8l-4-12.2-4 12.2Z"
        />
      </g>
    </svg>
  );
}
