"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const ease = [0.23, 1, 0.32, 1] as const;

/**
 * Preferencia de movimiento reducido segura para la hidratación: en el servidor y en el
 * primer render del cliente vale false (mismo HTML); después refleja la preferencia real.
 */
export function useReducedMotionSafe() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!reduce;
}

/** Aparición sutil al entrar en pantalla: subida corta + fundido, una sola vez. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
  y = 22,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "header" | "p" | "section";
  y?: number;
}) {
  const reduce = useReducedMotionSafe();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      // Con movimiento reducido solo hay fundido: el desplazamiento es instantáneo.
      transition={{ duration: 0.75, ease, delay, y: { duration: reduce ? 0 : 0.75, ease, delay } }}
    >
      {children}
    </Comp>
  );
}

/**
 * Título que aparece palabra por palabra desde una máscara (efecto editorial).
 * El texto completo queda en el DOM para lectores de pantalla y buscadores.
 */
export function SplitHeading({
  text,
  id,
  className,
  as = "h2",
}: {
  text: string;
  id?: string;
  className?: string;
  as?: "h2" | "h3";
}) {
  const reduce = useReducedMotionSafe();
  const Tag = as;
  const words = text.split(" ");
  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        className="block"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ staggerChildren: reduce ? 0 : 0.045 }}
      >
        {words.map((w, i) => (
          <span key={i}>
            <span className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]">
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { y: "110%" },
                  show: { y: 0, transition: { duration: reduce ? 0 : 0.8, ease } },
                }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

export function SectionHeading({
  label,
  title,
  id,
  children,
}: {
  label: string;
  title: string;
  id: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="max-w-3xl">
      <Reveal y={12}>
        <p className="label">{label}</p>
      </Reveal>
      <SplitHeading
        id={id}
        text={title}
        className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.035em] text-ink"
      />
      {children && (
        <Reveal delay={0.15} className="mt-5 max-w-[58ch] text-lg leading-relaxed text-muted">
          {children}
        </Reveal>
      )}
    </header>
  );
}
