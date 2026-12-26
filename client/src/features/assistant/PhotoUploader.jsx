// Step 2: labelled angle photos (front / back / left / right) + up to 2 extra. Compressed before upload.
import { useState } from 'react';
import { useToast } from '@/context/ToastContext';
import { compressImage } from './compressImage';
import { MAX_EXTRA, PHOTO_SLOTS } from './photoAngles';
import { PhotoSlot } from './PhotoSlot';

/** photos: [{ angle, dataUrl }] (extras use angle "extra"). */
export function PhotoUploader({ photos, onChange }) {
  const toast = useToast();
  const [busyKey, setBusyKey] = useState(null);
  const extras = photos.filter((p) => p.angle === 'extra');

  // angle "extra" appends; a labelled angle replaces that slot's photo
  const pickFor = (key, angle) => async (file) => {
    setBusyKey(key);
    try {
      const dataUrl = await compressImage(file);
      const kept = angle === 'extra' ? photos : photos.filter((p) => p.angle !== angle);
      onChange([...kept, { angle, dataUrl }]);
    } catch (error) {
      toast(error.message);
    } finally {
      setBusyKey(null);
    }
  };

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {PHOTO_SLOTS.map((slot) => (
        <PhotoSlot
          key={slot.angle}
          label={slot.label}
          busy={busyKey === slot.angle}
          dataUrl={photos.find((p) => p.angle === slot.angle)?.dataUrl}
          onPick={pickFor(slot.angle, slot.angle)}
          onRemove={() => onChange(photos.filter((p) => p.angle !== slot.angle))}
        />
      ))}
      {extras.map((photo, index) => (
        <PhotoSlot
          key={`extra-${index}`}
          label={`اضافه ${index + 1}`}
          dataUrl={photo.dataUrl}
          onRemove={() => onChange(photos.filter((p) => p !== photo))}
        />
      ))}
      {extras.length < MAX_EXTRA && (
        <PhotoSlot
          label="عکس اضافه"
          busy={busyKey === 'extra'}
          onPick={pickFor('extra', 'extra')}
        />
      )}
    </div>
  );
}
