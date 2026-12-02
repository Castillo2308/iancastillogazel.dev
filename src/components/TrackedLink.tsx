"use client";

import { track } from "@vercel/analytics";

/** Enlace normal que registra un evento en Vercel Web Analytics al hacer clic. */
export function TrackedLink({
  event,
  data,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { event: string; data?: Record<string, string> }) {
  return <a {...props} onClick={() => track(event, data)} />;
}
