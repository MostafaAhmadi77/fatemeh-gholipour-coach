# features/three — 3D exercise viewer + Pose Studio (three.js + @react-three/fiber + drei)

## How a move plays

1. A move is a **clip** of keyframes: `{ frames: [{ pose, hold }], speed, reps, props }`.
   A **pose** is plain angles per body part, e.g. `{ body: { pitch: 30 }, lKnee: { bend: 90 } }`
   (all parts, sliders and limits: `rig/joints.js › PARTS`).
2. Which clip: `rig/moveClip.js` — the move's own `rig` (made in the Pose Studio) › built-in clip
   (`rig/builtInClips.js`, poses in `rig/poseLibrary.js`) › old 11-number `pose`/`seq` (`rig/legacy.js`).
3. The coach's per-athlete **variant** (depth, torso/knee/arm, stance, toe-out, tempo) → `rig/clip.js › applyVariant`.
4. Every frame (`AnimatedFigure.jsx`): blend keyframes (eased quaternion slerp, `sampleTimeline`)
   → rotate the skeleton (`rig/skeletonFK.js`) → **stand it on the floor**: lowest body point at
   y = 0 and the feet pinned where they were in the first keyframe (`placeOnFloor`) → move props
   (`rig/props.js`) → copy onto the realistic model (`HumanoidRig.drive`).
5. Body sizes are copied from the realistic "Xbot" model (`rig/skeleton.js`), so the simple
   mannequin, the realistic model, floor contacts and props line up.

## 3D moves: to change X, edit Y

| To change…                                         | Edit                                                         |
| -------------------------------------------------- | ------------------------------------------------------------ |
| A slider's label or anatomical range               | `rig/joints.js › PARTS`                                      |
| How a slider turns the joint (axes, mirroring)     | `rig/joints.js › partRotations`                              |
| A built-in move's poses / which poses it uses      | `rig/poseLibrary.js` / `rig/builtInClips.js`                 |
| Studio ready-made poses, orientations, camera keys | `pose-studio/posePresets.js`                                 |
| Body proportions, floor-contact volumes            | `rig/skeleton.js` (`PIVOTS`, `CAPSULES`)                     |
| Floor contact / feet pinning                       | `rig/skeletonFK.js › placeOnFloor`                           |
| Tempo / easing / how keyframes loop                | `rig/clip.js › buildTimeline, sampleTimeline`                |
| Dumbbell, barbell, kettlebell, bench, mat          | `rig/props.js`                                               |
| Simple mannequin look, selection highlight         | `rig/buildFigure.js`                                         |
| Realistic model (shape, muscle colours, retarget)  | `HumanoidRig.js`                                             |
| Camera distance / framing                          | `CameraAim.jsx`                                              |
| Studio screen layout                               | `pose-studio/PoseStudio.jsx` (+ the small components beside) |
| What is saved for a custom move                    | `pose-studio/studioDoc.js › movePayload`                     |

## Files

| File                                     | Role                                                                                |
| ---------------------------------------- | ----------------------------------------------------------------------------------- |
| `Stage3D.jsx`                            | Canvas, orbit controls, lights/floor, overlays; takes `move`+`variant` or a `clip`  |
| `AnimatedFigure.jsx`                     | Per-frame loop, tap-to-select, simple ⇄ realistic model                             |
| `MoveViewer.jsx` / `…Modal`              | Plays one move (athlete pages, library preview)                                     |
| `HumanoidModel.jsx` / `HumanoidRig.js`   | Loads `/models/Xbot.glb`, reshapes it, paints muscles, follows the skeleton         |
| `CameraAim.jsx`                          | Camera at azimuth/elevation, framed to the move's size                              |
| `StageEnvironment.jsx`                   | Lights, floor, grid, "front" arrow                                                  |
| `ModelControls.jsx` / `useModelPrefs.js` | Viewer options (realistic/simple, body type, sex, muscles)                          |
| `muscles.js`                             | Muscle names + which muscles a move works                                           |
| `rig/`                                   | Skeleton, joints, clips, poses, props (no React)                                    |
| `pose-studio/`                           | «استودیو ژست»: the coach's move builder                                             |
| `poseMath.js`, `movePoses.js`            | Legacy 11-number poses (camera form check targets, video moves) + `DEFAULT_VARIANT` |
| `index.js`                               | **Lazy** exports — three.js is only downloaded when a 3D view opens                 |

## Pose Studio in short

Tap a body part on the figure (or the list) → 2–3 sliders limited to what that joint can do.
«قرینه» mirrors left/right edits; «کپی به سمت دیگر» copies one limb. Ready-made poses and
«ایستاده/نشسته/خوابیده/دمر» are one tap. «افزودن ژست» adds a keyframe; frames can be picked,
reordered, duplicated, deleted, each with its own hold; play/pause, speed and reps. Undo/redo,
reset a part or the whole body, camera presets. Save → `POST /api/moves` with the old fields
plus `rig: { v: 2, frames, speed, reps, props, view }`; «ارسال برای شاگرد» saves a default
variant per chosen athlete (`PUT /api/variants/:athleteId/:moveId`), which posts the usual chat message.
