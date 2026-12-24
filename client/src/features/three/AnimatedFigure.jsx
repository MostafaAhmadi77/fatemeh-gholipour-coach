// The figure inside the canvas. Every frame: sample the clip (or show the static pose being
// edited) -> rotate the skeleton -> stand it on the floor -> move props -> copy onto the
// realistic model. Taps on the body report the body part (Pose Studio).
import { Component, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { HumanoidModel } from './HumanoidModel';
import { buildFigure, partAtPoint } from './rig/buildFigure';
import { buildTimeline, emptyRotations, placeOffset, sampleTimeline } from './rig/clip';
import { partRotations } from './rig/joints';
import { PropSet } from './rig/props';
import { groundFirstFrame, jointAngles, placeOnFloor, setRotations } from './rig/skeletonFK';

// If the humanoid model fails to load we silently keep the simple mannequin.
class ModelErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.warn('[3D]', error.message);
    this.props.onError?.();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function AnimatedFigure({
  clip,
  pose,
  playing = true,
  muscles,
  prefs,
  selectedPart,
  onPickPart,
  onReadout,
  onRep,
  onFraming,
  onHumanoidState,
}) {
  const figure = useMemo(buildFigure, []);
  const propSet = useMemo(() => new PropSet(figure.skeleton), [figure]);
  const rotations = useMemo(emptyRotations, []);
  const [humanoid, setHumanoid] = useState(null);
  const clock = useRef({ start: performance.now(), pausedAt: null, frames: 0, rep: -1 });
  const useRealistic = prefs.mode === 'real' && !!humanoid;
  const bench = !!clip.props?.bench;

  const timeline = useMemo(() => buildTimeline(clip), [clip]);
  const staticRotations = useMemo(() => (pose ? partRotations(pose) : null), [pose]);
  const staticOffset = useMemo(() => (pose ? placeOffset(pose) : null), [pose]);

  // first keyframe: where the feet are pinned, bench/mat placement, camera framing
  const first = useMemo(() => {
    // camera framing must fit the biggest keyframe (e.g. arms overhead)
    let height = 0;
    let span = 0;
    for (const frameRotations of timeline.rotations.slice(0, 12)) {
      setRotations(figure.skeleton, frameRotations);
      const m = placeOnFloor(figure.skeleton, { bench });
      height = Math.max(height, m.size.y);
      span = Math.max(span, m.size.x, m.size.z);
    }
    const info = groundFirstFrame(figure.skeleton, timeline.rotations[0], bench);
    propSet.placeStatic();
    return { ...info, framing: { height, span } };
  }, [figure, propSet, timeline, bench]);

  useEffect(() => onFraming?.(first.framing), [first, onFraming]);
  useEffect(() => propSet.set(clip.props), [propSet, clip.props]);
  useEffect(() => figure.highlight(selectedPart), [figure, selectedPart]);

  // restart the loop when the move changes; freeze time while paused
  useEffect(() => {
    clock.current.start = performance.now();
    clock.current.rep = -1;
  }, [timeline]);
  useEffect(() => {
    const c = clock.current;
    if (!playing) c.pausedAt = performance.now();
    else if (c.pausedAt) {
      c.start += performance.now() - c.pausedAt;
      c.pausedAt = null;
    }
  }, [playing]);

  useEffect(() => humanoid?.setShape(prefs.body, prefs.sex), [humanoid, prefs.body, prefs.sex]);
  useEffect(() => humanoid?.setMuscles(muscles, prefs.muscles), [humanoid, muscles, prefs.muscles]);
  useEffect(() => {
    figure.setSimpleVisible(!useRealistic);
    if (humanoid) humanoid.root.visible = useRealistic;
  }, [figure, humanoid, useRealistic]);

  const handleHumanoidReady = useCallback(
    (rig) => {
      setHumanoid(rig);
      if (rig) onHumanoidState?.('ready');
    },
    [onHumanoidState],
  );

  useFrame(() => {
    const c = clock.current;
    const now = c.pausedAt ?? performance.now();
    if (staticRotations) setRotations(figure.skeleton, staticRotations);
    else {
      const rep = sampleTimeline(timeline, (now - c.start) / 1000, rotations);
      setRotations(figure.skeleton, rotations);
      if (rep !== c.rep) {
        c.rep = rep;
        onRep?.(rep);
      }
    }
    const offset = staticRotations ? staticOffset : rotations.offset;
    placeOnFloor(figure.skeleton, { anchor: first.anchor, bench, offset });
    propSet.update();
    if (useRealistic) humanoid.drive(figure.skeleton);
    if (onReadout && ++c.frames % 8 === 0) onReadout(jointAngles(figure.skeleton));
  });

  function handleClick(event) {
    if (!onPickPart || event.delta > 6) return;
    event.stopPropagation();
    onPickPart(partAtPoint(figure.skeleton, event.point));
  }

  return (
    <>
      <primitive object={figure.root} onClick={handleClick} />
      <primitive object={propSet.group} />
      {prefs.mode === 'real' && (
        <ModelErrorBoundary onError={() => onHumanoidState?.('failed')}>
          <Suspense fallback={null}>
            <HumanoidModel onReady={handleHumanoidReady} />
          </Suspense>
        </ModelErrorBoundary>
      )}
    </>
  );
}
