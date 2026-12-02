import { NextResponse } from "next/server";
import { site } from "@/data/site";

/**
 * Contact form endpoint.
 * Sends through Resend (https://resend.com) when RESEND_API_KEY is set.
 * Optional: CONTACT_TO (defaults to the site email), CONTACT_FROM (a sender on a verified Resend domain).
 * Without a key it answers 501 and the form opens the visitor's email app instead.
 */
export const runtime = "nodejs";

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
    return NextResponse.json({ error: "Solicitud no válida." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (typeof body.company === "string" && body.company.trim()) return NextResponse.json({ ok: true });

  const name = String(body.name ?? "").trim().slice(0, 200);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const message = String(body.message ?? "").trim().slice(0, 4000);

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Completa tu nombre, tu correo y el mensaje." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Escribe un correo válido, por ejemplo nombre@empresa.com." }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return NextResponse.json({ error: "Enviaste demasiados mensajes en poco tiempo. Inténtalo de nuevo en unos minutos." }, { status: 429 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "El servicio de correo no está configurado." }, { status: 501 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? site.email],
      reply_to: email,
      subject: `Contacto desde el portafolio: ${name}`,
      text: `${message}\n\n${name} <${email}>`,
      html: `<p>${escape(message).replace(/\n/g, "<br>")}</p><p>${escape(name)} &lt;${escape(email)}&gt;</p>`,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme directamente al correo." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
