// Camera + AI loop for the form check. Draws the skeleton on a canvas, counts reps,
// shows live cues and returns a summary report when finished.
import { useCallback, useEffect, useRef, useState } from 'react';
import { beep } from '@/utils/feedback';
import { toPersianDigits } from '@/utils/digits';
import { CUES, SKELETON_LINES, measureFrame } from './formRules';
import { detectPose, getPoseDetector } from './poseDetector';
import { RepCounter } from './RepCounter';

const PRIVACY_NOTE = 'دوربین فقط روی همین دستگاه پردازش می‌شود؛ ویدیو ذخیره یا ارسال نمی‌شود.';
const CUE_HOLD_MS = 1800;
const FRAME_GAP_MS = 55; // ~18 detections per second

/**
 * phase: 'intro' | 'running' | 'done'
 * @param rules     from rulesForMove()
 * @param tempo     { down, up } seconds
 * @param targetReps number of reps that completes the set (optional)
 * @param onFinish  async (summary, seconds) => void — called once when the session ends with data
 */
export function useCameraFormCheck({ rules, tempo, targetReps, onFinish }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(0);
  const counterRef = useRef(null);
  const startedAtRef = useRef(0);
  const cueLockRef = useRef({ until: 0, priority: 0 });

  const [phase, setPhase] = useState('intro');
  const [status, setStatus] = useState(PRIVACY_NOTE);
  const [cue, setCue] = useState(null);
  const [reps, setReps] = useState(0);
  const [score, setScore] = useState(null);

  /** Shows a cue unless a more important one is still on screen. */
  const showCue = useCallback((text, kind, priority = 0) => {
    const now = performance.now();
    if (now < cueLockRef.current.until && priority < cueLockRef.current.priority) return;
    cueLockRef.current = { until: now + CUE_HOLD_MS, priority };
    setCue({ text, kind });
  }, []);

  const stopCamera = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);

  useEffect(() => stopCamera, [stopCamera]);

  const finish = useCallback(async () => {
    stopCamera();
    const counter = counterRef.current;
    if (!counter) return;
    counterRef.current = null;
    setPhase('done');
    setCue(null);
    setStatus('دوربین خاموش شد.');
    const summary = counter.summary();
    const hasData = summary.reps > 0 || (rules.hold && counter.heldSeconds > 3);
    if (hasData)
      await onFinish(summary, Math.round((performance.now() - startedAtRef.current) / 1000));
  }, [stopCamera, onFinish, rules.hold]);

  const runLoop = useCallback(
    (detector) => {
      let lastVideoTime = -1;
      let lastRun = 0;
      let lastSeen = performance.now();

      const tick = () => {
        rafRef.current = requestAnimationFrame(tick);
        const video = videoRef.current;
        const canvas = canvasRef.current;
        const counter = counterRef.current;
        if (!video || !canvas || !counter) return;
        const now = performance.now();
        if (
          video.readyState < 2 ||
          video.currentTime === lastVideoTime ||
          now - lastRun < FRAME_GAP_MS
        )
          return;
        lastVideoTime = video.currentTime;
        lastRun = now;

        let result;
        try {
          result = detectPose(detector, video);
        } catch {
          return;
        }

        // size the canvas to the element and fit the (mirrored) video inside it
        const ratio = window.devicePixelRatio || 1;
        const width = (canvas.width = canvas.clientWidth * ratio);
        const height = (canvas.height = canvas.clientHeight * ratio);
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, width, height);

        const landmarks = result.landmarks?.[0];
        if (!landmarks) {
          if (now - lastSeen > 1500)
            showCue('بدنت دیده نمی‌شود؛ عقب‌تر برو و از بغل بایست', 'bad', 3);
          return;
        }
        const videoW = video.videoWidth || 640;
        const videoH = video.videoHeight || 480;
        const scale = Math.min(width / videoW, height / videoH);
        const offsetX = (width - videoW * scale) / 2;
        const offsetY = (height - videoH * scale) / 2;
        const points = landmarks.map((lm) => ({
          x: offsetX + (1 - lm.x) * videoW * scale,
          y: offsetY + lm.y * videoH * scale,
          v: lm.visibility ?? 1,
        }));

        drawSkeleton(ctx, points, ratio);

        const frame = measureFrame(points, rules);
        if (!frame.visible) {
          if (now - lastSeen > 1200) showCue(CUES.notVisible, 'bad', 3);
          return;
        }
        lastSeen = now;

        for (const event of counter.update(frame, now / 1000)) {
          if (event.type === 'cue') {
            showCue(event.text, event.kind, event.priority);
            continue;
          }
          const good = event.score >= 80;
          beep(good ? 880 : 520);
          showCue(
            good
              ? `تکرار ${toPersianDigits(event.rep)} عالی بود ✓`
              : `تکرار ${toPersianDigits(event.rep)} · ${event.issues[0] ?? rules.deepCue}`,
            good ? 'good' : 'bad',
            2,
          );
          if (targetReps && event.rep >= targetReps) {
            showCue('ست کامل شد! 🎉', 'good', 4);
            setTimeout(() => void finish(), 1200);
          }
        }
        const summary = counter.summary();
        setReps(summary.reps);
        setScore(summary.score || null);
      };
      tick();
    },
    [finish, rules, showCue, targetReps],
  );

  const start = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus('این مرورگر دسترسی به دوربین ندارد (روی https و مرورگر به‌روز امتحان کن).');
      return;
    }
    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 960 }, height: { ideal: 720 } },
        audio: false,
      });
    } catch {
      setStatus('اجازه دوربین داده نشد. از تنظیمات مرورگر دسترسی دوربین را باز کن.');
      return;
    }
    const video = videoRef.current;
    video.srcObject = streamRef.current;
    await video.play().catch(() => {});
    setPhase('running');
    setStatus('در حال آماده‌سازی هوش مصنوعی تشخیص بدن…');

    try {
      const detector = await getPoseDetector(setStatus);
      counterRef.current = new RepCounter(rules, tempo);
      startedAtRef.current = performance.now();
      setStatus('شروع کن! تکرارها خودکار شمرده می‌شوند.');
      showCue('آماده‌ای؟ شروع کن 💪', 'good', 1);
      runLoop(detector);
    } catch (error) {
      setStatus(`مدل تشخیص بدن بارگذاری نشد: ${error instanceof Error ? error.message : error}`);
    }
  }, [rules, tempo, runLoop, showCue]);

  const reset = useCallback(() => {
    setPhase('intro');
    setReps(0);
    setScore(null);
    setStatus(PRIVACY_NOTE);
  }, []);

  return { videoRef, canvasRef, phase, status, cue, reps, score, start, finish, reset, stopCamera };
}

function drawSkeleton(ctx, points, ratio) {
  ctx.lineWidth = 4 * ratio;
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(214,185,133,.9)';
  for (const [a, b] of SKELETON_LINES) {
    if ((points[a].v ?? 1) < 0.3 || (points[b].v ?? 1) < 0.3) continue;
    ctx.beginPath();
    ctx.moveTo(points[a].x, points[a].y);
    ctx.lineTo(points[b].x, points[b].y);
    ctx.stroke();
  }
  ctx.fillStyle = '#fff';
  points.forEach((point, index) => {
    if (index < 11 || (point.v ?? 1) < 0.3) return; // skip face points
    ctx.beginPath();
    ctx.arc(point.x, point.y, 4.5 * ratio, 0, 7);
    ctx.fill();
  });
}
