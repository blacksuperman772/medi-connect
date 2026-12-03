/**
 * The page gutter. Every full-bleed panel on the site sits inside this, so the
 * dark panels float on the canvas instead of bleeding edge to edge.
 * Square corners, deliberately: no rounded image cards anywhere.
 */
export default function Inset({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`px-3 sm:px-4 ${className}`}>
      <div className="relative isolate overflow-hidden">{children}</div>
    </div>
  );
}

/** Horizontal padding used inside an inset panel. Matches the overlay nav. */
export const PANEL_PAD = "px-6 sm:px-10 lg:px-14";
