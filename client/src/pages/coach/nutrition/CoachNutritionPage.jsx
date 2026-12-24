// "/coach/nutrition/:athleteId?" — pick an athlete and write/send their nutrition plan.
import { useNavigate, useParams } from 'react-router-dom';
import { Card, EmptyState, Loader, PageHeader, SelectField } from '@/components/ui';
import { NutritionEditor } from '@/features/coach/NutritionEditor';
import { useAthletes } from '@/hooks/api/useAthletes';

export default function CoachNutritionPage() {
  const { athleteId } = useParams();
  const navigate = useNavigate();
  const { data: athletes = [], isLoading } = useAthletes();

  if (isLoading) return <Loader />;
  if (!athletes.length) return <EmptyState title="هنوز شاگردی ندارید" />;
  const athlete = athletes.find((a) => a.id === athleteId) ?? athletes[0];
  const hasModule = athlete.modules?.includes('nutrition');

  return (
    <div>
      <PageHeader
        title="برنامه غذایی"
        subtitle="برنامه غذایی را با قالب آماده یا از صفر بنویس و برای شاگرد بفرست."
      />
      <Card className="mb-4">
        <SelectField
          label="برنامه برای"
          value={athlete.id}
          onChange={(e) => navigate(`/coach/nutrition/${e.target.value}`)}
        >
          {athletes.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
              {a.modules?.includes('nutrition') ? '' : ' (بخش تغذیه در پنلش خاموش است)'}
            </option>
          ))}
        </SelectField>
        {!hasModule && (
          <p className="text-warn mt-2 text-xs">
            بخش «تغذیه» در پنل این شاگرد فعال نیست؛ از صفحه شاگرد می‌توانی روشنش کنی.
          </p>
        )}
      </Card>
      <NutritionEditor key={athlete.id} athleteId={athlete.id} athleteName={athlete.name} />
    </div>
  );
}
