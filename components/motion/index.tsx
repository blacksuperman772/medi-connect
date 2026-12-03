"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export const EXPO = [0.16, 1, 0.3, 1] as const;

/** Choreography that needs real width runs on lg+ only. */
export function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return desktop;
}

/** Fade + rise once, as the element enters. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay, ease: EXPO }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-linked fade in AND out: the block eases up as it enters the
 * viewport and releases as it leaves. Reversible, unlike Reveal.
 */
export function FadeInOut({
  children,
  className = "",
  lift = 40,
}: {
  children: ReactNode;
  className?: string;
  lift?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.26, 0.74, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.26, 0.74, 1], [lift, 0, 0, -lift]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { opacity, y }}>
      {children}
    </motion.div>
  );
}

/** Children rise in sequence as the group enters. */
export function Stagger({
  children,
  className = "",
  gap = 0.07,
}: {
  children: ReactNode[];
  className?: string;
  gap?: number;
}) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <Reveal key={i} delay={i * gap}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}

/** Gentle counter-scroll drift. Desktop only. */
export function Parallax({
  children,
  distance = 60,
  className = "",
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const desktop = useIsDesktop();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <motion.div
      ref={ref}
      className={className}
      style={desktop && !reduce ? { y } : undefined}
    >
      {children}
    </motion.div>
  );
}

/**
 * Cards that pin and stack over one another as the section scrolls.
 * Pure CSS sticky: each card pins a little lower than the last, and because
 * the cards are opaque the newer one simply covers the older. Deterministic,
 * with no scroll-progress maths to drift out of sync.
 * Degrades to a plain vertical list below lg.
 */
export function StackCards({
  items,
  className = "",
}: {
  items: ReactNode[];
  className?: string;
}) {
  return (
    <div className={`relative space-y-6 lg:space-y-[46vh] lg:pb-[28vh] ${className}`}>
      {items.map((item, i) => (
        <div key={i} className="lg:sticky" style={{ top: `calc(6rem + ${i * 16}px)` }}>
          {item}
        </div>
      ))}
    </div>
  );
}
