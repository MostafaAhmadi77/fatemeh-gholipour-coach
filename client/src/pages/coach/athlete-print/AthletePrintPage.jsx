// "/coach/athletes/:id/print" — printable / downloadable PDF of an athlete's CURRENT program and
// nutrition plan (whatever was last sent, by hand or by the assistant), with height/weight/BMI.
import { useRef } from 'react';
import { useParams } from 'react-router-dom';
import { EmptyState, Loader } from '@/components/ui';
import { site } from '@/config/site';
import { docFromCurrentPlan } from '@/features/programPdf/buildDocument';
import { PrintToolbar } from '@/features/programPdf/PrintToolbar';
import { ProgramDocument } from '@/features/programPdf/ProgramDocument';
import { useAthlete, useCoachProfile } from '@/hooks/api/useAthletes';
import { useMoves } from '@/hooks/api/useMoves';
import { useNutrition } from '@/hooks/api/useNutrition';
import { useProgram } from '@/hooks/api/usePrograms';

export default function AthletePrintPage() {
  const { id } = useParams();
  const docRef = useRef(null);
  const athlete = useAthlete(id);
  const program = useProgram(id);
  const nutrition = useNutrition(id);
  const coach = useCoachProfile();
  const { byId } = useMoves();

  if (athlete.isLoading || program.isLoading || nutrition.isLoading) return <Loader />;
  if (!athlete.data) return <EmptyState title="شاگرد پیدا نشد" />;
  if (!program.data) return <EmptyState title="هنوز برنامه‌ای برای این شاگرد ارسال نشده" />;

  const doc = docFromCurrentPlan({
    athlete: athlete.data,
    program: program.data,
    nutrition: nutrition.data,
    nameOf: (moveId) => byId(moveId).name,
    coachName: coach.data?.name ?? site.coachName,
  });
  return (
    <div className="min-h-screen bg-white pb-10">
      <PrintToolbar docRef={docRef} fileName={`program-${athlete.data.name}.pdf`} />
      <ProgramDocument doc={doc} docRef={docRef} />
    </div>
  );
}
