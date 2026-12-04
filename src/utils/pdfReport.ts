export interface PdfDocumentMetaItem {
  label: string;
  value: string;
}

export interface PdfDocumentSection {
  heading: string;
  body: string;
  tone?: 'default' | 'green' | 'amber';
}

export interface PdfDocumentOptions {
  fileName: string;
  title: string;
  subtitle: string;
  badge?: { text: string; tone?: 'green' | 'amber' | 'red' };
  meta: PdfDocumentMetaItem[];
  sections: PdfDocumentSection[];
  footerNote?: string;
}

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = (text || '').split(/\r?\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push('');
      continue;
    }
    const words = trimmed.split(/\s+/);
    let currentLine = '';

    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        currentLine = candidate;
      } else {
        if (currentLine) lines.push(currentLine);
        currentLine = word;
      }
    }
    if (currentLine) lines.push(currentLine);
  }
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function buildPdfFromJpeg(
  jpegBytes: Uint8Array,
  imgWidth: number,
  imgHeight: number
): Uint8Array<ArrayBuffer> {
  const enc = new TextEncoder();
  // A4 portrait dimensions in PDF points (72 dpi)
  const pageWidthPt = 595.28;
  const pageHeightPt = 841.89;
  const contentCmd = `q\n${pageWidthPt.toFixed(2)} 0 0 ${pageHeightPt.toFixed(2)} 0 0 cm\n/Im0 Do\nQ\n`;
  const contentBytes = enc.encode(contentCmd);

  const chunks: Uint8Array[] = [];
  const offsets: number[] = [];
  let cursor = 0;

  const pushStr = (str: string) => {
    const bytes = enc.encode(str);
    chunks.push(bytes);
    cursor += bytes.length;
  };
  const pushBytes = (bytes: Uint8Array) => {
    chunks.push(bytes);
    cursor += bytes.length;
  };

  pushStr('%PDF-1.4\n');
  pushBytes(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  // 1: Catalog
  offsets.push(cursor);
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // 2: Pages
  offsets.push(cursor);
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  // 3: Page
  offsets.push(cursor);
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 4 0 R >> >> /MediaBox [0 0 ${pageWidthPt.toFixed(2)} ${pageHeightPt.toFixed(2)}] /Contents 5 0 R >>\nendobj\n`
  );

  // 4: Image XObject
  offsets.push(cursor);
  pushStr(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgWidth} /Height ${imgHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushStr('\nendstream\nendobj\n');

  // 5: Content stream
  offsets.push(cursor);
  pushStr(`5 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
  pushBytes(contentBytes);
  pushStr('endstream\nendobj\n');

  // Cross-reference table
  const xrefStart = cursor;
  pushStr(`xref\n0 ${offsets.length + 1}\n`);
  pushStr('0000000000 65535 f \n');
  for (const off of offsets) {
    pushStr(`${String(off).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(
    `trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`
  );

  const totalLen = chunks.reduce((sum, c) => sum + c.length, 0);
  const out = new Uint8Array(new ArrayBuffer(totalLen));
  let pos = 0;
  for (const c of chunks) {
    out.set(c, pos);
    pos += c.length;
  }
  return out;
}

export function downloadStructuredPdfDocument(options: PdfDocumentOptions): void {
  const W = 1240;
  const H = 1754;
  const margin = 76;
  const contentW = W - margin * 2;
  const fontStack = '"Plus Jakarta Sans", "Noto Sans Devanagari", "Noto Sans Oriya", Arial, sans-serif';

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Clean white A4 document paper
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);

  // Subtle document page frame
  ctx.strokeStyle = '#dce6de';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  // Top Deep Forest Green Letterhead Band
  ctx.fillStyle = '#1b4332';
  drawRoundedRect(ctx, margin, 64, contentW, 134, 20);
  ctx.fill();

  ctx.fillStyle = '#fbbf24';
  ctx.font = `700 20px ${fontStack}`;
  ctx.fillText('KISAN ALERT 360°  ·  OFFICIAL FARM ADVISORY DOCUMENT', margin + 36, 112);

  ctx.fillStyle = '#ffffff';
  ctx.font = `800 34px ${fontStack}`;
  ctx.fillText(options.title, margin + 36, 158);

  ctx.fillStyle = '#d1fae5';
  ctx.font = `500 20px ${fontStack}`;
  ctx.fillText(options.subtitle, margin + 36, 184);

  let y = 232;

  // Optional Risk / Status Badge row
  if (options.badge) {
    const toneColors =
      options.badge.tone === 'red'
        ? { bg: '#fef2f2', border: '#fca5a5', text: '#b91c1c' }
        : options.badge.tone === 'amber'
          ? { bg: '#fffbeb', border: '#fcd34d', text: '#b45309' }
          : { bg: '#ecfdf5', border: '#86efac', text: '#166534' };

    ctx.font = `800 22px ${fontStack}`;
    const pillW = Math.min(contentW, ctx.measureText(options.badge.text).width + 52);
    ctx.fillStyle = toneColors.bg;
    drawRoundedRect(ctx, margin, y, pillW, 48, 24);
    ctx.fill();
    ctx.strokeStyle = toneColors.border;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = toneColors.text;
    ctx.fillText(options.badge.text, margin + 26, y + 32);
    y += 74;
  }

  // 2-Column Metadata Summary Box (Soft Sage)
  if (options.meta.length > 0) {
    const rows = Math.ceil(options.meta.length / 2);
    const metaBoxH = 34 + rows * 68;
    ctx.fillStyle = '#f4f7f4';
    drawRoundedRect(ctx, margin, y, contentW, metaBoxH, 16);
    ctx.fill();
    ctx.strokeStyle = '#c2d1c5';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const colW = (contentW - 64) / 2;
    options.meta.forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const itemX = margin + 30 + col * (colW + 16);
      const itemY = y + 42 + row * 68;

      ctx.fillStyle = '#5b6f61';
      ctx.font = `700 17px ${fontStack}`;
      ctx.fillText(item.label.toUpperCase(), itemX, itemY);

      ctx.fillStyle = '#142218';
      ctx.font = `700 23px ${fontStack}`;
      const valLines = wrapCanvasLines(ctx, item.value || '-', colW);
      ctx.fillText(valLines[0] || '-', itemX, itemY + 28);
    });

    y += metaBoxH + 34;
  }

  // Document Sections
  for (const sec of options.sections) {
    if (y > H - 170) break;

    const palette =
      sec.tone === 'amber'
        ? { bg: '#fffbeb', border: '#fde68a', title: '#b45309' }
        : sec.tone === 'green'
          ? { bg: '#ecf2ed', border: '#b7d9c2', title: '#1b4332' }
          : { bg: '#ffffff', border: '#dce6de', title: '#1b4332' };

    ctx.font = `400 22px ${fontStack}`;
    const bodyLines = wrapCanvasLines(ctx, sec.body, contentW - 60);
    const lineHeight = 33;
    const blockH = Math.max(106, 62 + bodyLines.length * lineHeight + 22);

    ctx.fillStyle = palette.bg;
    drawRoundedRect(ctx, margin, y, contentW, blockH, 16);
    ctx.fill();
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Accent left strip
    ctx.fillStyle = palette.title;
    drawRoundedRect(ctx, margin, y + 14, 6, blockH - 28, 3);
    ctx.fill();

    // Section title
    ctx.fillStyle = palette.title;
    ctx.font = `800 21px ${fontStack}`;
    ctx.fillText(sec.heading, margin + 28, y + 42);

    // Body text
    ctx.fillStyle = '#142218';
    ctx.font = `500 21px ${fontStack}`;
    bodyLines.forEach((line, i) => {
      ctx.fillText(line, margin + 28, y + 80 + i * lineHeight);
    });

    y += blockH + 22;
  }

  // Footer
  const footerY = H - 108;
  ctx.strokeStyle = '#dce6de';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(margin, footerY);
  ctx.lineTo(W - margin, footerY);
  ctx.stroke();

  ctx.fillStyle = '#5b6f61';
  ctx.font = `600 18px ${fontStack}`;
  const note =
    options.footerNote ||
    'Prepared by Kisan Alert 360° · Share this document with your local KVK officer or Farmer Producer Organization (FPO).';
  const footerLines = wrapCanvasLines(ctx, note, contentW);
  footerLines.slice(0, 2).forEach((ln, idx) => {
    ctx.fillText(ln, margin, footerY + 34 + idx * 24);
  });

  // Encode canvas to binary JPEG -> PDF
  const dataUrl = canvas.toDataURL('image/jpeg', 0.94);
  const base64 = dataUrl.split(',')[1];
  const binaryStr = atob(base64);
  const jpegBytes = new Uint8Array(binaryStr.length);
  for (let i = 0; i < binaryStr.length; i++) {
    jpegBytes[i] = binaryStr.charCodeAt(i);
  }

  const pdfBytes = buildPdfFromJpeg(jpegBytes, W, H);
  const pdfBlob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(pdfBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = options.fileName.endsWith('.pdf') ? options.fileName : `${options.fileName}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
