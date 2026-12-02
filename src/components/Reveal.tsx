"use client";

import { motion, useReducedMotion } from "motion/react";

/** One quiet scroll reveal: short rise + fade, once. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "header";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1], delay }}
    >
      {children}
    </Comp>
  );
}

export function SectionHeading({
  label,
  title,
  id,
  children,
}: {
  label: string;
  title: React.ReactNode;
  id: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal as="header" className="max-w-3xl">
      <p className="label">{label}</p>
      <h2
        id={id}
        className="mt-5 font-display text-[clamp(2rem,4.6vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-ink text-balance"
      >
        {title}
      </h2>
      {children && <div className="mt-5 max-w-[58ch] text-lg leading-relaxed text-muted">{children}</div>}
    </Reveal>
  );
}
