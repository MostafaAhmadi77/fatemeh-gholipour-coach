// Modal with the 3D move, its coaching cue, the coach's tuning and viewer options.
import { Suspense, lazy } from 'react';
import { Loader, Modal } from '@/components/ui';
import { VariantNote } from './VariantNote';

const MoveViewer = lazy(() => import('./MoveViewer'));
const ModelControls = lazy(() => import('./ModelControls'));

export function MoveViewerModal({ move, variant, onClose }) {
  return (
    <Modal open={!!move} onClose={onClose} title={move ? `${move.name} · سه‌بعدی` : ''} wide>
      {move && (
        <Suspense fallback={<Loader />}>
          <div className="grid gap-4 md:grid-cols-[1.5fr_1fr]">
            <MoveViewer move={move} variant={variant} className="min-h-[420px]" />
            <div className="flex flex-col gap-3">
              <p className="text-soft text-sm leading-7">{move.cue}</p>
              <VariantNote variant={variant} />
              <ModelControls />
            </div>
          </div>
        </Suspense>
      )}
    </Modal>
  );
}
