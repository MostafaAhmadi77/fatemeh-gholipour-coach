// Edit form (inside a modal) for one course or program type.
import { useState } from 'react';
import { Button, Chip, SelectField, TextAreaField, TextField } from '@/components/ui';
import { optionalModules } from '@/data/athleteModules';
import { parseNumber } from '@/utils/digits';
import { CATALOG_KINDS, listToText, textToList } from './catalogFields';

export function CatalogItemForm({ kind, item, onSave, onCancel, busy }) {
  const config = CATALOG_KINDS[kind];
  const [draft, setDraft] = useState(() => ({
    ...item,
    ...Object.fromEntries(config.lists.map(([key]) => [key, listToText(item[key])])),
  }));
  const [error, setError] = useState();
  const set = (key) => (event) => setDraft((d) => ({ ...d, [key]: event.target.value }));
  const toggleModule = (id) =>
    setDraft((d) => ({
      ...d,
      modules: d.modules.includes(id) ? d.modules.filter((m) => m !== id) : [...d.modules, id],
    }));

  function submit(event) {
    event.preventDefault();
    if (draft.title.trim().length < 2) return setError('عنوان را بنویس.');
    const saved = { ...draft, title: draft.title.trim() };
    for (const [key] of config.numbers) saved[key] = parseNumber(draft[key]) || 0;
    for (const [key] of config.lists) saved[key] = textToList(draft[key]);
    onSave(saved);
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <TextField label="عنوان" value={draft.title} onChange={set('title')} error={error} />
      <SelectField label="دسته‌بندی" value={draft.category} onChange={set('category')}>
        {config.categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.label}
          </option>
        ))}
      </SelectField>
      {config.text.map(([key, label]) => (
        <TextField key={key} label={label} value={draft[key] ?? ''} onChange={set(key)} />
      ))}
      <TextAreaField
        label="توضیحات"
        value={draft.description ?? ''}
        onChange={set('description')}
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {config.numbers.map(([key, label]) => (
          <TextField
            key={key}
            label={label}
            inputMode="numeric"
            dir="ltr"
            value={draft[key] ?? ''}
            onChange={set(key)}
          />
        ))}
      </div>
      {config.lists.map(([key, label]) => (
        <TextAreaField key={key} label={label} value={draft[key]} onChange={set(key)} />
      ))}
      {config.hasModules && (
        <div>
          <p className="text-soft mb-2 text-[13px]">بخش‌های پیش‌فرض پنل شاگردان این برنامه:</p>
          <div className="flex flex-wrap gap-2">
            {optionalModules.map((m) => (
              <Chip
                key={m.id}
                on={draft.modules?.includes(m.id)}
                onClick={() => toggleModule(m.id)}
              >
                {m.label}
              </Chip>
            ))}
          </div>
        </div>
      )}
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={!!draft.featured}
          onChange={(e) => setDraft((d) => ({ ...d, featured: e.target.checked }))}
          className="accent-sage h-4 w-4"
        />
        ویژه (در صفحه اصلی / برچسب محبوب)
      </label>
      <div className="mt-2 flex gap-2">
        <Button type="submit" disabled={busy}>
          ذخیره
        </Button>
        <Button variant="ghost" onClick={onCancel}>
          انصراف
        </Button>
      </div>
    </form>
  );
}
