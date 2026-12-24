// Studio tab 3 — "حرکت از ویدیو": pick or record a side-view video, the in-browser AI turns it
// into a 3D move, trim it and save it to the library.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Button, TextField } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useCreateMove } from '@/hooks/api/useMoves';
import { DEFAULT_VARIANT, musclesFromText, useModelPrefs } from '@/features/three';
import { toPersianDigits } from '@/utils/digits';
import { StageBox } from './StageBox';
import { TrimSlider } from './TrimSlider';
import { useCameraRecorder } from './useCameraRecorder';
import { analyzeVideo, buildMoveFromFrames, trimRange } from './videoToMove';

const VIDEO_VIEW = { az: 90, el: 8 }; // side view, like the recording

export function VideoMoveBuilder() {
  const toast = useToast();
  const { prefs } = useModelPrefs();
  const createMove = useCreateMove();
  const recorder = useCameraRecorder();
  const fileInputRef = useRef(null);

  const [clip, setClip] = useState(null); // { blob, url, seconds }
  const [status, setStatus] = useState('');
  const [progress, setProgress] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null); // { poses, times, fps, duration }
  const [trim, setTrim] = useState([0, 0]);
  const [name, setName] = useState('');
  const [muscleText, setMuscleText] = useState('');

  useEffect(() => () => clip && URL.revokeObjectURL(clip.url), [clip]);

  function loadClip(blob, seconds) {
    setAnalysis(null);
    setClip({ blob, url: URL.createObjectURL(blob), seconds });
  }

  async function analyze() {
    if (!clip) return;
    setAnalyzing(true);
    setProgress(0);
    try {
      const result = await analyzeVideo(clip.blob, setProgress, setStatus, clip.seconds);
      setAnalysis(result);
      setTrim([0, result.times[result.times.length - 1] ?? result.duration]);
      setStatus(
        `${toPersianDigits(result.poses.length)} فریم تحلیل شد. بخش اصلی حرکت را برش بزن و ذخیره کن.`,
      );
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'تحلیل ناموفق بود');
    } finally {
      setAnalyzing(false);
    }
  }

  const move = useMemo(() => {
    if (!analysis || analysis.poses.length < 2) return null;
    const [from, to] = trimRange(analysis.times, trim[0], trim[1]);
    const built = buildMoveFromFrames(analysis.poses.slice(from, to + 1));
    return { ...built, seq: { fps: analysis.fps, frames: built.frames } };
  }, [analysis, trim]);
  const muscles = useMemo(() => musclesFromText(muscleText), [muscleText]);

  async function save() {
    if (!move || !analysis) return;
    if (name.trim().length < 2) return toast('نام حرکت را بنویس');
    await createMove.mutateAsync({
      name: name.trim(),
      muscle: muscleText.trim() || 'حرکت اختصاصی',
      cue: 'ساخته‌شده از ویدیوی مربی',
      custom: true,
      pose: move.pose,
      seq: move.seq,
    });
    toast('حرکت از ویدیو ساخته و ذخیره شد ✅');
  }

  function reset() {
    setAnalysis(null);
    setClip(null);
    setStatus('');
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[1.35fr_1fr]">
      {move ? (
        <StageBox
          poses={move.pose}
          seq={move.seq}
          variant={DEFAULT_VARIANT}
          view={VIDEO_VIEW}
          muscles={muscles}
          prefs={prefs}
        />
      ) : (
        <div className="border-line bg-surface relative grid min-h-[420px] place-items-center overflow-hidden rounded-[22px] border p-6">
          <video
            ref={recorder.videoRef}
            muted
            playsInline
            hidden={recorder.state === 'idle'}
            className="absolute inset-0 h-full w-full object-cover"
          />
          {recorder.state === 'countdown' && (
            <div className="text-gold absolute inset-0 grid place-items-center text-7xl font-black">
              {toPersianDigits(recorder.countdown)}
            </div>
          )}
          {recorder.state === 'idle' &&
            (clip ? (
              <video
                src={clip.url}
                controls
                muted
                playsInline
                className="max-h-[400px] w-full rounded-xl bg-black"
              />
            ) : (
              <div className="text-mute max-w-sm text-center text-sm leading-7">
                <p className="mb-2 text-base font-bold text-white">راهنمای فیلم‌برداری</p>
                <p>
                  گوشی را از <b className="text-gold">بغل</b> و هم‌ارتفاع لگن بگذار، تمام بدن (سر تا
                  پنجه) در کادر باشد، نور کافی و پس‌زمینه ساده. ۲ تا ۳ تکرار آهسته کافی است.
                </p>
              </div>
            ))}
        </div>
      )}

      <div className="flex flex-col gap-3">
        <p className="text-mute text-[13px] leading-7">
          ویدیوی خودت را بده؛ هوش مصنوعی داخل مرورگر حرکت را به سه‌بعدی تبدیل می‌کند. ویدیو جایی
          آپلود نمی‌شود.
        </p>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
            انتخاب ویدیو
          </Button>
          {recorder.state === 'idle' && (
            <Button variant="outline" onClick={recorder.open}>
              دوربین
            </Button>
          )}
          {recorder.state === 'preview' && (
            <Button
              onClick={async () => {
                const { blob, seconds } = await recorder.record();
                loadClip(blob, seconds);
              }}
            >
              ● شروع ضبط
            </Button>
          )}
          {recorder.state === 'recording' && (
            <Button variant="danger" onClick={recorder.stop}>
              <span className="animate-blink h-2.5 w-2.5 rounded-full bg-red-500" /> توقف ضبط
            </Button>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) loadClip(file);
            event.target.value = '';
          }}
        />
        {recorder.error && <p className="text-danger text-xs">{recorder.error}</p>}

        {clip && !analysis && (
          <Button onClick={analyze} disabled={analyzing}>
            {analyzing ? 'در حال تحلیل…' : 'تبدیل به سه‌بعدی'}
          </Button>
        )}
        {analyzing && (
          <div className="bg-ink h-2 overflow-hidden rounded-full">
            <i
              className="bg-gold block h-full transition-all"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
        )}
        {status && <p className="text-mute text-xs leading-6">{status}</p>}

        {analysis && (
          <>
            <TrimSlider
              duration={analysis.times[analysis.times.length - 1] ?? analysis.duration}
              range={trim}
              onChange={setTrim}
            />
            <TextField
              label="نام حرکت"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <TextField
              label="عضلات درگیر"
              value={muscleText}
              onChange={(event) => setMuscleText(event.target.value)}
              placeholder="مثلاً باسن"
            />
            <div className="grid grid-cols-2 gap-2">
              <Button onClick={save} disabled={createMove.isPending}>
                ذخیره حرکت
              </Button>
              <Button variant="ghost" onClick={reset}>
                ویدیوی دیگر
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
