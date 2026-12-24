// The 2–3 plain-language controls (slider + typed number) of the selected body part,
// limited to what the joint can do. Left and right are separate unless «قرینه» is turned on.
import { Button } from '@/components/ui';
import { getValue, mirrorPartId, PARTS } from '../rig/joints';
import { JointControl } from './JointControl';

export function JointSliders({ partId, pose, mirror, onChange, onReset, onCopy }) {
  const part = PARTS[partId];
  if (!part) {
    return (
      <p className="border-line text-mute rounded-2xl border border-dashed p-4 text-center text-[13px] leading-7">
        روی یک عضو بدنِ آدمک بزن (یا از فهرست انتخاب کن) تا تنظیماتش اینجا بیاید.
      </p>
    );
  }
  const sided = !!mirrorPartId(partId);
  return (
    <div className="border-line bg-ink flex flex-col gap-3 rounded-2xl border p-3">
      <div className="flex items-center justify-between gap-2">
        <b className="text-sage text-sm">{part.label}</b>
        {sided && mirror && (
          <span className="text-mute text-[11px]">قرینه روشن: سمت دیگر هم تغییر می‌کند</span>
        )}
      </div>
      {part.sliders.map((slider) => (
        <JointControl
          key={slider.key}
          label={slider.label}
          value={getValue(pose, partId, slider.key)}
          min={slider.min}
          max={slider.max}
          unit={slider.unit}
          onChange={(v) => onChange(partId, slider.key, v)}
        />
      ))}
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="subtle" onClick={() => onReset(partId)}>
          بازنشانی این عضو
        </Button>
        {sided && (
          <Button size="sm" variant="subtle" onClick={() => onCopy(partId)}>
            کپی به سمت دیگر
          </Button>
        )}
      </div>
    </div>
  );
}
