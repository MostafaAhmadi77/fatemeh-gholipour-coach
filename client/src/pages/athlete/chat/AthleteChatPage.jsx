// "/athlete/chat" — chat with the coach.
import { PageHeader } from '@/components/ui';
import { useCoachProfile, useMe } from '@/hooks/api/useAthletes';
import { ChatThread } from '@/features/chat/ChatThread';

export default function AthleteChatPage() {
  const { athleteId } = useMe();
  const coach = useCoachProfile();

  return (
    <div>
      <PageHeader title="چت با مربی" />
      <ChatThread
        athleteId={athleteId}
        me="athlete"
        title={coach.data?.name ?? 'فاطمه قلی‌پور'}
        subtitle={coach.data?.specialty}
      />
    </div>
  );
}
