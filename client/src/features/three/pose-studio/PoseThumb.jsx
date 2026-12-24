// Tiny side-view stick figure of a pose (keyframe chips).
import { useMemo } from 'react';
import { partRotations } from '../rig/joints';
import { createSkeleton, pivotWorld, placeOnFloor, setRotations } from '../rig/skeletonFK';

const S = 48; // px per metre
let skeleton = null;
const LINES = [
  ['pelvis', 'lumbar', 'thoracic', 'neck', 'head'],
  ['thoracic', 'S', 'E', 'W'],
  ['pelvis', 'H', 'K', 'A'],
];

function profile(pose) {
  skeleton ??= createSkeleton();
  setRotations(skeleton, partRotations(pose));
  placeOnFloor(skeleton);
  const pt = (name) => {
    const p = pivotWorld(skeleton, name);
    return [p.z, p.y];
  };
  const sides = ['r', 'l'].map((s) =>
    LINES.slice(1).map((line) =>
      line.map((n) =>
        pt(
          n.length === 1
            ? `${s}${{ S: 'Shoulder', E: 'Elbow', W: 'Wrist', H: 'Hip', K: 'Knee', A: 'Ankle' }[n]}`
            : n,
        ),
      ),
    ),
  );
  return { spine: LINES[0].map(pt), sides };
}

export function PoseThumb({ pose, size = 54 }) {
  const shape = useMemo(() => profile(pose), [pose]);
  const toPath = (points) =>
    points
      .map(([x, y], i) => `${i ? 'L' : 'M'}${(x * S + 50).toFixed(1)} ${(96 - y * S).toFixed(1)}`)
      .join(' ');
  const [hx, hy] = shape.spine[shape.spine.length - 1];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <line x1="2" y1="96" x2="98" y2="96" stroke="currentColor" strokeOpacity="0.25" />
      {shape.sides.map((lines, i) =>
        lines.map((points, j) => (
          <path
            key={`${i}${j}`}
            d={toPath(points)}
            fill="none"
            stroke="currentColor"
            strokeOpacity={i ? 1 : 0.4}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )),
      )}
      <path
        d={toPath(shape.spine.slice(0, -1))}
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx={hx * S + 50} cy={96 - hy * S} r="6" fill="currentColor" />
    </svg>
  );
}
