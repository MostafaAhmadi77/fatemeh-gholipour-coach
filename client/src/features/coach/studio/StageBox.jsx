// Lazy 3D stage with a placeholder while three.js downloads.
import { Suspense } from 'react';
import { Stage3D } from '@/features/three';

export function StageBox(props) {
  return (
    <Suspense
      fallback={<div className="bg-surface min-h-[420px] rounded-[22px] lg:min-h-[560px]" />}
    >
      <Stage3D className="min-h-[420px] lg:sticky lg:top-4 lg:min-h-[560px]" {...props} />
    </Suspense>
  );
}
