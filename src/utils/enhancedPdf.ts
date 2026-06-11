import { jsPDF } from 'jspdf';

export type PdfContent =
  | { kind: 'kv'; label: string; value: string }
  | { kind: 'text'; value: string; bold?: boolean }
  | { kind: 'divider' }
  | { kind: 'table'; columns: string[]; rows: string[][] };

export interface PdfSection {
  title: string;
  intro?: string;
  content: PdfContent[];
}

export interface PdfReport {
  appTitle: string;
  sectionTitle: string;
  sectionSubtitle?: string;
  generatedAt: string;
  generatedLabel: string;
  footerText: string;
  accentRgb: [number, number, number];
  sections: PdfSection[];
  filename: string;
}

const MARGIN = 48;
const LINE = 15;
const SECTION_GAP = 18;

function pageHeight(doc: jsPDF): number {
  return doc.internal.pageSize.getHeight();
}

function pageWidth(doc: jsPDF): number {
  return doc.internal.pageSize.getWidth();
}

function contentWidth(doc: jsPDF): number {
  return pageWidth(doc) - MARGIN * 2;
}

function ensureSpace(doc: jsPDF, y: number, needed: number): number {
  if (y + needed > pageHeight(doc) - MARGIN - 20) {
    doc.addPage();
    return MARGIN;
  }
  return y;
}

function drawPageFooter(doc: jsPDF, footerText: string, pageNum: number, totalPages: number) {
  const y = pageHeight(doc) - 28;
  doc.setDrawColor(220, 226, 235);
  doc.line(MARGIN, y - 8, pageWidth(doc) - MARGIN, y - 8);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(130, 140, 155);
  doc.text(footerText, MARGIN, y);
  doc.text(`${pageNum} / ${totalPages}`, pageWidth(doc) - MARGIN, y, { align: 'right' });
}

