// Camera form-check dialog: live camera + skeleton, rep counter, score, tips, and
// "خبر بده به مربی" (sends the summary to the coach's chat).
import { useMemo, useState } from 'react';
import { Button, Modal } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useSendMessage } from '@/hooks/api/useChat';
import { useSaveFormCheck } from '@/hooks/api/useFormChecks';
import { posesForMove, withDefaults } from '@/features/three/poseMath';
import { parseNumber, toPersianDigits } from '@/utils/digits';
import { rulesForMove, scoreColor, targetAngles } from './formRules';
import { useCameraFormCheck } from './useCameraFormCheck';

export function FormCheckModal({ open, onClose, athleteId, move, variant, repsText = '' }) {
  const toast = useToast();
  const saveReport = useSaveFormCheck(athleteId);
  const sendMessage = useSendMessage(athleteId);
  const tuned = useMemo(() => withDefaults(variant), [variant]);
  const rules = useMemo(
    () => rulesForMove(move.id, targetAngles(posesForMove(move), tuned)),
    [move, tuned],
  );
  const targetReps = parseInt(parseNumber(repsText), 10) || 0;
  const tempo = useMemo(() => ({ down: tuned.down, up: tuned.up }), [tuned]);
  const [report, setReport] = useState(null);

  async function handleFinish(summary, seconds) {
    const newReport = {
      moveId: move.id,
      moveName: move.name,
      reps: summary.reps,
      unit: rules.hold ? 'sec' : 'rep',
      target: repsText,
      score: summary.score,
      issues: summary.issues,
      counts: summary.counts,
      at: new Date().toISOString(),
      secs: seconds,
    };
    setReport(newReport);
    try {
      await saveReport.mutateAsync(newReport);
    } catch {
      toast('ذخیره گزارش ناموفق بود');
    }
  }

  const camera = useCameraFormCheck({ rules, tempo, targetReps, onFinish: handleFinish });

  async function tellCoach() {
    const amount = rules.hold
      ? `${toPersianDigits(report.reps)} ثانیه`
      : `${toPersianDigits(report.reps)} تکرار`;
    const tip = report.issues.length ? ` · نکته: ${report.issues[0]}` : '';
    await sendMessage.mutateAsync(
      `بررسی فرم ${move.name}: ${amount} · امتیاز ${toPersianDigits(report.score)} از ۱۰۰${tip}`,
    );
    toast('گزارش برای مربی فرستاده شد ✅');
    onClose();
  }

  function close() {
    if (camera.phase === 'running') camera.finish();
    camera.stopCamera();
    onClose();
  }

  const jointName = rules.metric === 'elbow' ? 'آرنج' : rules.metric === 'hip' ? 'لگن' : 'زانو';

  return (
    <Modal open={open} onClose={close} title={`بررسی فرم · ${move.name}`} wide>
      <div className="grid gap-4 md:grid-cols-[1.5fr_1fr]">
        {/* camera area */}
        <div className="relative min-h-[360px] overflow-hidden rounded-[22px] bg-black" dir="ltr">
          <video
            ref={camera.videoRef}
            muted
            playsInline
            className="absolute inset-0 h-full w-full -scale-x-100 object-contain"
            hidden={camera.phase !== 'running'}
          />
          <canvas ref={camera.canvasRef} className="absolute inset-0 h-full w-full" />

          {camera.phase === 'intro' && (
            <div
              className="text-mute absolute inset-0 grid place-items-center p-6 text-center text-sm leading-7"
              dir="rtl"
            >
              <div>
                <b className="text-base text-white">گوشی را از بغل بگذار</b>
                <br />
                عقب برو تا تمام بدنت (سر تا پنجه) در کادر باشد، نور کافی باشد، بعد «روشن کردن
                دوربین» را بزن.
              </div>
            </div>
          )}

          {camera.phase === 'done' && (
            <div className="absolute inset-0 grid place-items-center text-center" dir="rtl">
              {report ? (
                <div>
                  <div className="text-6xl font-black" style={{ color: scoreColor(report.score) }}>
                    {toPersianDigits(report.score)}
                  </div>
                  <b>امتیاز فرم از ۱۰۰</b>
                </div>
              ) : (
                <p className="text-mute">حرکتی ثبت نشد. از بغل بایست و دوباره امتحان کن.</p>
              )}
            </div>
          )}

          {camera.cue && camera.phase === 'running' && (
            <div
              dir="rtl"
              className={`absolute inset-x-4 bottom-4 rounded-2xl px-4 py-2.5 text-center text-sm font-bold ${
                camera.cue.kind === 'good' ? 'bg-lime text-ink' : 'bg-danger/90 text-ink'
              }`}
            >
              {camera.cue.text}
            </div>
          )}
        </div>

        {/* side panel */}
        <div className="flex flex-col gap-3">
          <div className="bg-surface-card rounded-2xl p-3 text-[13px] leading-7">
            <b className="text-lime">هدف مربی{variant ? ' برای تو' : ''}:</b>{' '}
            {rules.hold
              ? 'بدن در یک خط صاف'
              : `عمق ${toPersianDigits(Math.round(tuned.depth * 100))}٪ · ${jointName} حدود ${toPersianDigits(Math.round(rules.target ?? 0))}°`}{' '}
            · تمپو {toPersianDigits(tuned.down)} ثانیه پایین، {toPersianDigits(tuned.up)} بالا
            {tuned.note && <p className="text-soft">{tuned.note}</p>}
          </div>

          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-surface-card rounded-2xl p-3">
              <b className="block text-3xl font-black">{toPersianDigits(camera.reps)}</b>
              <span className="text-mute text-xs">
                {rules.hold
                  ? 'ثانیه نگه داشتن'
                  : `تکرار${targetReps ? ` از ${toPersianDigits(targetReps)}` : ''}`}
              </span>
            </div>
            <div className="bg-surface-card rounded-2xl p-3">
              <b className="block text-3xl font-black">
                {camera.score === null ? '—' : toPersianDigits(camera.score)}
              </b>
              <span className="text-mute text-xs">امتیاز فرم</span>
            </div>
          </div>

          <p className="text-mute text-xs leading-6">{camera.status}</p>

          {camera.phase === 'intro' && (
            <Button onClick={camera.start}>📷 روشن کردن دوربین و شروع</Button>
          )}
          {camera.phase === 'running' && (
            <Button variant="ghost" onClick={() => void camera.finish()}>
              پایان و ذخیره گزارش
            </Button>
          )}

          {camera.phase === 'done' && report && (
            <div className="bg-surface-card rounded-2xl p-3 text-sm leading-7">
              <b>
                {rules.hold
                  ? `${toPersianDigits(report.reps)} ثانیه در فرم درست`
                  : `${toPersianDigits(report.reps)} تکرار`}
              </b>
              {report.issues.length ? (
                <ul className="text-soft mt-1 list-disc ps-5">
                  {report.issues.map((issue) => (
                    <li key={issue}>
                      {issue}{' '}
                      <span className="text-mute">
                        ({toPersianDigits(report.counts[issue] ?? 1)} {rules.hold ? 'ثانیه' : 'بار'}
                        )
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-soft">فرمت عالی بود؛ ایراد مهمی دیده نشد ✓</p>
              )}
              <p className="text-mute mt-1 text-xs">گزارش ذخیره شد و مربی در پنلش می‌بیند.</p>
            </div>
          )}

          {camera.phase === 'done' && (
            <div className="grid grid-cols-2 gap-2">
              {report && <Button onClick={tellCoach}>خبر بده به مربی</Button>}
              <Button
                variant="ghost"
                onClick={() => {
                  setReport(null);
                  camera.reset();
                }}
              >
                دوباره
              </Button>
            </div>
          )}

          <p className="text-mute text-[11.5px] leading-6">
            🔒 حریم خصوصی: تحلیل با هوش مصنوعی داخل مرورگر انجام می‌شود. فقط خلاصه (تعداد، امتیاز و
            نکته‌ها) برای مربی ذخیره می‌شود.
          </p>
        </div>
      </div>
    </Modal>
  );
}
