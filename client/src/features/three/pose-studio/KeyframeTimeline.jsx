// Keyframes: thumbnails to pick/edit, add, duplicate, reorder, delete, hold time per frame,
// plus playback (play/pause, speed, reps).
import { Button, RangeSlider } from '@/components/ui';
import { cn } from '@/utils/cn';
import { toPersianDigits } from '@/utils/digits';
import { PoseThumb } from './PoseThumb';

const secs = (v) => `${toPersianDigits(v.toFixed(1))} ث`;

export function KeyframeTimeline({
  doc,
  playing,
  rep,
  onSelect,
  onAdd,
  onDuplicate,
  onDelete,
  onMove,
  onHold,
  onSpeed,
  onReps,
  onPlay,
}) {
  const frame = doc.frames[doc.index];
  return (
    <div className="border-line bg-surface-card flex flex-col gap-3 rounded-[22px] border p-3">
      <div className="flex items-center justify-between gap-2">
        <b className="text-sm">ژست‌های حرکت (فریم‌ها)</b>
        <Button size="sm" onClick={onAdd}>
          ＋ افزودن ژست
        </Button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1" data-testid="keyframes">
        {doc.frames.map((f, i) => (
          <button
            key={f.id}
            type="button"
            onClick={() => onSelect(i)}
            aria-pressed={i === doc.index}
            className={cn(
              'flex shrink-0 flex-col items-center rounded-xl border px-1.5 pb-1 pt-0.5 transition',
              i === doc.index
                ? 'border-sage bg-sage/10 text-sage'
                : 'border-line bg-ink text-soft hover:border-sage/60',
            )}
          >
            <PoseThumb pose={f.pose} />
            <span className="text-[11px]">ژست {toPersianDigits(i + 1)}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-mute text-[12px]">ژست {toPersianDigits(doc.index + 1)}:</span>
        <Button size="sm" variant="subtle" disabled={doc.index === 0} onClick={() => onMove(-1)}>
          → قبل
        </Button>
        <Button
          size="sm"
          variant="subtle"
          disabled={doc.index === doc.frames.length - 1}
          onClick={() => onMove(1)}
        >
          بعد ←
        </Button>
        <Button size="sm" variant="subtle" onClick={onDuplicate}>
          تکثیر
        </Button>
        <Button size="sm" variant="danger" disabled={doc.frames.length < 2} onClick={onDelete}>
          حذف
        </Button>
      </div>
      <RangeSlider
        label="مکث روی این ژست"
        value={frame.hold}
        min={0}
        max={3}
        step={0.1}
        format={secs}
        onChange={onHold}
      />

      <div className="border-line flex flex-col gap-3 border-t pt-3">
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={playing ? 'outline' : 'primary'}
            onClick={onPlay}
            disabled={doc.frames.length < 2}
          >
            {playing ? '❚❚ توقف' : '▶ پخش حرکت'}
          </Button>
          {playing && (
            <span className="text-sage text-[12.5px]">
              تکرار {toPersianDigits((rep % doc.reps) + 1)} از {toPersianDigits(doc.reps)}
            </span>
          )}
          {doc.frames.length < 2 && (
            <span className="text-mute text-[12px]">برای پخش حداقل ۲ ژست لازم است</span>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <RangeSlider
            label="سرعت (تمپو)"
            value={doc.speed}
            min={0.25}
            max={3}
            step={0.05}
            format={(v) => `×${toPersianDigits(v.toFixed(2))}`}
            onChange={onSpeed}
          />
          <RangeSlider
            label="تعداد تکرار"
            value={doc.reps}
            min={1}
            max={30}
            format={(v) => toPersianDigits(v)}
            onChange={onReps}
          />
        </div>
      </div>
    </div>
  );
}
