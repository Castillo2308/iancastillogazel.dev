/**
 * Genera el CV en español e inglés:
 *  - PDF (A4, una columna, compatible con ATS) en public/cv/  → se descarga desde el portafolio
 *  - DOCX editable en docs/cv/
 * Uso: npm run cv   (requiere Google Chrome; ruta configurable con CHROME_PATH)
 * El contenido está en cv-data.mjs.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  LevelFormat,
  Packer,
  Paragraph,
  TabStopType,
  TextRun,
} from "docx";
import { contact, cv } from "./cv-data.mjs";

const root = resolve(import.meta.dirname, "../..");
const pdfDir = join(root, "public", "cv");
const docxDir = join(root, "docs", "cv");
mkdirSync(pdfDir, { recursive: true });
mkdirSync(docxDir, { recursive: true });

const ACCENT = "#0B4F8A";
const esc = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    // Rangos como 95–98 o 72 → 93 no se parten entre líneas.
    .replace(/(\d+ ?[–→] ?\d+)/g, '<span style="white-space:nowrap">$1</span>');

/* ---------------------------------- PDF ---------------------------------- */

function html(d) {
  const link = (l) => `<a href="${l.url}">${esc(l.label)}</a>`;
  const entry = (title, date, sub, points) => `
    <div class="entry">
      <div class="row"><h3>${title}</h3><span class="date">${esc(date)}</span></div>
      ${sub ? `<div class="sub">${sub}</div>` : ""}
      ${points?.length ? `<ul>${points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
    </div>`;

  return `<!doctype html><html lang="${d.lang}"><head><meta charset="utf-8">
<title>${esc(d.name)} — CV</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=block" rel="stylesheet">
<style>
@page { size: A4; margin: 9mm 12mm 8mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: Inter, "Segoe UI", Arial, sans-serif; color: #1a1f2b; font-size: 8.45pt; line-height: 1.28; }
a { color: inherit; text-decoration: none; }
header { text-align: center; }
h1 { font-size: 19pt; font-weight: 700; color: #0d1320; line-height: 1.05; }
.title { margin-top: 3pt; font-size: 10.5pt; font-weight: 600; color: ${ACCENT}; }
.contact { margin-top: 4pt; font-size: 8.4pt; color: #3d4658; }
.contact .sep { color: #a3acbb; padding: 0 4pt; }
.contact a { color: ${ACCENT}; }
h2 { margin: 6.5pt 0 3pt; padding-bottom: 2pt; border-bottom: 0.75pt solid #c9d2de; font-size: 9pt; font-weight: 700; text-transform: uppercase; color: ${ACCENT}; }
.summary { text-align: justify; hyphens: auto; color: #262c38; }
.entry { margin-bottom: 3.5pt; break-inside: avoid; }
.row { display: flex; justify-content: space-between; align-items: baseline; gap: 10pt; }
h3 { font-size: 8.9pt; font-weight: 600; color: #0d1320; }
h3 .muted { font-weight: 400; color: #5a6476; }
h3 .inl { font-weight: 400; color: ${ACCENT}; }
.date { font-size: 8.4pt; font-weight: 500; color: #3d4658; white-space: nowrap; font-variant-numeric: tabular-nums; }
.sub { font-size: 8.5pt; color: #3d4658; margin-top: 0.5pt; }
.sub a { color: ${ACCENT}; }
ul { margin-top: 1.5pt; padding-left: 11pt; }
li { margin-bottom: 0.6pt; padding-left: 1pt; }
li::marker { color: #7f8a9c; }
.kv p { margin-bottom: 0.8pt; }
.kv b { font-weight: 600; color: #0d1320; }
</style></head><body>
<header>
  <h1>${esc(d.name)}</h1>
  <div class="title">${esc(d.title)}</div>
  <div class="contact">
    ${esc(contact.location)}<span class="sep">|</span><a href="mailto:${contact.email}">${contact.email}</a><span class="sep">|</span>${esc(contact.phone)}<br>
    ${link(contact.linkedin)}<span class="sep">|</span>${link(contact.github)}<span class="sep">|</span>${link(contact.portfolio)}
  </div>
</header>

<h2>${esc(d.h.summary)}</h2>
<p class="summary">${esc(d.summary)}</p>

<h2>${esc(d.h.experience)}</h2>
${d.experience.map((x) => entry(`${esc(x.org)} <span class="muted">· ${esc(x.place)}</span>`, x.date, esc(x.role), x.points)).join("")}

<h2>${esc(d.h.projects)}</h2>
${d.projects
  .map((p) =>
    entry(
      `${esc(p.name)} <span class="muted">· </span><a class="inl" href="${p.link.url}">${esc(p.link.label)}</a>`,
      p.date,
      "",
      p.points,
    ),
  )
  .join("")}

<h2>${esc(d.h.skills)}</h2>
<div class="kv">${d.skills.map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join("")}</div>

<h2>${esc(d.h.education)}</h2>
${d.education.map((e) => entry(`${esc(e.org)} <span class="muted">· ${esc(e.role)}</span>`, e.date, "")).join("")}

<h2>${esc(d.h.certs)}</h2>
<div class="kv">${d.certs.map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join("")}</div>

<h2>${esc(d.h.languages)}</h2>
<p>${esc(d.languages)}</p>
</body></html>`;
}

const chrome =
  process.env.CHROME_PATH ??
  ["C:/Program Files/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find(
    (p) => existsSync(p),
  );
if (!chrome) throw new Error("Chrome not found. Set CHROME_PATH.");

/* ---------------------------------- DOCX --------------------------------- */

const FONT = "Calibri";
const ACC = ACCENT.slice(1);
const PAGE_W = 11906; // A4 en twips
const MARGIN_X = 680; // 12 mm
const RIGHT_TAB = PAGE_W - MARGIN_X * 2;
const sz = (pt) => Math.round(pt * 2);

const run = (text, o = {}) => new TextRun({ text, font: FONT, size: sz(o.size ?? 9), bold: o.bold, italics: o.italics, color: o.color ?? "1A1F2B" });
const hyper = (l, size = 9) =>
  new ExternalHyperlink({ link: l.url, children: [new TextRun({ text: l.label, font: FONT, size: sz(size), color: ACC, style: "Hyperlink" })] });

function heading(text) {
  return new Paragraph({
    spacing: { before: 130, after: 50 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "C9D2DE", space: 2 } },
    children: [new TextRun({ text: text.toUpperCase(), font: FONT, size: sz(9.5), bold: true, color: ACC })],
  });
}

function entryRow(title, muted, date) {
  return new Paragraph({
    spacing: { before: 50, after: 0 },
    keepNext: true,
    tabStops: [{ type: TabStopType.RIGHT, position: RIGHT_TAB }],
    children: [run(title, { bold: true, size: 9.5 }), ...(muted ? [run(` · ${muted}`, { color: "5A6476" })] : []), run(`\t${date}`, { size: 9, color: "3D4658" })],
  });
}

function projectRow(p) {
  return new Paragraph({
    spacing: { before: 50, after: 0 },
    keepNext: true,
    tabStops: [{ type: TabStopType.RIGHT, position: RIGHT_TAB }],
    children: [run(p.name, { bold: true, size: 9.5 }), run(" · ", { color: "5A6476" }), hyper(p.link, 9), run(`\t${p.date}`, { size: 9, color: "3D4658" })],
  });
}

const subLine = (children) => new Paragraph({ spacing: { after: 20 }, keepNext: true, children });
const bullet = (text) => new Paragraph({ numbering: { reference: "dots", level: 0 }, spacing: { after: 10 }, children: [run(text)] });
const kv = (k, v) => new Paragraph({ spacing: { after: 10 }, children: [run(`${k}: `, { bold: true }), run(v)] });

function docx(d) {
  const children = [
    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: d.name, font: FONT, size: sz(20), bold: true, color: "0D1320" })] }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 60 },
      children: [new TextRun({ text: d.title, font: FONT, size: sz(11.5), bold: true, color: ACC })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        run(`${contact.location}  |  `, { color: "3D4658" }),
        hyper({ label: contact.email, url: `mailto:${contact.email}` }),
        run(`  |  ${contact.phone}`, { color: "3D4658" }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [hyper(contact.linkedin), run("  |  ", { color: "A3ACBB" }), hyper(contact.github), run("  |  ", { color: "A3ACBB" }), hyper(contact.portfolio)],
    }),

    heading(d.h.summary),
    new Paragraph({ alignment: AlignmentType.JUSTIFIED, children: [run(d.summary)] }),

    heading(d.h.experience),
    ...d.experience.flatMap((x) => [entryRow(x.org, x.place, x.date), subLine([run(x.role, { italics: true, color: "3D4658" })]), ...x.points.map(bullet)]),

    heading(d.h.projects),
    ...d.projects.flatMap((p) => [projectRow(p), ...p.points.map(bullet)]),

    heading(d.h.skills),
    ...d.skills.map(([k, v]) => kv(k, v)),

    heading(d.h.education),
    ...d.education.map((e) => entryRow(e.org, e.role, e.date)),

    heading(d.h.certs),
    ...d.certs.map(([k, v]) => kv(k, v)),

    heading(d.h.languages),
    new Paragraph({ children: [run(d.languages)] }),
  ];

  return new Document({
    creator: d.name,
    title: `${d.name} — CV`,
    description: d.title,
    styles: { default: { document: { run: { font: FONT, size: sz(9) }, paragraph: { spacing: { line: 240 } } } } },
    numbering: {
      config: [
        {
          reference: "dots",
          levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 200 } } } }],
        },
      ],
    },
    sections: [{ properties: { page: { size: { width: PAGE_W, height: 16838 }, margin: { top: 510, bottom: 454, left: MARGIN_X, right: MARGIN_X } } }, children }],
  });
}

/* --------------------------------- Build --------------------------------- */

for (const d of Object.values(cv)) {
  const tmp = join(tmpdir(), `cv-${d.lang}.html`);
  writeFileSync(tmp, html(d), "utf8");
  const pdf = join(pdfDir, `${d.file}.pdf`);
  execFileSync(
    chrome,
    ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=8000", `--print-to-pdf=${pdf}`, pathToFileURL(tmp).href],
    { stdio: "ignore" },
  );
  console.log("✓", pdf);

  const out = join(docxDir, `${d.file}.docx`);
  writeFileSync(out, await Packer.toBuffer(docx(d)));
  console.log("✓", out);
}
