// Records a short clip from the camera with a 3-2-1 countdown (max 15 s by default).
import { useCallback, useEffect, useRef, useState } from 'react';

export function useCameraRecorder(maxSeconds = 15) {
  const [state, setState] = useState('idle'); // idle | preview | countdown | recording
  const [countdown, setCountdown] = useState(0);
  const [error, setError] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const recorderRef = useRef(null);
  const startedAtRef = useRef(0);

  const close = useCallback(() => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') recorderRef.current.stop();
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setState('idle');
  }, []);

  useEffect(() => close, [close]);

  const open = useCallback(async () => {
    setError(null);
    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = streamRef.current;
        await videoRef.current.play().catch(() => {});
      }
      setState('preview');
    } catch {
      setError('اجازه دوربین داده نشد یا دوربینی پیدا نشد.');
    }
  }, []);

  /** Resolves with { blob, seconds } when recording stops. */
  const record = useCallback(
    () =>
      new Promise((resolve, reject) => {
        if (!streamRef.current) return reject(new Error('camera closed'));
        let left = 3;
        setCountdown(left);
        setState('countdown');
        const timer = setInterval(() => {
          left -= 1;
          setCountdown(left);
          if (left > 0) return;
          clearInterval(timer);

          const chunks = [];
          const recorder = new MediaRecorder(streamRef.current);
          recorderRef.current = recorder;
          recorder.ondataavailable = (event) => event.data.size && chunks.push(event.data);
          recorder.onstop = () => {
            const seconds = (performance.now() - startedAtRef.current) / 1000;
            streamRef.current?.getTracks().forEach((track) => track.stop());
            streamRef.current = null;
            setState('idle');
            resolve({
              blob: new Blob(chunks, { type: recorder.mimeType || 'video/webm' }),
              seconds,
            });
          };
          startedAtRef.current = performance.now();
          recorder.start();
          setState('recording');
          setTimeout(() => recorder.state !== 'inactive' && recorder.stop(), maxSeconds * 1000);
        }, 1000);
      }),
    [maxSeconds],
  );

  const stop = useCallback(() => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') recorderRef.current.stop();
  }, []);

  return { state, countdown, error, videoRef, open, record, stop, close };
}
