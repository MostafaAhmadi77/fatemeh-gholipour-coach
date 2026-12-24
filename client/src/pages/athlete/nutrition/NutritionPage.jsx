// "/athlete/nutrition" — the nutrition plan the coach sent (only for programs with nutrition).
import { Card, EmptyState, Loader, PageHeader, StatCard, Icon } from '@/components/ui';
import { MealList } from '@/features/nutrition/MealList';
import { useMe } from '@/hooks/api/useAthletes';
import { useNutrition } from '@/hooks/api/useNutrition';
import { longDate } from '@/utils/dates';
import { toPersianDigits } from '@/utils/digits';

export default function NutritionPage() {
  const { athleteId } = useMe();
  const { data: plan, isLoading } = useNutrition(athleteId);

  if (isLoading) return <Loader />;
  if (!plan) {
    return (
      <EmptyState title="برنامه غذایی هنوز ارسال نشده">
        مربی به‌زودی برنامه غذایی‌ات را می‌فرستد.
      </EmptyState>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title={plan.title} subtitle={`ارسال‌شده در ${longDate(plan.sentAt)}`} />
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <StatCard
          highlight
          value={toPersianDigits(plan.calories ?? '—')}
          label="کالری روزانه"
          icon={<Icon name="bolt" />}
        />
        <StatCard
          value={toPersianDigits(plan.protein ?? '—')}
          label="پروتئین (گرم)"
          icon={<Icon name="leaf" />}
        />
        <StatCard
          value={toPersianDigits(plan.meals.length)}
          label="وعده"
          icon={<Icon name="clock" />}
        />
      </div>
      {plan.note && <Card className="text-soft text-sm leading-7">📝 {plan.note}</Card>}
      <Card>
        <h2 className="mb-4 text-lg font-bold">وعده‌های روز</h2>
        <MealList meals={plan.meals} />
      </Card>
    </div>
  );
}
