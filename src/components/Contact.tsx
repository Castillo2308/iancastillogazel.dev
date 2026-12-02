"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, CircleAlert, Copy, Download, FileText, Loader2, Mail, Send } from "lucide-react";
import { track } from "@vercel/analytics";
import { TrackedLink } from "./TrackedLink";
import { useState } from "react";
import { profile, type Content } from "@/content";
import { BrandIcon, LinkedInIcon } from "./icons";
import { Reveal, SplitHeading } from "./Reveal";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

export type ContactContent = Pick<Content, "contact" | "ui" | "lang">;

export function Contact({ c }: { c: ContactContent }) {
  const t = c.contact;
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  function openMail(data: Record<string, string>) {
    const subject = encodeURIComponent(`${t.mailSubject}: ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("mailto");
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setError("");

    if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
      setError(t.errRequired);
      setStatus("error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setError(t.errEmail);
      setStatus("error");
      return;
    }

    // Honeypot: los bots rellenan el campo oculto; se simula el envío sin mandar nada.
    if (data.company?.trim()) {
      setStatus("sent");
      form.reset();
      return;
    }

    setStatus("sending");
    try {
      // FormSubmit recibe el mensaje desde el navegador del visitante y lo reenvía al correo.
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          message: data.message.trim(),
          _subject: `${t.mailSubject}: ${data.name.trim()}`,
          _replyto: data.email.trim(),
          _template: "table",
          _captcha: "false",
        }),
      });
      const j = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (res.ok && String(j.success) === "true") {
        track("contact_submit", { lang: c.lang });
        setStatus("sent");
        form.reset();
        return;
      }
      // Sin entrega confirmada: se abre la app de correo con el mensaje listo para no perderlo.
      openMail(data);
    } catch {
      setError(t.errNetwork);
      setStatus("error");
    }
  }

  const links = [
    {
      label: "LinkedIn",
      value: `in/${profile.linkedinHandle}`,
      href: profile.linkedin,
      icon: <LinkedInIcon className="size-5" />,
      color: "text-[#0A66C2] dark:text-[#4A9AEA]",
    },
    { label: "GitHub", value: `github.com/${profile.githubHandle}`, href: profile.github, icon: <BrandIcon name="github" className="size-5" />, color: "" },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line py-24 sm:py-32 lg:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 -z-10 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(56_189_248/0.10),transparent_65%)]"
      />
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <Reveal y={12}>
            <p className="label">{t.label}</p>
          </Reveal>
          <SplitHeading
            id="contact-title"
            text={t.title}
            className="mt-5 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1] tracking-[-0.04em] text-ink"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-muted">{t.intro}</p>
            <p className="mt-5 flex max-w-[52ch] items-start gap-2.5 rounded-xl border border-ok/30 bg-ok/[0.07] px-4 py-2.5 text-sm font-medium leading-relaxed text-ok">
              <span className="mt-[0.45em] size-2 shrink-0 rounded-full bg-ok" aria-hidden />
              {t.availability}
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 border-t border-line">
            <div className="flex items-center justify-between gap-4 border-b border-line py-5">
              <a href={`mailto:${profile.email}`} className="group flex min-w-0 items-center gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface text-accent">
                  <Mail className="size-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted">{t.emailLabel}</span>
                  <span className="link-underline block truncate font-medium text-ink">{profile.email}</span>
                </span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="press inline-flex h-9 shrink-0 items-center gap-2 rounded-full border border-line-strong px-3.5 text-sm text-ink-soft transition-colors hover:text-ink"
                aria-label={copied ? t.copiedAria : t.copyAria}
              >
                {copied ? <Check className="size-4 text-ok" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                <span className="hidden sm:inline">{copied ? t.copied : t.copy}</span>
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
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface ${l.color || "text-ink"}`}>
                    {l.icon}
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{l.label}</span>
                    <span className="link-underline font-medium text-ink">{l.value}</span>
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="size-5 text-muted transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
                <span className="sr-only">({c.ui.newTab})</span>
              </a>
            ))}
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-line bg-surface/50 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-bg text-accent">
                  <FileText className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="font-medium text-ink">{t.cvTitle}</p>
                  <p className="text-sm text-muted">{t.cvText}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {(c.lang === "es" ? (["es", "en"] as const) : (["en", "es"] as const)).map((l, i) => (
                  <TrackedLink
                    key={l}
                    event="cv_download"
                    data={{ lang: l, from: "contact" }}
                    href={profile.cv[l]}
                    download
                    hrefLang={l}
                    className={`press inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${
                      i === 0
                        ? "bg-accent-bright text-accent-ink hover:bg-[#5ccbfa]"
                        : "border border-line-strong text-ink hover:bg-ink/[0.04]"
                    }`}
                  >
                    <Download className="size-4" aria-hidden />
                    {l.toUpperCase()}
                    <span className="sr-only"> (PDF)</span>
                  </TrackedLink>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="lg:col-span-5 lg:col-start-8">
          <form
            onSubmit={onSubmit}
            noValidate
            className="relative rounded-[24px] border border-line-strong bg-surface/60 p-6 shadow-[0_30px_80px_-50px_rgb(2_8_23/0.5)] sm:p-8"
            aria-describedby="form-status"
          >
            <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-ink">{t.formTitle}</h3>
            <div className="mt-6 grid gap-5">
              <Field label={t.name} name="name" autoComplete="name" placeholder={t.namePh} />
              <Field label={t.email} name="email" type="email" autoComplete="email" placeholder={t.emailPh} />
              <Field label={t.message} name="message" textarea placeholder={t.messagePh} />
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Company
                  <input tabIndex={-1} name="company" autoComplete="off" />
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="press mt-7 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-accent-bright text-[15px] font-semibold text-accent-ink transition-[background-color,box-shadow] duration-200 hover:bg-[#5ccbfa] hover:shadow-[0_10px_28px_-12px_rgb(56_189_248/0.8)] disabled:opacity-70"
            >
              {status === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
              {status === "sending" ? t.sending : t.send}
            </button>

            <div id="form-status" role="status" aria-live="polite" className="min-h-6">
              <AnimatePresence mode="wait">
                {status === "sent" && <StatusLine key="s" tone="ok" text={t.sent} />}
                {status === "mailto" && <StatusLine key="m" tone="ok" text={t.mailto} />}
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
      className={`mt-4 flex items-start gap-2 text-sm ${tone === "ok" ? "text-ok" : "text-red-600 dark:text-red-400"}`}
    >
      {tone === "ok" ? <Check className="mt-0.5 size-4 shrink-0" aria-hidden /> : <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />}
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
    "mt-2 block w-full rounded-xl border border-line-strong bg-bg px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 outline-none transition-[border-color,box-shadow] duration-200 focus:border-accent-bright focus:ring-4 focus:ring-accent-bright/15";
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
