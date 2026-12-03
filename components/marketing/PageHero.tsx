"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Inset, { PANEL_PAD } from "./Inset";
import { EXPO } from "@/components/motion";

/**
 * Shared sub-page opener: the same inset photo panel the homepage opens on,
 * at about half the height. Copy is bottom-left, on a hairline.
 */
export default function PageHero({
  eyebrow,
  title,
  sub,
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  image: string;
  children?: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <Inset className="pt-3 sm:pt-4">
      <div className="relative min-h-[440px] lg:min-h-[58vh]">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink/96 via-ink/72 to-ink/45"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/20 to-transparent"
        />

        <div
          className={`relative flex min-h-[440px] lg:min-h-[58vh] flex-col justify-end ${PANEL_PAD} pb-10 pt-32 sm:pb-14`}
        >
          {eyebrow && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EXPO }}
              className="text-[11px] font-semibold uppercase tracking-[0.24em] text-green"
            >
              {eyebrow}
            </motion.p>
          )}
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.08, ease: EXPO }}
            className="mt-5 max-w-[16ch] font-extrabold leading-[0.99] tracking-tightest text-white"
            style={{ fontSize: "clamp(2.2rem, 5.2vw, 4rem)" }}
          >
            {title}
          </motion.h1>
          {(sub || children) && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.18, ease: EXPO }}
              className="mt-9 flex flex-col gap-7 border-t border-white/15 pt-7 sm:flex-row sm:items-end sm:justify-between"
            >
              <p className="max-w-[48ch] text-[14px] leading-[1.75] text-white/75">
                {sub}
              </p>
              {children && (
                <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
                  {children}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </Inset>
  );
}
