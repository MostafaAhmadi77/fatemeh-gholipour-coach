// Loads Google MediaPipe Pose Landmarker (runs fully in the browser; video never leaves the device).
import { MEDIAPIPE } from '@/config/site';

let detectorPromise = null;
let lastTimestamp = 0;

/** Returns a ready PoseLandmarker (cached). `onStatus` receives a Persian status message. */
export function getPoseDetector(onStatus) {
  if (detectorPromise) return detectorPromise;
  onStatus?.('در حال بارگذاری مدل هوش مصنوعی (حدود ۱۰ مگابایت، فقط بار اول)…');

  detectorPromise = (async () => {
    const { FilesetResolver, PoseLandmarker } = await import('@mediapipe/tasks-vision');
    const fileset = await FilesetResolver.forVisionTasks(MEDIAPIPE.wasmUrl);
    const options = (delegate) => ({
      baseOptions: { modelAssetPath: MEDIAPIPE.modelUrl, delegate },
      runningMode: 'VIDEO',
      numPoses: 1,
    });
    try {
      return await PoseLandmarker.createFromOptions(fileset, options('GPU'));
    } catch {
      return await PoseLandmarker.createFromOptions(fileset, options('CPU'));
    }
  })();

  detectorPromise.catch(() => {
    detectorPromise = null; // allow retry
  });
  return detectorPromise;
}

/** Runs detection on the current video frame (timestamps must always increase). */
export function detectPose(detector, video) {
  lastTimestamp = Math.max(lastTimestamp + 1, Math.round(performance.now()));
  return detector.detectForVideo(video, lastTimestamp);
}
