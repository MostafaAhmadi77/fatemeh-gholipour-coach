// Loads the realistic humanoid (/models/Xbot.glb) and hands a ready HumanoidRig to the parent.
import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { HUMANOID_MODEL_URL } from '@/config/site';
import { HumanoidRig } from './HumanoidRig';

export function HumanoidModel({ onReady }) {
  const gltf = useGLTF(HUMANOID_MODEL_URL);

  const rig = useMemo(() => {
    const scene = cloneSkinned(gltf.scene);
    // each viewer reshapes its own vertices, so give it its own geometry copy
    scene.traverse((node) => {
      if (node.isSkinnedMesh) node.geometry = node.geometry.clone();
    });
    return new HumanoidRig(scene);
  }, [gltf]);

  useEffect(() => {
    onReady(rig);
    return () => onReady(null);
  }, [rig, onReady]);

  return (
    <>
      <primitive object={rig.root} />
      {rig.dumbbells.map((dumbbell, index) => (
        <primitive key={index} object={dumbbell} />
      ))}
    </>
  );
}