function drawHeader(doc: jsPDF, report: PdfReport) {
  const width = pageWidth(doc);
  const [r, g, b] = report.accentRgb;

  doc.setFillColor(r, g, b);
  doc.rect(0, 0, width, 78, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(report.appTitle, MARGIN, 34);

  doc.setFontSize(13);
  doc.text(report.sectionTitle, MARGIN, 54);

  if (report.sectionSubtitle) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const wrapped = doc.splitTextToSize(report.sectionSubtitle, contentWidth(doc)) as string[];
    doc.text(wrapped[0] ?? '', MARGIN, 68);
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(235, 240, 248);
  doc.text(`${report.generatedLabel}: ${report.generatedAt}`, width - MARGIN, 24, { align: 'right' });
}

function drawSectionTitle(doc: jsPDF, title: string, y: number, accent: [number, number, number]): number {
  const width = contentWidth(doc);
  y = ensureSpace(doc, y, 34);

  doc.setFillColor(accent[0], accent[1], accent[2]);
  doc.roundedRect(MARGIN, y - 10, width, 22, 3, 3, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text(title, MARGIN + 10, y + 4);

  return y + 24;
}

function drawSectionIntro(doc: jsPDF, intro: string, y: number): number {
  y = ensureSpace(doc, y, LINE * 2);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  doc.setTextColor(95, 105, 120);
  const lines = doc.splitTextToSize(intro, contentWidth(doc)) as string[];
  for (const line of lines) {
    y = ensureSpace(doc, y, LINE);
    doc.text(line, MARGIN, y);
    y += LINE;
  }
  return y + 4;
}

function drawKvRow(doc: jsPDF, label: string, value: string, y: number, shaded: boolean): number {
  const rowHeight = LINE + 6;
  y = ensureSpace(doc, y, rowHeight + 4);
  const width = contentWidth(doc);

  if (shaded) {
    doc.setFillColor(248, 250, 252);
    doc.rect(MARGIN, y - 10, width, rowHeight, 'F');
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(90, 100, 115);
  doc.text(label, MARGIN + 8, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(35, 45, 60);
  const valueLines = doc.splitTextToSize(value, width * 0.58) as string[];
  doc.text(valueLines[0] ?? '', MARGIN + width * 0.4, y);

  return y + rowHeight;
}

function drawTextRow(doc: jsPDF, value: string, y: number, bold = false): number {
  y = ensureSpace(doc, y, LINE);
  doc.setFont('helvetica', bold ? 'bold' : 'normal');
  doc.setFontSize(bold ? 10.5 : 9.5);
  doc.setTextColor(40, 50, 65);
  const lines = doc.splitTextToSize(value, contentWidth(doc)) as string[];
  for (const line of lines) {
    y = ensureSpace(doc, y, LINE);
    doc.text(line, MARGIN + 4, y);
    y += LINE;
  }
  return y;
}

function drawTable(
  doc: jsPDF,
  columns: string[],
  rows: string[][],
  y: number,
  accent: [number, number, number],
): number {
  const width = contentWidth(doc);
  const colWidth = width / columns.length;
  const headerHeight = 20;
  y = ensureSpace(doc, y, headerHeight + LINE);

  doc.setFillColor(accent[0], accent[1], accent[2]);
  doc.rect(MARGIN, y - 12, width, headerHeight, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  columns.forEach((col, i) => {
    doc.text(col, MARGIN + 8 + colWidth * i, y + 2);
  });
  y += headerHeight;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  rows.forEach((row, rowIndex) => {
    y = ensureSpace(doc, y, LINE + 6);
    if (rowIndex % 2 === 0) {
      doc.setFillColor(248, 250, 252);
      doc.rect(MARGIN, y - 11, width, LINE + 6, 'F');
    }
    doc.setTextColor(40, 50, 65);
    row.forEach((cell, i) => {
      const cellLines = doc.splitTextToSize(cell, colWidth - 10) as string[];
      doc.text(cellLines[0] ?? '', MARGIN + 8 + colWidth * i, y);
    });
    y += LINE + 6;
  });

  return y + 6;
}

function renderContent(
  doc: jsPDF,
  content: PdfContent[],
  y: number,
  accent: [number, number, number],
): number {
  let kvIndex = 0;

  for (const item of content) {
    if (item.kind === 'divider') {
      y = ensureSpace(doc, y, 12);
      doc.setDrawColor(220, 226, 235);
      doc.line(MARGIN, y, pageWidth(doc) - MARGIN, y);
      y += 12;
      continue;
    }

    if (item.kind === 'kv') {
      y = drawKvRow(doc, item.label, item.value, y, kvIndex % 2 === 0);
      kvIndex += 1;
      continue;
    }

    if (item.kind === 'text') {
      y = drawTextRow(doc, item.value, y, item.bold);
      continue;
    }

    if (item.kind === 'table') {
      y = drawTable(doc, item.columns, item.rows, y, accent);
    }
  }

  return y;
}

export function exportPdfReport(report: PdfReport) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  drawHeader(doc, report);

  let y = 96;

  for (const section of report.sections) {
    y = ensureSpace(doc, y, 40);
    y = drawSectionTitle(doc, section.title, y, report.accentRgb);
    if (section.intro) {
      y = drawSectionIntro(doc, section.intro, y);
    }
    y = renderContent(doc, section.content, y, report.accentRgb);
    y += SECTION_GAP;
  }

  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page += 1) {
    doc.setPage(page);
    drawPageFooter(doc, report.footerText, page, totalPages);
  }

  doc.save(report.filename);
}

/** @deprecated Use exportPdfReport */
export function exportPremiumPdf(options: {
  title: string;
  subtitle?: string;
  sections: { heading: string; lines: string[] }[];
  filename: string;
}) {
  exportPdfReport({
    appTitle: options.title,
    sectionTitle: options.title,
    sectionSubtitle: options.subtitle,
    generatedAt: new Date().toLocaleString(),
    generatedLabel: 'Generated',
    footerText: 'Generated by LifeDate Calculator',
    accentRgb: [30, 58, 95],
    filename: options.filename,
    sections: options.sections.map((section) => ({
      title: section.heading,
      content: section.lines.map((line) => ({ kind: 'text' as const, value: line })),
    })),
  });
}
