// Collects data for the coach dashboard: every athlete's program, chat and form checks,
// turned into stats, a recent-activity feed and the latest form-check reports.
import { useQueries } from '@tanstack/react-query';
import { queryKeys } from '@/hooks/api/queryKeys';
import { useAthletes } from '@/hooks/api/useAthletes';
import { useUnreadCounts } from '@/hooks/api/useChat';
import { chatApi, formChecksApi, programsApi } from '@/services/api';
import { toPersianDigits } from '@/utils/digits';

export function useCoachOverview() {
  const { data: athletes = [], isLoading } = useAthletes();
  const unread = useUnreadCounts();

  const forEachAthlete = (key, fetch) =>
    athletes.map((athlete) => ({ queryKey: key(athlete.id), queryFn: () => fetch(athlete.id) }));
  const programs = useQueries({ queries: forEachAthlete(queryKeys.program, programsApi.get) });
  const chats = useQueries({ queries: forEachAthlete(queryKeys.chat, chatApi.list) });
  const formChecks = useQueries({
    queries: forEachAthlete(queryKeys.formChecks, formChecksApi.list),
  });

  const sentPrograms = programs.filter((q) => q.data?.sentAt).length;
  const unreadTotal = Object.values(unread.data ?? {}).reduce((sum, n) => sum + n, 0);

  const activity = [];
  athletes.forEach((athlete, index) => {
    (chats[index]?.data ?? []).forEach((message) =>
      activity.push({
        time: message.time,
        icon: 'chat',
        to: `/coach/chat/${athlete.id}`,
        text:
          message.from === 'athlete'
            ? `${athlete.name}: ${message.text}`
            : `شما به ${athlete.name}: ${message.text}`,
      }),
    );
    const program = programs[index]?.data;
    if (program?.sentAt) {
      activity.push({
        time: program.sentAt,
        icon: 'clip',
        to: `/coach/program/${athlete.id}`,
        text: `برنامه «${program.title}» برای ${athlete.name} ارسال شد`,
      });
    }
    const lastWeight = athlete.weights[athlete.weights.length - 1];
    if (lastWeight) {
      activity.push({
        time: lastWeight.date,
        icon: 'scale',
        to: `/coach/athletes/${athlete.id}`,
        text: `${athlete.name} وزن ${toPersianDigits(lastWeight.kg)} کیلو ثبت کرد`,
      });
    }
  });
  activity.sort((a, b) => (a.time < b.time ? 1 : -1));

  const latestReports = athletes
    .flatMap((athlete, index) =>
      (formChecks[index]?.data ?? []).map((report) => ({
        ...report,
        moveName: `${athlete.name} · ${report.moveName}`,
      })),
    )
    .sort((a, b) => (a.at < b.at ? 1 : -1))
    .slice(0, 4);

  return { isLoading, athletes, sentPrograms, unreadTotal, activity, latestReports };
}
