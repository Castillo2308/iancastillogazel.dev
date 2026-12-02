import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getContent, profile } from "@/content";
import { isLang, locales } from "@/i18n";

export const alt = "Ian Castillo Gazel, Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Descarga Inter Tight (TTF) para la imagen; si falla, se usa la fuente por defecto. */
async function loadFont(weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=Inter+Tight:wght@${weight}&display=swap`, {
      headers: { "User-Agent": "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8)" },
    }).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await fetch(url).then((r) => r.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const c = getContent(isLang(lang) ? lang : "es");
  const [bold, medium] = await Promise.all([loadFont(800), loadFont(500)]);
  const fonts = [
    ...(bold ? [{ name: "Inter Tight", data: bold, weight: 800 as const, style: "normal" as const }] : []),
    ...(medium ? [{ name: "Inter Tight", data: medium, weight: 500 as const, style: "normal" as const }] : []),
  ];
  const photo = await readFile(join(process.cwd(), "src/assets/og-portrait.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#080D18", position: "relative", fontFamily: "Inter Tight" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          width={582}
          height={630}
          style={{ position: "absolute", right: 0, top: 0, height: 630, width: 582, objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 582,
            height: 630,
            background: "linear-gradient(to right, #080D18 0%, rgba(8,13,24,0) 35%)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 72px", width: 720 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#38BDF8", fontSize: 26, fontWeight: 700 }}>
            <div style={{ width: 14, height: 44, background: "#38BDF8", borderRadius: 2 }} />
            <div style={{ display: "flex" }}>IC</div>
          </div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 66, fontWeight: 800, color: "#F8FAFC", letterSpacing: -2, lineHeight: 1 }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", marginTop: 10, fontSize: 50, fontWeight: 800, color: "#38BDF8", letterSpacing: -1.5 }}>
            {c.role}
          </div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 25, fontWeight: 500, color: "#94A3B8", lineHeight: 1.4 }}>
            {c.specialties.join(" · ")}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
