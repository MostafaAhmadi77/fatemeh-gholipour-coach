// Flat bench behind the figure (hip thrust).
import { UNIT } from './poseMath';

export function Bench() {
  return (
    <mesh position={[0, (27 * UNIT) / 2, -33 * UNIT]} castShadow receiveShadow>
      <boxGeometry args={[0.75, 27 * UNIT, 30 * UNIT]} />
      <meshStandardMaterial color={0x3a4233} roughness={0.8} />
    </mesh>
  );
}
