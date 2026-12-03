/**
 * Tab bar glyphs.
 *
 * Drawn rather than borrowed because a tab bar needs a true filled variant
 * for the selected state — faking it by filling an outline icon at low
 * opacity muddies the shape. Each pair shares a silhouette so the selection
 * reads as the same glyph gaining weight, not as a different icon.
 *
 * All on a 24 grid, optical weight matched, 1.7 stroke for the outlines.
 */

type Props = { size?: number; filled?: boolean; className?: string };

function Svg({
  size = 25,
  filled,
  className,
  children,
}: Props & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      data-filled={filled ? "" : undefined}
    >
      {children}
    </svg>
  );
}

export function HomeIcon({ filled, ...rest }: Props) {
  const d = "M3.7 10.4 12 4l8.3 6.4v8.1a1.8 1.8 0 0 1-1.8 1.8H5.5a1.8 1.8 0 0 1-1.8-1.8z";
  return (
    <Svg filled={filled} {...rest}>
      <path d={d} fill={filled ? "currentColor" : "none"} stroke={filled ? "none" : "currentColor"} />
      {!filled && <path d="M9.6 20.3v-4.6h4.8v4.6" />}
    </Svg>
  );
}

export function ChatIcon({ filled, ...rest }: Props) {
  const d =
    "M12 4.3c-4.6 0-8.3 3-8.3 6.7 0 2.1 1.2 3.9 3 5.1v2.8c0 .5.5.8.9.5l2.9-1.8c.5.1 1 .1 1.5.1 4.6 0 8.3-3 8.3-6.7S16.6 4.3 12 4.3Z";
  return (
    <Svg filled={filled} {...rest}>
      <path d={d} fill={filled ? "currentColor" : "none"} stroke={filled ? "none" : "currentColor"} />
      {filled && (
        <g stroke="none" fill="var(--sys-bg)">
          <circle cx="8.6" cy="11" r="1.05" />
          <circle cx="12" cy="11" r="1.05" />
          <circle cx="15.4" cy="11" r="1.05" />
        </g>
      )}
    </Svg>
  );
}

/** Care: a heart carrying a pulse — the mark MediConnect already uses. */
export function CareIcon({ filled, ...rest }: Props) {
  const d =
    "M12 19.9c-.2 0-.4-.1-.6-.2C8 17.2 4.2 14 4.2 10.3a4.3 4.3 0 0 1 7.8-2.5 4.3 4.3 0 0 1 7.8 2.5c0 3.7-3.8 6.9-7.2 9.4-.2.1-.4.2-.6.2Z";
  return (
    <Svg filled={filled} {...rest}>
      <path d={d} fill={filled ? "currentColor" : "none"} stroke={filled ? "none" : "currentColor"} />
      <path
        d="M7.4 11.5h2.2l1-2.1 1.7 4 1.1-1.9h2.4"
        stroke={filled ? "var(--sys-bg)" : "currentColor"}
        strokeWidth={filled ? 1.6 : 1.5}
      />
    </Svg>
  );
}

/** Meds: a capsule. Filled is two halves with a gap, so the join still reads. */
export function MedsIcon({ filled, ...rest }: Props) {
  return (
    <Svg filled={filled} {...rest}>
      <g transform="rotate(-45 12 12)">
        {filled ? (
          <g fill="currentColor" stroke="none">
            <path d="M6.6 8.4h4.6v7.2H6.6a3.6 3.6 0 0 1 0-7.2Z" />
            <path d="M12.8 8.4h4.6a3.6 3.6 0 0 1 0 7.2h-4.6z" />
          </g>
        ) : (
          <>
            <rect x="3" y="8.4" width="18" height="7.2" rx="3.6" />
            <path d="M12 8.4v7.2" />
          </>
        )}
      </g>
    </Svg>
  );
}

export function ProfileIcon({ filled, ...rest }: Props) {
  return (
    <Svg filled={filled} {...rest}>
      {filled ? (
        <g fill="currentColor" stroke="none">
          <circle cx="12" cy="8.5" r="3.7" />
          <path d="M12 13.9c-3.9 0-7 2.4-7 5.4 0 .5.4.9.9.9h12.2c.5 0 .9-.4.9-.9 0-3-3.1-5.4-7-5.4Z" />
        </g>
      ) : (
        <>
          <circle cx="12" cy="8.5" r="3.7" />
          <path d="M5.3 19.8a6.7 6.7 0 0 1 13.4 0" />
        </>
      )}
    </Svg>
  );
}
