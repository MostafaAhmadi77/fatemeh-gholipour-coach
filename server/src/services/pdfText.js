// Text extraction from an uploaded PDF (lab reports) so the AI can read it. Uses unpdf (a serverless
// build of pdf.js, no worker). Scanned PDFs without a text layer return '' — upload a photo instead.
import { extractText, getDocumentProxy } from 'unpdf';

const MAX_CHARS = 6000; // enough for a few pages of lab values; keeps the prompt small

/** "data:application/pdf;base64,…" -> plain text (trimmed, whitespace collapsed), never throws. */
export async function pdfDataUrlToText(dataUrl) {
  try {
    const bytes = Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64');
    const pdf = await getDocumentProxy(new Uint8Array(bytes));
    const { text } = await extractText(pdf, { mergePages: true });
    return String(text ?? '')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim()
      .slice(0, MAX_CHARS);
  } catch (error) {
    console.warn('pdf text extraction failed:', error.message);
    return '';
  }
}
