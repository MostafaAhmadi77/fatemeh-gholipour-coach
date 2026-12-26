// Editable simple list (warm-up, corrective exercises): name + dose + note per row.
import { Button, Icon, TextField } from '@/components/ui';

export function AiItemList({ title, items, onChange }) {
  const update = (index, patch) =>
    onChange(items.map((it, i) => (i === index ? { ...it, ...patch } : it)));
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sage text-sm font-bold">{title}</p>
      {items.map((item, index) => (
        <div key={index} className="bg-ink/60 flex flex-wrap items-end gap-2 rounded-2xl p-2.5">
          <div className="min-w-[140px] flex-1">
            <TextField
              aria-label="نام"
              placeholder="نام حرکت"
              value={item.name}
              onChange={(e) => update(index, { name: e.target.value })}
            />
          </div>
          <div className="w-28">
            <TextField
              aria-label="مقدار"
              placeholder="مقدار"
              value={item.dose}
              onChange={(e) => update(index, { dose: e.target.value })}
            />
          </div>
          <button
            type="button"
            aria-label="حذف"
            className="text-danger mb-2.5"
            onClick={() => onChange(items.filter((_, i) => i !== index))}
          >
            <Icon name="x" />
          </button>
          <div className="basis-full">
            <TextField
              aria-label="توضیح"
              placeholder="توضیح"
              value={item.note}
              onChange={(e) => update(index, { note: e.target.value })}
            />
          </div>
        </div>
      ))}
      <Button
        size="sm"
        variant="ghost"
        className="self-start"
        onClick={() => onChange([...items, { name: '', dose: '', note: '' }])}
      >
        <Icon name="plus" className="h-4 w-4" /> افزودن
      </Button>
    </div>
  );
}
