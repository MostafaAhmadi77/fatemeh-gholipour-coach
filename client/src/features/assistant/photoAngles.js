// The labelled photo slots of the assistant (server accepts the same angle ids).
export const PHOTO_SLOTS = [
  { angle: 'front', label: 'جلو' },
  { angle: 'back', label: 'پشت' },
  { angle: 'left', label: 'پهلوی چپ' },
  { angle: 'right', label: 'پهلوی راست' },
];
export const MAX_PHOTOS = 6;
export const MAX_EXTRA = MAX_PHOTOS - PHOTO_SLOTS.length;

export const angleLabel = (angle) =>
  PHOTO_SLOTS.find((s) => s.angle === angle)?.label ?? 'عکس اضافه';
