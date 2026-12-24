// Equipment: one hand-held weight + optional bench and mat.
import { Chip } from '@/components/ui';
import { EQUIPMENT_OPTIONS } from './posePresets';

export function PropsPicker({ props, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {EQUIPMENT_OPTIONS.map((o) => (
        <Chip
          key={o.id}
          on={props.equipment === o.id}
          onClick={() => onChange({ equipment: o.id })}
        >
          {o.label}
        </Chip>
      ))}
      <span className="bg-line mx-1 h-5 w-px" />
      <Chip on={props.bench} onClick={() => onChange({ bench: !props.bench })}>
        نیمکت
      </Chip>
      <Chip on={props.mat} onClick={() => onChange({ mat: !props.mat })}>
        مت
      </Chip>
    </div>
  );
}
