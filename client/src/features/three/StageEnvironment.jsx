// Lights, round floor, grid, lime ring and a small arrow showing the figure's front.
export function StageEnvironment() {
  return (
    <>
      <hemisphereLight args={[0xeef4e4, 0x1a1d16, 0.75 * Math.PI]} />
      <directionalLight
        position={[2.5, 4.5, 3]}
        intensity={0.95 * Math.PI}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-2}
        shadow-camera-right={2}
        shadow-camera-top={2.5}
        shadow-camera-bottom={-1}
      />
      <directionalLight position={[-3, 2.5, -3]} color={0xc6f022} intensity={0.35 * Math.PI} />

      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <circleGeometry args={[2.6, 64]} />
        <meshStandardMaterial color={0x161a12} roughness={0.95} />
      </mesh>
      <gridHelper args={[5, 20, 0x3a4233, 0x2c3227]} position-y={0.002} />
      <mesh rotation-x={-Math.PI / 2} position-y={0.003}>
        <ringGeometry args={[2.55, 2.6, 64]} />
        <meshBasicMaterial color={0xc6f022} transparent opacity={0.35} />
      </mesh>
      <mesh rotation-x={Math.PI / 2} position={[0, 0.01, 0.75]}>
        <coneGeometry args={[0.06, 0.16, 3]} />
        <meshBasicMaterial color={0xc6f022} />
      </mesh>
    </>
  );
}
