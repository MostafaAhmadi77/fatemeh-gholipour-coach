# features/three — 3D exercise viewer (three.js + @react-three/fiber + drei)

How a move is animated:

1. A move has two key poses (`start`, `end`) — 11 numbers each (see `poseMath.js › JOINT_LABELS`).
   Built-in poses: `movePoses.js`. Custom moves store their own `pose` (and optionally a recorded `seq`).
2. The coach's per-athlete **variant** (depth, torso/knee/arm offsets, stance, toe-out, tempo, camera angle)
   adjusts those poses: `applyVariant()`.
3. Every frame `samplePose(time, …)` blends start→end with the tempo curve.
4. `buildMannequin.js` is a simple capsule figure posed directly from those numbers.
   `HumanoidRig.js` (realistic "Xbot" model) copies the mannequin's limb directions onto real bones,
   reshapes the body (thin/avg/muscular, female/male) and paints the working muscles.

| File                   | Role                                                                   |
| ---------------------- | ---------------------------------------------------------------------- |
| `Stage3D.jsx`          | Canvas, orbit controls, lights/floor, overlays (hint, muscles, angles) |
| `AnimatedFigure.jsx`   | Runs the animation loop, switches simple ⇄ realistic model             |
| `HumanoidModel.jsx`    | Loads `/models/Xbot.glb` and wraps it in `HumanoidRig`                 |
| `StageEnvironment.jsx` | Lights, floor circle, grid, "front" arrow                              |
| `CameraAim.jsx`        | Points the camera at azimuth/elevation; reports the current angle      |
| `Bench.jsx`            | Bench box used by hip thrust                                           |
| `ModelControls.jsx`    | Chips: realistic/simple, muscles, body type, sex                       |
| `MoveViewer.jsx`       | One-liner: give it a move (+ variant) and it renders the stage         |
| `MoveViewerModal.jsx`  | MoveViewer inside a modal with the coaching cue                        |
| `useModelPrefs.js`     | Saved viewer preferences (localStorage)                                |
| `muscles.js`           | Muscle names + which muscles each move works                           |
| `index.js`             | **Lazy** exports — three.js is only downloaded when a 3D view opens    |
