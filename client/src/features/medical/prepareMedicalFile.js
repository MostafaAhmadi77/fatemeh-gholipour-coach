// Turns a chosen file into an upload-ready data URL: images are shrunk (≤1800px JPEG, numbers stay
// readable), PDFs are sent as-is if ≤ 3 MB. Vercel caps a request body at 4.5 MB (base64 adds ~33%).
import { compressImage } from '@/features/assistant/compressImage';

export const MAX_PDF_BYTES = 3 * 1024 * 1024;
export const ACCEPT = 'image/jpeg,image/png,image/webp,application/pdf';

const readAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('فایل قابل خواندن نیست'));
    reader.readAsDataURL(file);
  });

export async function prepareMedicalFile(file) {
  if (file.type === 'application/pdf') {
    if (file.size > MAX_PDF_BYTES) throw new Error('حجم PDF باید کمتر از ۳ مگابایت باشد');
    return readAsDataUrl(file);
  }
  if (!file.type.startsWith('image/')) throw new Error('فقط عکس یا PDF قابل قبول است');
  let dataUrl = await compressImage(file, { maxSide: 1800, quality: 0.85 });
  if (dataUrl.length > 4_000_000)
    dataUrl = await compressImage(file, { maxSide: 1400, quality: 0.75 });
  return dataUrl;
}

/** Opens a stored test (data URL) in a new tab — via a blob URL, since browsers block data: tabs. */
export function openDataUrl(dataUrl) {
  const [head, base64] = dataUrl.split(',');
  const mime = head.slice(5, head.indexOf(';'));
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], { type: mime }));
  window.open(url, '_blank', 'noopener');
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
