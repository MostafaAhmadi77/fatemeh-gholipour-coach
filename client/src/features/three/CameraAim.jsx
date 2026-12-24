// Places the camera at an azimuth/elevation around the figure. If `viewRef` is given,
// viewRef.current() returns the current { az, el } (the studio saves it for the athlete).
import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CAMERA_TARGET_Y, DEG } from './poseMath';

const CAMERA_DISTANCE = 3.7;

export function CameraAim({ view, viewRef }) {
  const camera = useThree((state) => state.camera);
  const controls = useThree((state) => state.controls);

  useEffect(() => {
    const target = new THREE.Vector3(0, CAMERA_TARGET_Y, 0);
    const az = view.az * DEG;
    const el = view.el * DEG;
    camera.position.set(
      Math.sin(az) * Math.cos(el) * CAMERA_DISTANCE,
      target.y + Math.sin(el) * CAMERA_DISTANCE,
      Math.cos(az) * Math.cos(el) * CAMERA_DISTANCE,
    );
    camera.lookAt(target);
    controls?.target.copy(target);
    controls?.update();
  }, [camera, controls, view.az, view.el]);

  useEffect(() => {
    if (!viewRef) return undefined;
    viewRef.current = () => {
      const offset = camera.position.clone().sub(new THREE.Vector3(0, CAMERA_TARGET_Y, 0));
      return {
        az: Math.round(Math.atan2(offset.x, offset.z) / DEG),
        el: Math.round(Math.asin(offset.y / offset.length()) / DEG),
      };
    };
    return () => {
      viewRef.current = null;
    };
  }, [camera, viewRef]);

  return null;
}
