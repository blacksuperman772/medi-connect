"use client";

import Image from "next/image";
import Inset, { PANEL_PAD } from "./Inset";

/** A square-cornered photo block. No frame, no card, no radius. */
export function Photo({
  src,
  alt = "",
  ratio = "4/3",
  position = "center",
  className = "",
}: {
  src: string;
  alt?: string;
  ratio?: string;
  position?: "center" | "top";
  className?: string;
}) {
  return (
    <div className={`relative w-full ${className}`} style={{ aspectRatio: ratio }}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 580px"
        className={`object-cover ${position === "top" ? "object-top" : "object-center"}`}
      />
    </div>
  );
}

/** Full-width inset photo band with a scrim, for closing calls to action. */
export function PhotoBand({
  src,
  children,
  className = "",
}: {
  src: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Inset className={className}>
      <div className="relative min-h-[360px] lg:min-h-[440px]">
        <Image src={src} alt="" fill sizes="100vw" className="object-cover object-center" />
        <div aria-hidden className="absolute inset-0 bg-ink/68" />
        <div
          className={`relative flex min-h-[360px] lg:min-h-[440px] flex-col items-center justify-center text-center ${PANEL_PAD} py-16`}
        >
          {children}
        </div>
      </div>
    </Inset>
  );
}
