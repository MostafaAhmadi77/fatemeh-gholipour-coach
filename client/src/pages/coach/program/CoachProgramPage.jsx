// "/coach/program/:athleteId?" — pick an athlete and write/send their program.
import { useNavigate, useParams } from 'react-router-dom';
import { Card, Loader, PageHeader, SelectField } from '@/components/ui';
import { useAthletes } from '@/hooks/api/useAthletes';
import { ProgramEditor } from '@/features/coach/ProgramEditor';

export default function CoachProgramPage() {
  const { athleteId } = useParams();
  const navigate = useNavigate();
  const { data: athletes = [], isLoading } = useAthletes();

  if (isLoading) return <Loader />;
  const athlete = athletes.find((a) => a.id === athleteId) ?? athletes[0];

  return (
    <div>
      <PageHeader
        title="برنامه‌نویسی"
        subtitle="برنامه را با قالب آماده یا از صفر بنویس و برای شاگرد بفرست."
      />
      <Card className="mb-4">
        <SelectField
          label="برنامه برای"
          value={athlete?.id ?? ''}
          onChange={(event) => navigate(`/coach/program/${event.target.value}`)}
        >
          {athletes.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name} · {a.goal}
            </option>
          ))}
        </SelectField>
      </Card>
      {athlete && (
        <ProgramEditor key={athlete.id} athleteId={athlete.id} athleteName={athlete.name} />
      )}
    </div>
  );
}
