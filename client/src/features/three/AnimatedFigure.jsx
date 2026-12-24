// The animated figure inside the canvas. Poses the simple mannequin every frame and,
// in "realistic" mode, copies that pose onto the humanoid model.
import { Component, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Bench } from './Bench';
import { applyPoseToMannequin, buildMannequin } from './buildMannequin';
import { HumanoidModel } from './HumanoidModel';
import { jointReadout, samplePose } from './poseMath';

// If the humanoid model fails to load we silently keep the simple mannequin.
class ModelErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.warn('[FitZone 3D]', error.message);
    this.props.onError?.();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function AnimatedFigure({
  poses,
  variant,
  seq,
  staticPose,
  dumbbells,
  bench,
  muscles,
  prefs,
  onReadout,
  onHumanoidState,
}) {
  const mannequin = useMemo(buildMannequin, []);
  const [humanoid, setHumanoid] = useState(null);
  const startedAt = useRef(0);
  const frameCount = useRef(0);
  const useRealistic = prefs.mode === 'real' && !!humanoid;

  // restart the animation when the move changes
  useEffect(() => {
    startedAt.current = performance.now();
  }, [poses, seq]);

  useEffect(() => {
    mannequin.dumbbells.forEach((d) => (d.visible = !!dumbbells));
  }, [mannequin, dumbbells]);

  useEffect(() => {
    humanoid?.setShape(prefs.body, prefs.sex);
  }, [humanoid, prefs.body, prefs.sex]);

  useEffect(() => {
    humanoid?.setMuscles(muscles, prefs.muscles);
  }, [humanoid, muscles, prefs.muscles]);

  useEffect(() => {
    mannequin.root.visible = !useRealistic;
    if (humanoid) {
      humanoid.root.visible = prefs.mode === 'real';
      if (!useRealistic) humanoid.dumbbells.forEach((d) => (d.visible = false));
    }
  }, [mannequin, humanoid, useRealistic, prefs.mode]);

  const handleHumanoidReady = useCallback(
    (rig) => {
      setHumanoid(rig);
      if (rig) onHumanoidState?.('ready');
    },
    [onHumanoidState],
  );

  useFrame(() => {
    const seconds = (performance.now() - startedAt.current) / 1000;
    const pose = staticPose ?? samplePose(seconds, poses, variant, seq);
    applyPoseToMannequin(mannequin.parts, pose, variant);
    if (humanoid?.root.visible) humanoid.drive(mannequin.parts, pose, !!dumbbells);
    if (onReadout && ++frameCount.current % 6 === 0) onReadout(jointReadout(pose));
  });

  return (
    <>
      <primitive object={mannequin.root} />
      {prefs.mode === 'real' && (
        <ModelErrorBoundary onError={() => onHumanoidState?.('failed')}>
          <Suspense fallback={null}>
            <HumanoidModel onReady={handleHumanoidReady} />
          </Suspense>
        </ModelErrorBoundary>
      )}
      {bench && <Bench />}
    </>
  );
}
