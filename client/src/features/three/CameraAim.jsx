// Places the camera at an azimuth/elevation around the figure, framed to its size (`framing`
// from the first keyframe: lying moves get a lower, wider shot). If `viewRef` is given,
// viewRef.current() returns the current { az, el } (the studio saves it for the athlete).
import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { DEG } from './poseMath';

export const targetFor = (framing) => {
  const height = framing?.height ?? 1.75;
  return new THREE.Vector3(0, Math.min(1.05, Math.max(0.3, height * 0.47)), 0);
};
const distanceFor = (framing) =>
  Math.max(
    3.5,
    Math.min(6, 2.05 * Math.max(framing?.height ?? 1.75, (framing?.span ?? 0.6) * 0.95)),
  );

export function CameraAim({ view, viewRef, framing }) {
  const camera = useThree((state) => state.camera);
  const controls = useThree((state) => state.controls);

  useEffect(() => {
    const target = targetFor(framing);
    const distance = distanceFor(framing);
    const az = view.az * DEG;
    const el = view.el * DEG;
    camera.position.set(
      Math.sin(az) * Math.cos(el) * distance,
      target.y + Math.sin(el) * distance,
      Math.cos(az) * Math.cos(el) * distance,
    );
    camera.lookAt(target);
    controls?.target.copy(target);
    controls?.update();
  }, [camera, controls, view, framing]); // a new `view` object re-aims (camera preset buttons)

  useEffect(() => {
    if (!viewRef) return undefined;
    viewRef.current = () => {
      const offset = camera.position.clone().sub(controls?.target ?? targetFor(framing));
      return {
        az: Math.round(Math.atan2(offset.x, offset.z) / DEG),
        el: Math.round(Math.asin(offset.y / offset.length()) / DEG),
      };
    };
    return () => {
      viewRef.current = null;
    };
  }, [camera, controls, viewRef, framing]);

  return null;
}
