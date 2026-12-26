// "/coach/assistant/:id/print" — printable / downloadable PDF of one AI assistant request
// (the coach's edited or approved version). Opened from the «دانلود PDF» button on the result.
import { useRef } from 'react';
import { useParams } from 'react-router-dom';
import { EmptyState, Loader } from '@/components/ui';
import { site } from '@/config/site';
import { docFromRequest } from '@/features/programPdf/buildDocument';
import { PrintToolbar } from '@/features/programPdf/PrintToolbar';
import { ProgramDocument } from '@/features/programPdf/ProgramDocument';
import { useAssistantRequest } from '@/hooks/api/useAssistant';
import { useAthlete, useCoachProfile } from '@/hooks/api/useAthletes';

export default function AssistantPrintPage() {
  const { id } = useParams();
  const docRef = useRef(null);
  const request = useAssistantRequest(id);
  const athlete = useAthlete(request.data?.athleteId);
  const coach = useCoachProfile();

  if (request.isLoading || athlete.isLoading) return <Loader />;
  if (!request.data) return <EmptyState title="این درخواست پیدا نشد" />;

  const doc = docFromRequest(request.data, {
    athlete: athlete.data,
    coachName: coach.data?.name ?? site.coachName,
  });
  return (
    <div className="min-h-screen bg-white pb-10">
      <PrintToolbar docRef={docRef} fileName={`program-${athlete.data?.name ?? 'athlete'}.pdf`} />
      <ProgramDocument doc={doc} docRef={docRef} />
    </div>
  );
}
