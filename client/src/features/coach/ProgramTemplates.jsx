// "شروع سریع با قالب آماده" — three ready templates. Content: data/programTemplates.js
import { Button, Card } from '@/components/ui';
import { programTemplates } from '@/data/programTemplates';

export function ProgramTemplates({ onUse }) {
  return (
    <Card>
      <h3 className="mb-3 font-bold">شروع سریع با قالب آماده</h3>
      <div className="grid gap-3 sm:grid-cols-3">
        {programTemplates.map((template) => (
          <div
            key={template.id}
            className="bg-surface-raised/60 flex flex-col gap-1.5 rounded-2xl p-4"
          >
            <b>{template.name}</b>
            <span className="text-mute text-xs">{template.level}</span>
            <span className="text-soft text-xs">
              {template.program.days.map((d) => d.day).join('، ')}
            </span>
            <Button
              size="sm"
              variant="ghost"
              className="mt-1"
              onClick={() => onUse(template.program)}
            >
              استفاده از قالب
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}
