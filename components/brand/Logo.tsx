import Image from "next/image";

/**
 * Exact MediConnect logomark, extracted from the brand asset sheet.
 * Transparent disc, so it sits on any background.
 */
export function Logomark({
  size = 32,
  className = "",
  priority = false,
}: {
  size?: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/logomark.png"
      alt=""
      width={size}
      height={size}
      priority={priority}
      aria-hidden="true"
      className={className}
      style={{ width: size, height: size }}
    />
  );
}

/** Full lockup: exact mark plus the two-tone wordmark. */
export function Logo({
  size = 30,
  className = "",
  light = false,
}: {
  size?: number;
  className?: string;
  light?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Logomark size={size} />
      <span
        className="font-extrabold leading-none"
        style={{ fontSize: size * 0.66, letterSpacing: "-0.03em" }}
      >
        <span className={light ? "text-white" : "text-blue"}>Medi</span>
        <span className={light ? "text-green" : "text-green-deep"}>Connect</span>
      </span>
    </span>
  );
}
