import { jsPDF } from 'jspdf';

export function exportTextAsPdf(title: string, lines: string[], filename: string) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const margin = 48;
  const pageWidth = doc.internal.pageSize.getWidth();
  const maxWidth = pageWidth - margin * 2;
  let y = margin;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(title, margin, y);
  y += 28;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);

  for (const line of lines) {
    if (!line.trim()) {
      y += 10;
      continue;
    }

    const wrapped = doc.splitTextToSize(line, maxWidth) as string[];

    for (const part of wrapped) {
      if (y > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        y = margin;
      }
      doc.text(part, margin, y);
      y += 16;
    }
  }

  doc.save(filename);
}
