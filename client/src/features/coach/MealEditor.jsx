// One meal in the nutrition editor: name, time and its food items (one per line).
import { Button, Card, Icon, TextAreaField, TextField } from '@/components/ui';

export function MealEditor({ meal, onChange, onRemove }) {
  return (
    <Card className="flex flex-col gap-3">
      <div className="grid grid-cols-[1fr_110px_auto] items-end gap-2">
        <TextField
          label="وعده"
          value={meal.name}
          onChange={(e) => onChange({ name: e.target.value })}
        />
        <TextField
          label="ساعت"
          dir="ltr"
          type="time"
          value={meal.time ?? ''}
          onChange={(e) => onChange({ time: e.target.value })}
        />
        <Button variant="danger" size="sm" onClick={onRemove} aria-label="حذف وعده">
          <Icon name="trash" className="h-4 w-4" />
        </Button>
      </div>
      <TextAreaField
        label="اقلام (هر خط یک مورد)"
        value={meal.items.join('\n')}
        onChange={(e) => onChange({ items: e.target.value.split('\n') })}
        onBlur={(e) =>
          onChange({
            items: e.target.value
              .split('\n')
              .map((s) => s.trim())
              .filter(Boolean),
          })
        }
      />
    </Card>
  );
}
