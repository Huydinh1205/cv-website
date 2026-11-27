type CompanyLogoProps = {
  src: string;
  company: string;
  /** Logo already has its own square background: fill the tile edge to edge. */
  bleed?: boolean;
  size?: "sm" | "md";
  className?: string;
};

const sizeClasses = {
  sm: "size-9",
  md: "size-11",
};

/**
 * Company logo on a white rounded tile, so dark and coloured logos stay
 * readable in both light and dark mode.
 */
export function CompanyLogo({
  src,
  company,
  bleed = false,
  size = "md",
  className = "",
}: CompanyLogoProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-white shadow-sm ${sizeClasses[size]} ${bleed ? "" : "p-1.5"} ${className}`}
    >
      {/* Plain <img>: logos are a mix of png and svg files. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`${company} logo`}
        width={88}
        height={88}
        loading="lazy"
        decoding="async"
        className={`size-full ${bleed ? "object-cover" : "object-contain"}`}
      />
    </span>
  );
}
