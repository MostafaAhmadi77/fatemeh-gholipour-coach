// "/coach/chat/:athleteId?" — athlete list with unread badges + the selected chat thread.
import { useNavigate, useParams } from 'react-router-dom';
import { Avatar, Badge, Card, EmptyState, Loader, PageHeader } from '@/components/ui';
import { useAthletes } from '@/hooks/api/useAthletes';
import { useUnreadCounts } from '@/hooks/api/useChat';
import { ChatThread } from '@/features/chat/ChatThread';
import { cn } from '@/utils/cn';
import { toPersianDigits } from '@/utils/digits';

export default function CoachChatPage() {
  const { athleteId } = useParams();
  const navigate = useNavigate();
  const { data: athletes = [], isLoading } = useAthletes();
  const unread = useUnreadCounts();

  if (isLoading) return <Loader />;
  const selected = athletes.find((a) => a.id === athleteId) ?? athletes[0];

  return (
    <div>
      <PageHeader title="چت با شاگردان" />
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Card className="flex gap-2 overflow-x-auto p-3 lg:flex-col">
          {athletes.map((athlete) => (
            <button
              key={athlete.id}
              type="button"
              onClick={() => navigate(`/coach/chat/${athlete.id}`)}
              className={cn(
                'flex shrink-0 items-center gap-3 rounded-2xl p-2.5 text-right transition',
                selected?.id === athlete.id
                  ? 'bg-sage/10 ring-sage ring-1'
                  : 'hover:bg-surface-raised',
              )}
            >
              <Avatar name={athlete.name} size={36} />
              <span className="flex-1 text-sm font-bold">{athlete.name}</span>
              {unread.data?.[athlete.id] ? (
                <Badge>{toPersianDigits(unread.data[athlete.id])}</Badge>
              ) : null}
            </button>
          ))}
        </Card>
        {selected ? (
          <ChatThread
            key={selected.id}
            athleteId={selected.id}
            me="coach"
            title={selected.name}
            subtitle={toPersianDigits(selected.phone)}
          />
        ) : (
          <EmptyState title="هنوز شاگردی ندارید" />
        )}
      </div>
    </div>
  );
}
