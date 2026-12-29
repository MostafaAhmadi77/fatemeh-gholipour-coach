// Turns the rendered .pdf-doc element into an A4 PDF in the browser:
//   1. html-to-image draws the element with the browser's own renderer (SVG foreignObject, web fonts
//      embedded), so Persian shaping/RTL is exactly what the page shows;
//   2. the tall image is sliced at safe page breaks (pageBreaks.js) and placed on A4 pages with jsPDF;
//   3. page numbers are added (Latin digits — jsPDF text can't shape Persian).
// Text in the PDF is an image (not selectable). On any failure it falls back to window.print().
import { computePageCuts } from './pageBreaks';

const PAGE = { width: 210, height: 297, top: 10, bottom: 12 }; // mm
const MAX_CANVAS_PX = 15000; // Chrome/Safari canvas height limit is ~16k px

export async function downloadPdf(element, fileName) {
  try {
    await document.fonts?.ready;
    const [{ toCanvas }, { jsPDF }] = await Promise.all([import('html-to-image'), import('jspdf')]);
    const widthPx = element.offsetWidth;
    const pxPerMm = widthPx / PAGE.width;
    const ratio = Math.min(2, MAX_CANVAS_PX / element.scrollHeight);
    const canvas = await toCanvas(element, {
      pixelRatio: ratio,
      backgroundColor: '#ffffff',
      width: widthPx,
      style: { margin: '0' }, // the preview centers the sheet with auto margins
    });

    const scale = canvas.height / ratio / element.scrollHeight;
    const cuts = computePageCuts(element, (PAGE.height - PAGE.top - PAGE.bottom) * pxPerMm, scale);
    const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
    const pages = cuts.length - 1;
    for (let i = 0; i < pages; i++) {
      const sliceHeight = cuts[i + 1] - cuts[i];
      const slice = document.createElement('canvas');
      slice.width = canvas.width;
      slice.height = Math.round(sliceHeight * ratio);
      slice.getContext('2d').drawImage(canvas, 0, -Math.round(cuts[i] * ratio));
      if (i > 0) pdf.addPage();
      const image = slice.toDataURL('image/jpeg', 0.92);
      pdf.addImage(image, 'JPEG', 0, PAGE.top, PAGE.width, sliceHeight / pxPerMm);
      pdf.setFontSize(8);
      pdf.setTextColor(95, 116, 121);
      pdf.text(`${i + 1} / ${pages}`, PAGE.width / 2, PAGE.height - 6, { align: 'center' });
      pdf.setDrawColor(140, 187, 149);
      pdf.setLineWidth(0.4);
      pdf.line(PAGE.width / 2 - 10, PAGE.height - 9.5, PAGE.width / 2 + 10, PAGE.height - 9.5);
    }
    pdf.save(fileName);
    return true;
  } catch (error) {
    console.error('PDF export failed, falling back to print:', error);
    window.print();
    return false;
  }
}
