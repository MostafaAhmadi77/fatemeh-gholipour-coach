// Coach card on the athlete page: program type + which dashboard modules this athlete sees.
// Picking a program type pre-selects its default modules; the coach can then fine-tune.
import { useEffect, useState } from 'react';
import { Button, Card, CardTitle, Chip, SelectField } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { optionalModules } from '@/data/athleteModules';
import { useUpdateAthlete } from '@/hooks/api/useAthletes';
import { useCatalog } from '@/hooks/api/useCatalog';

export function AthleteSettings({ athlete }) {
  const toast = useToast();
  const { programTypes } = useCatalog();
  const update = useUpdateAthlete(athlete.id);
  const [programTypeId, setProgramTypeId] = useState(athlete.programTypeId ?? '');
  const [modules, setModules] = useState(athlete.modules ?? []);

  useEffect(() => {
    setProgramTypeId(athlete.programTypeId ?? '');
    setModules(athlete.modules ?? []);
  }, [athlete]);

  function pickProgram(id) {
    setProgramTypeId(id);
    const defaults = programTypes.find((p) => p.id === id)?.modules;
    if (defaults) setModules(defaults);
  }
  const toggle = (id) =>
    setModules((list) => (list.includes(id) ? list.filter((m) => m !== id) : [...list, id]));

  async function save() {
    await update.mutateAsync({ programTypeId, modules });
    toast('پنل شاگرد به‌روز شد ✅');
  }

  return (
    <Card className="flex flex-col gap-4">
      <CardTitle>نوع برنامه و بخش‌های پنل</CardTitle>
      <SelectField
        label="نوع برنامه"
        value={programTypeId}
        onChange={(e) => pickProgram(e.target.value)}
      >
        {programTypes.map((p) => (
          <option key={p.id} value={p.id}>
            {p.title}
          </option>
        ))}
      </SelectField>
      <div>
        <p className="text-soft mb-2 text-[13px]">
          بخش‌هایی که شاگرد در پنلش می‌بیند (امروز و چت همیشه هست):
        </p>
        <div className="flex flex-wrap gap-2">
          {optionalModules.map((m) => (
            <Chip key={m.id} on={modules.includes(m.id)} onClick={() => toggle(m.id)}>
              {m.label}
            </Chip>
          ))}
        </div>
      </div>
      <Button size="sm" className="self-start" onClick={save} disabled={update.isPending}>
        ذخیره تنظیمات پنل
      </Button>
    </Card>
  );
}
