// One-tap starting points: start from a library move, ready-made poses, whole-body orientation.
import { Chip, SelectField } from '@/components/ui';
import { ORIENTATIONS, POSE_PRESETS } from './posePresets';

export function QuickStart({ moves, templateId, onTemplate, onPreset, onOrientation }) {
  return (
    <div className="flex flex-col gap-3">
      <SelectField
        label="شروع از حرکت آماده"
        value={templateId}
        onChange={(e) => onTemplate(e.target.value)}
      >
        <option value="">— حرکت خالی (ایستاده) —</option>
        {moves.map((m) => (
          <option key={m.id} value={m.id}>
            {m.name}
            {m.custom ? ' (اختصاصی)' : ''}
          </option>
        ))}
      </SelectField>
      <div>
        <p className="text-soft mb-1.5 text-[12.5px]">ژست آماده برای همین فریم</p>
        <div className="flex flex-wrap gap-1.5">
          {POSE_PRESETS.map((preset) => (
            <Chip key={preset.id} onClick={() => onPreset(preset)}>
              {preset.label}
            </Chip>
          ))}
        </div>
      </div>
      <div>
        <p className="text-soft mb-1.5 text-[12.5px]">وضعیت کل بدن</p>
        <div className="flex flex-wrap gap-1.5">
          {ORIENTATIONS.map((o) => (
            <Chip key={o.id} onClick={() => onOrientation(o)}>
              {o.label}
            </Chip>
          ))}
        </div>
      </div>
    </div>
  );
}
