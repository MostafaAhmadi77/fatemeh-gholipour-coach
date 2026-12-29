// The 3D stage: canvas + orbit controls + environment + animated figure + text overlays.
// Usage: <Stage3D move={move} variant={variant} prefs={prefs} muscles={…} />   (plays a move)
//        <Stage3D clip={clip} pose={pose} … />                                  (Pose Studio)
import { useCallback, useMemo, useState } from 'react';
import { OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { cn } from '@/utils/cn';
import { toPersianDigits } from '@/utils/digits';
import { AnimatedFigure } from './AnimatedFigure';
import { CameraAim } from './CameraAim';
import { MUSCLE_LABELS } from './muscles';
import { DEG } from './poseMath';
import { applyVariant } from './rig/clip';
import { clipForMove } from './rig/moveClip';
import { StageEnvironment } from './StageEnvironment';

const DEFAULT_VIEW = { az: 40, el: 12 };

function browserSupportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function Stage3D({
  view = DEFAULT_VIEW,
  viewRef,
  className,
  showReadout = true,
  hint = true,
  move,
  variant,
  clip: givenClip,
  children,
  ...figureProps
}) {
  const [readout, setReadout] = useState(null);
  const [humanoidState, setHumanoidState] = useState('loading');
  const [framing, setFraming] = useState(null);
  const hasWebGL = useMemo(browserSupportsWebGL, []);
  const clip = useMemo(
    () => givenClip ?? applyVariant(clipForMove(move), variant),
    [givenClip, move, variant],
  );
  // re-aim the camera only when the body's size really changes (not on every slider move)
  const handleFraming = useCallback(
    (next) =>
      setFraming((current) =>
        current &&
        Math.abs(current.height - next.height) < 0.35 &&
        Math.abs(current.span - next.span) < 0.5
          ? current
          : next,
      ),
    [],
  );

  if (!hasWebGL) {
    return (
      <div
        className={cn(
          'bg-surface text-mute grid min-h-[360px] place-items-center rounded-[22px] p-6 text-center text-sm',
          className,
        )}
      >
        مرورگر شما WebGL را پشتیبانی نمی‌کند؛ نمایش سه‌بعدی ممکن نیست.
      </div>
    );
  }

  const { prefs, muscles } = figureProps;
  const realistic = prefs.mode === 'real';
  const shownMuscles = realistic && prefs.muscles && muscles ? Object.keys(muscles) : [];

  return (
    <div
      className={cn(
        'relative min-h-[380px] overflow-hidden rounded-[22px] bg-[radial-gradient(ellipse_at_50%_30%,#1C4148,#07222A)]',
        className,
      )}
      dir="ltr"
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ fov: 38, near: 0.05, far: 50 }}
        className="!absolute inset-0 cursor-grab"
      >
        <OrbitControls
          makeDefault
          enablePan={false}
          enableDamping
          minDistance={1.6}
          maxDistance={7}
          maxPolarAngle={88 * DEG}
        />
        <CameraAim view={view} viewRef={viewRef} framing={framing} />
        <StageEnvironment />
        <AnimatedFigure
          {...figureProps}
          clip={clip}
          onFraming={handleFraming}
          onReadout={showReadout ? setReadout : undefined}
          onHumanoidState={setHumanoidState}
        />
      </Canvas>

      {hint && (
        <div
          className="bg-ink/75 text-mute pointer-events-none absolute right-2.5 top-2.5 rounded-lg px-2.5 py-1 text-[11px]"
          dir="rtl"
        >
          {typeof hint === 'string' ? hint : 'بکش تا دور حرکت بچرخی · اسکرول برای زوم'}
        </div>
      )}
      {children}

      {realistic && humanoidState !== 'ready' && (
        <div
          className="border-line bg-ink/85 text-sage pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap rounded-full border px-3 py-1 text-[11.5px]"
          dir="rtl"
        >
          {humanoidState === 'failed'
            ? 'آدمک واقعی بارگذاری نشد؛ مدل ساده نمایش داده می‌شود'
            : 'در حال بارگذاری آدمک واقعی…'}
        </div>
      )}

      {shownMuscles.length > 0 && (
        <div
          className="pointer-events-none absolute right-2.5 top-11 flex flex-col items-end gap-1"
          dir="rtl"
        >
          {shownMuscles.map((key) => (
            <span
              key={key}
              className="border-line bg-ink/80 flex items-center gap-1.5 rounded-lg border px-2 py-0.5 text-[11px]"
            >
              <i
                className="bg-hot h-2.5 w-2.5 rounded-full shadow-[0_0_8px_theme(colors.hot)]"
                style={{ opacity: 0.45 + 0.55 * (muscles[key] ?? 0) }}
              />
              {MUSCLE_LABELS[key]}
            </span>
          ))}
        </div>
      )}

      {showReadout && readout && (
        <div
          className="pointer-events-none absolute bottom-2.5 left-2.5 flex flex-wrap gap-1.5"
          dir="rtl"
        >
          {[
            ['زانو', readout.knee],
            ['لگن', readout.hip],
            ['تنه', readout.torso],
            ['آرنج', readout.elbow],
          ].map(([label, angle]) => (
            <span
              key={label}
              className="border-line bg-ink/80 rounded-lg border px-2 py-1 text-[11px]"
            >
              {label} <b className="text-sage">{toPersianDigits(angle)}°</b>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
