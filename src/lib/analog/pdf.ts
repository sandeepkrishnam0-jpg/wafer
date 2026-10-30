/** Text-only PDF. Helvetica, no images. Enough for a lab notebook download. */

function pdfSafe(s: string): string {
  return s
    .replace(/µ/g, "u")
    .replace(/Ω/g, "ohm")
    .replace(/σ/g, "sigma")
    .replace(/Δ/g, "d")
    .replace(/β/g, "beta")
    .replace(/≈/g, "~")
    .replace(/—/g, "-")
    .replace(/–/g, "-")
    .replace(/’/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[^\x20-\x7E]/g, "?");
}

function escapePdf(s: string): string {
  return pdfSafe(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrap(text: string, width: number): string[] {
  const clean = pdfSafe(text).replace(/\s+/g, " ").trim();
  if (!clean) return [""];
  const words = clean.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length > width && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = next;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

export function notebookPdf(paragraphs: string[]): Uint8Array {
  const lines: string[] = [];
  for (const p of paragraphs) {
    for (const line of wrap(p, 88)) lines.push(line);
    lines.push("");
  }
  if (lines.length === 0) lines.push("(empty)");

  const perPage = 46;
  const pages: string[][] = [];
  for (let i = 0; i < lines.length; i += perPage) pages.push(lines.slice(i, i + perPage));

  const objects: string[] = [];
  const pageIds: number[] = [];
  let next = 3;
  const fontId = 3 + pages.length * 2;
  for (let p = 0; p < pages.length; p++) {
    const pageId = next++;
    const contentId = next++;
    pageIds.push(pageId);
    const body = pages[p]!;
    const cmds = ["BT", "/F1 10 Tf", "54 750 Td", "12 TL"];
    body.forEach((line, i) => {
      if (i === 0) cmds.push(`(${escapePdf(line)}) Tj`);
      else cmds.push(`T* (${escapePdf(line)}) Tj`);
    });
    cmds.push("ET");
    const stream = cmds.join("\n");
    objects[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents ${contentId} 0 R /Resources << /Font << /F1 ${fontId} 0 R >> >> >>`;
    objects[contentId] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
  }
  objects[fontId] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pages.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  const count = fontId;
  for (let id = 1; id <= count; id++) {
    offsets[id] = pdf.length;
    pdf += `${id} 0 obj\n${objects[id]}\nendobj\n`;
  }
  const xref = pdf.length;
  pdf += `xref\n0 ${count + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let id = 1; id <= count; id++) {
    pdf += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${count + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new TextEncoder().encode(pdf);
}
