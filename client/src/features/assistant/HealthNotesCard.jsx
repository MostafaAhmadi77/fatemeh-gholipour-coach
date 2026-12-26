// Lab findings read from the selected medical tests + medical considerations + "see a doctor" note.
import { Badge, Card, CardTitle } from '@/components/ui';

export const LAB_TONES = { پایین: 'warn', بالا: 'danger', نرمال: 'gold', نامشخص: 'mute' };

export function HealthNotesCard({ health }) {
  if (!health) return null;
  const { labFindings, considerations, doctorNote } = health;
  if (!labFindings.length && !considerations.length && !doctorNote) return null;
  return (
    <Card className="flex flex-col gap-4">
      <CardTitle>آزمایش‌ها و ملاحظات پزشکی</CardTitle>
      {doctorNote && (
        <p className="bg-danger/10 text-danger rounded-xl px-3 py-2 text-xs leading-6">
          🩺 {doctorNote}
        </p>
      )}
      {labFindings.length > 0 && (
        <ul className="flex flex-col gap-2">
          {labFindings.map((f, i) => (
            <li key={i} className="bg-ink/60 rounded-xl p-3">
              <div className="flex flex-wrap items-center gap-2">
                <b className="text-sm">{f.marker}</b>
                {f.value && (
                  <span className="text-mute text-xs" dir="ltr">
                    {f.value}
                  </span>
                )}
                <Badge tone={LAB_TONES[f.status]}>{f.status}</Badge>
              </div>
              {f.note && <p className="text-mute mt-1 text-xs leading-6">{f.note}</p>}
            </li>
          ))}
        </ul>
      )}
      {considerations.length > 0 && (
        <ul className="text-soft list-disc ps-5 text-sm leading-7">
          {considerations.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      )}
      <p className="text-mute text-[11px]">این بخش تشخیص پزشکی نیست.</p>
    </Card>
  );
}
