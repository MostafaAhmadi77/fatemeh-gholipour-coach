// Shrinks a photo in the browser before upload: longest side ≤ 1024px, JPEG ~0.8 → data URL.
const MAX_SIDE = 1024;
const QUALITY = 0.8;

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('این فایل عکس قابل خواندن نیست'));
    };
    image.src = url;
  });
}

/** File → "data:image/jpeg;base64,…" (≈100–250 KB). */
export async function compressImage(file) {
  if (!file.type.startsWith('image/')) throw new Error('فقط فایل عکس قابل قبول است');
  const image = await loadImage(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(image.naturalWidth * scale);
  canvas.height = Math.round(image.naturalHeight * scale);
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff'; // transparent PNGs get a white background
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', QUALITY);
}
