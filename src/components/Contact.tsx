"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Loader2, Mail, Send } from "lucide-react";
import { useState } from "react";
import { site } from "@/data/site";
import { BrandIcon, LinkedInIcon } from "./icons";
import { Reveal } from "./Reveal";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setError("");

    if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
      setError("Completa tu nombre, tu correo y el mensaje.");
      setStatus("error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setError("Escribe un correo válido, por ejemplo nombre@empresa.com.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (res.status === 501) {
        // No email service configured on the server: hand off to the visitor's mail app.
        const subject = encodeURIComponent(`Contacto desde el portafolio: ${data.name}`);
        const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
        setStatus("mailto");
        return;
      }
      const j = (await res.json().catch(() => ({}))) as { error?: string };
      setError(j.error ?? "No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme directamente al correo.");
      setStatus("error");
    } catch {
      setError("No se pudo enviar el mensaje porque falló la conexión. Inténtalo de nuevo o escríbeme directamente al correo.");
      setStatus("error");
    }
  }

  const links = [
    { label: "GitHub", value: `github.com/${site.githubHandle}`, href: site.github, icon: <BrandIcon name="github" className="size-5" /> },
    ...(site.linkedin
      ? [{ label: "LinkedIn", value: `in/${site.linkedinHandle}`, href: site.linkedin, icon: <LinkedInIcon className="size-5" /> }]
      : []),
  ];

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="relative overflow-hidden border-t border-line py-20 sm:py-28 lg:py-32">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="label">Contacto</p>
            <h2
              id="contacto-title"
              className="mt-5 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1] tracking-[-0.035em] text-ink text-balance"
            >
              Construyamos algo increíble juntos.
            </h2>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-muted">
              Cuéntame sobre tu proyecto, la vacante o tu idea. Respondo todos los mensajes, en español o en inglés.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-10 border-t border-line">
            <div className="flex items-center justify-between gap-4 border-b border-line py-5">
              <a href={`mailto:${site.email}`} className="group flex min-w-0 items-center gap-4">
                <Mail className="size-5 shrink-0 text-accent" aria-hidden />
                <span className="min-w-0">
                  <span className="block text-sm text-muted">Correo</span>
                  <span className="link-underline block truncate font-medium text-ink">{site.email}</span>
                </span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="press inline-flex h-9 shrink-0 items-center gap-2 rounded-full border border-line-strong px-3.5 text-sm text-ink-soft transition-colors hover:text-ink"
                aria-label={copied ? "Correo copiado" : "Copiar dirección de correo"}
              >
                {copied ? <Check className="size-4 text-ok" /> : <Copy className="size-4" />}
                <span className="hidden sm:inline">{copied ? "Copiado" : "Copiar"}</span>
              </button>
            </div>
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border-b border-line py-5"
              >
                <span className="flex items-center gap-4">
                  <span className="text-accent">{l.icon}</span>
                  <span>
                    <span className="block text-sm text-muted">{l.label}</span>
                    <span className="link-underline font-medium text-ink">{l.value}</span>
                  </span>
                </span>
                <ArrowUpRight className="size-5 text-muted transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                <span className="sr-only">(se abre en una pestaña nueva)</span>
              </a>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.12} className="lg:col-span-5 lg:col-start-8">
          <form
            onSubmit={onSubmit}
            noValidate
            className="relative rounded-[20px] border border-line-strong bg-surface/60 p-6 sm:p-8"
            aria-describedby="form-status"
          >
            <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-ink">Envíame un mensaje</h3>
            <div className="mt-6 grid gap-5">
              <Field label="Nombre" name="name" autoComplete="name" placeholder="Tu nombre" />
              <Field label="Correo electrónico" name="email" type="email" autoComplete="email" placeholder="nombre@empresa.com" />
              <Field label="Mensaje" name="message" textarea placeholder="¿En qué puedo ayudarte?" />
              {/* honeypot */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Empresa
                  <input tabIndex={-1} name="company" autoComplete="off" />
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="press mt-7 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-accent-bright text-[15px] font-semibold text-accent-ink transition-colors duration-200 hover:bg-[#5ccbfa] disabled:opacity-70"
            >
              {status === "sending" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
              {status === "sending" ? "Enviando…" : "Enviar mensaje"}
            </button>

            <div id="form-status" role="status" aria-live="polite" className="min-h-6">
              <AnimatePresence mode="wait">
                {status === "sent" && <StatusLine key="s" tone="ok" text="Mensaje enviado. Te responderé pronto." />}
                {status === "mailto" && (
                  <StatusLine key="m" tone="ok" text="Se abrió tu aplicación de correo con el mensaje listo. Pulsa enviar allí para terminar." />
                )}
                {status === "error" && <StatusLine key="e" tone="err" text={error} />}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function StatusLine({ text, tone }: { text: string; tone: "ok" | "err" }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className={`mt-4 text-sm ${tone === "ok" ? "text-ok" : "text-red-500 dark:text-red-400"}`}
    >
      {text}
    </motion.p>
  );
}

function Field({
  label,
  name,
  type = "text",
  textarea,
  autoComplete,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  autoComplete?: string;
  placeholder?: string;
}) {
  const cls =
    "mt-2 block w-full rounded-xl border border-line-strong bg-bg px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 transition-[border-color,box-shadow] duration-200 outline-none focus:border-accent-bright focus:ring-4 focus:ring-accent-bright/15";
  return (
    <label className="block text-sm font-medium text-ink-soft">
      {label}
      {textarea ? (
        <textarea name={name} required rows={5} maxLength={4000} placeholder={placeholder} className={`${cls} resize-y`} />
      ) : (
        <input name={name} type={type} required maxLength={200} autoComplete={autoComplete} placeholder={placeholder} className={cls} />
      )}
    </label>
  );
}
