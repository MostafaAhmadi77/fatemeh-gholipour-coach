// Lazy entry points: three.js (~700 KB) is only downloaded when a 3D view is shown.
import { lazy } from 'react';

export const Stage3D = lazy(() => import('./Stage3D'));
export const MoveViewer = lazy(() => import('./MoveViewer'));
export const ModelControls = lazy(() => import('./ModelControls'));
export { MoveViewerModal } from './MoveViewerModal';
export { VariantNote } from './VariantNote';
export { useModelPrefs } from './useModelPrefs';
export { musclesForMove, musclesFromText } from './muscles';
export * from './poseMath';
