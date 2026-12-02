import { NextResponse } from "next/server";
import { profile } from "@/content";

/**
 * Endpoint del formulario de contacto.
 * - Con RESEND_API_KEY envía por Resend (CONTACT_FROM opcional, remitente verificado).
 * - Si no, envía por FormSubmit (https://formsubmit.co) al correo de destino. La primera vez
 *   FormSubmit manda un correo de activación a esa dirección; tras activarlo, los mensajes llegan directo.
 * Destino: CONTACT_TO o el correo del perfil. Si la entrega falla, el cliente abre la app de correo.
 */
export const runtime = "nodejs";

const msgs = {
  es: {
    invalid: "Solicitud no válida.",
    required: "Completa tu nombre, tu correo y el mensaje.",
    email: "Escribe un correo válido, por ejemplo nombre@empresa.com.",
    rate: "Enviaste demasiados mensajes en poco tiempo. Inténtalo de nuevo en unos minutos.",
    subject: "Nuevo mensaje desde el portafolio",
  },
  en: {
    invalid: "Invalid request.",
    required: "Fill in your name, email and message.",
    email: "Enter a valid email address, like name@company.com.",
    rate: "Too many messages in a short time. Try again in a few minutes.",
    subject: "New message from the portfolio",
  },
};

const hits = new Map<string, { n: number; t: number }>();
function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 10 * 60_000) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n += 1;
  return h.n > 5;
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: msgs.es.invalid }, { status: 400 });
  }
  const t = body.lang === "en" ? msgs.en : msgs.es;

  // Honeypot: los bots rellenan campos ocultos. Se responde como si todo fuera bien.
  if (typeof body.company === "string" && body.company.trim()) return NextResponse.json({ ok: true });

  const name = String(body.name ?? "").trim().slice(0, 200);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const message = String(body.message ?? "").trim().slice(0, 4000);

  if (!name || !email || !message) return NextResponse.json({ error: t.required }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: t.email }, { status: 400 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ error: t.rate }, { status: 429 });

  const to = process.env.CONTACT_TO ?? profile.email;
  const subject = `${t.subject}: ${name}`;

  try {
    if (process.env.RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM ?? "Portafolio <onboarding@resend.dev>",
          to: [to],
          reply_to: email,
          subject,
          text: `${message}\n\n${name} <${email}>`,
          html: `<p>${escape(message).replace(/\n/g, "<br>")}</p><p>${escape(name)} &lt;${escape(email)}&gt;</p>`,
        }),
      });
      if (res.ok) return NextResponse.json({ ok: true });
    } else {
      const origin = req.headers.get("origin") ?? profile.url;
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json", Origin: origin, Referer: `${origin}/` },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: subject,
          _replyto: email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
      if (res.ok && String(data.success) === "true") return NextResponse.json({ ok: true });
      console.error("FormSubmit:", res.status, data.message);
    }
  } catch (err) {
    console.error("Contact delivery failed:", err);
  }

  // Sin entrega confirmada: el cliente abre la app de correo con el mensaje listo.
  return NextResponse.json({ fallback: true }, { status: 502 });
}
