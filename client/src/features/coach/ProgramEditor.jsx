// Coach writes (or loads a template into) an athlete's program and sends it.
import { useEffect, useState } from 'react';
import { Button, Card, Icon, TextAreaField, TextField } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { emptyProgram } from '@/data/programTemplates';
import { useMoves } from '@/hooks/api/useMoves';
import { useProgram, useSendProgram } from '@/hooks/api/usePrograms';
import { WEEK_DAYS } from '@/utils/dates';
import { DayEditor } from './DayEditor';
import { ProgramTemplates } from './ProgramTemplates';

const copy = (value) => JSON.parse(JSON.stringify(value));

export function ProgramEditor({ athleteId, athleteName }) {
  const toast = useToast();
  const { moves } = useMoves();
  const current = useProgram(athleteId);
  const sendProgram = useSendProgram(athleteId);
  const [program, setProgram] = useState(emptyProgram);

  // start from the athlete's current program when it loads
  useEffect(() => {
    if (current.data) setProgram(copy(current.data));
    else if (current.isFetched) setProgram(emptyProgram());
  }, [current.data, current.isFetched, athleteId]);

  const updateDay = (index, patch) =>
    setProgram((p) => ({
      ...p,
      days: p.days.map((day, i) => (i === index ? { ...day, ...patch } : day)),
    }));
  const removeDay = (index) =>
    setProgram((p) => ({ ...p, days: p.days.filter((_, i) => i !== index) }));
  function addDay() {
    const used = new Set(program.days.map((d) => d.day));
    const freeDay = WEEK_DAYS.find((name) => !used.has(name)) ?? 'شنبه';
    setProgram({ ...program, days: [...program.days, { day: freeDay, exercises: [] }] });
  }

  async function send() {
    if (!program.title.trim()) return toast('عنوان برنامه را بنویس');
    if (!program.days.some((d) => d.exercises.length)) return toast('حداقل یک حرکت اضافه کن');
    try {
      await sendProgram.mutateAsync({ ...program, title: program.title.trim() });
      toast(`برنامه برای ${athleteName} ارسال شد ✅`);
    } catch (error) {
      toast(error.message);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <ProgramTemplates onUse={(template) => setProgram(copy(template))} />

      <Card className="flex flex-col gap-3">
        <TextField
          label="عنوان برنامه"
          value={program.title}
          onChange={(event) => setProgram({ ...program, title: event.target.value })}
          placeholder="مثلاً برنامه کاهش وزن · ماه اول"
        />
        <TextAreaField
          label="توضیح برای شاگرد"
          value={program.note}
          onChange={(event) => setProgram({ ...program, note: event.target.value })}
        />
      </Card>

      {program.days.map((day, index) => (
        <DayEditor
          key={index}
          day={day}
          moves={moves}
          onChange={(patch) => updateDay(index, patch)}
          onRemove={() => removeDay(index)}
        />
      ))}

      <div className="flex flex-wrap gap-2">
        <Button variant="ghost" onClick={addDay}>
          <Icon name="plus" className="h-4 w-4" /> افزودن روز
        </Button>
        <Button onClick={send} disabled={sendProgram.isPending}>
          ارسال برنامه برای {athleteName}
        </Button>
      </div>
    </div>
  );
}
