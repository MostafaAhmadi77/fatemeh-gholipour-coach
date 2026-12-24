// Coach writes (or starts from a template) an athlete's nutrition plan and sends it.
import { useEffect, useState } from 'react';
import { Button, Card, Chip, Icon, TextAreaField, TextField } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { emptyNutrition, nutritionTemplates } from '@/data/nutritionTemplates';
import { useNutrition, useSendNutrition } from '@/hooks/api/useNutrition';
import { parseNumber } from '@/utils/digits';
import { MealEditor } from './MealEditor';

const copy = (value) => JSON.parse(JSON.stringify(value));

export function NutritionEditor({ athleteId, athleteName }) {
  const toast = useToast();
  const current = useNutrition(athleteId);
  const send = useSendNutrition(athleteId);
  const [plan, setPlan] = useState(emptyNutrition);

  useEffect(() => {
    if (current.data) setPlan(copy(current.data));
    else if (current.isFetched) setPlan(emptyNutrition());
  }, [current.data, current.isFetched, athleteId]);

  const updateMeal = (index, patch) =>
    setPlan((p) => ({
      ...p,
      meals: p.meals.map((m, i) => (i === index ? { ...m, ...patch } : m)),
    }));
  const removeMeal = (index) =>
    setPlan((p) => ({ ...p, meals: p.meals.filter((_, i) => i !== index) }));
  const addMeal = () =>
    setPlan((p) => ({ ...p, meals: [...p.meals, { name: 'وعده جدید', time: '', items: [] }] }));

  async function submit() {
    const meals = plan.meals.map((m) => ({
      ...m,
      items: m.items.map((s) => s.trim()).filter(Boolean),
    }));
    if (!plan.title.trim()) return toast('عنوان برنامه غذایی را بنویس');
    if (!meals.some((m) => m.items.length)) return toast('حداقل یک قلم غذا اضافه کن');
    try {
      await send.mutateAsync({
        ...plan,
        title: plan.title.trim(),
        calories: parseNumber(plan.calories) || null,
        protein: parseNumber(plan.protein) || null,
        meals,
      });
      toast(`برنامه غذایی برای ${athleteName} ارسال شد ✅`);
    } catch (error) {
      toast(error.message);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <p className="mb-2 text-sm font-bold">شروع سریع با قالب آماده</p>
        <div className="flex flex-wrap gap-2">
          {nutritionTemplates.map((t) => (
            <Chip key={t.id} onClick={() => setPlan(copy(t.plan))}>
              {t.name}
            </Chip>
          ))}
        </div>
      </Card>
      <Card className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
        <TextField
          label="عنوان"
          value={plan.title}
          onChange={(e) => setPlan({ ...plan, title: e.target.value })}
        />
        <TextField
          label="کالری روزانه"
          inputMode="numeric"
          dir="ltr"
          value={plan.calories ?? ''}
          onChange={(e) => setPlan({ ...plan, calories: e.target.value })}
        />
        <TextField
          label="پروتئین (گرم)"
          inputMode="numeric"
          dir="ltr"
          value={plan.protein ?? ''}
          onChange={(e) => setPlan({ ...plan, protein: e.target.value })}
        />
        <div className="sm:col-span-3">
          <TextAreaField
            label="توضیح برای شاگرد"
            value={plan.note}
            onChange={(e) => setPlan({ ...plan, note: e.target.value })}
          />
        </div>
      </Card>
      {plan.meals.map((meal, index) => (
        <MealEditor
          key={index}
          meal={meal}
          onChange={(patch) => updateMeal(index, patch)}
          onRemove={() => removeMeal(index)}
        />
      ))}
      <div className="flex flex-wrap gap-2">
        <Button variant="ghost" onClick={addMeal}>
          <Icon name="plus" className="h-4 w-4" /> افزودن وعده
        </Button>
        <Button onClick={submit} disabled={send.isPending}>
          ارسال برنامه غذایی برای {athleteName}
        </Button>
      </div>
    </div>
  );
}
