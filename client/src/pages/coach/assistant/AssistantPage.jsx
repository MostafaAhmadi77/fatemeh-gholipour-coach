// "/coach/assistant" — AI coach assistant: pick athlete → photos → draft → generate → review/approve.
// URL keeps the state: ?athlete=<id>&request=<id> (so a request can be reopened from history).
import { useSearchParams } from 'react-router-dom';
import { Button, Card, CardTitle, Icon, Loader, PageHeader, SelectField } from '@/components/ui';
import { LinkButton } from '@/components/site';
import { useAthletes } from '@/hooks/api/useAthletes';
import {
  useAssistantRequest,
  useAssistantRequests,
  useAssistantStatus,
} from '@/hooks/api/useAssistant';
import { DemoBadge } from '@/features/assistant/DemoBadge';
import { NewRequestForm } from '@/features/assistant/NewRequestForm';
import { RequestHistory } from '@/features/assistant/RequestHistory';
import { ResultView } from '@/features/assistant/ResultView';

export default function AssistantPage() {
  const [params, setParams] = useSearchParams();
  const { data: athletes = [], isLoading } = useAthletes();
  const status = useAssistantStatus();
  const athlete = athletes.find((a) => a.id === params.get('athlete')) ?? athletes[0];
  const requestId = params.get('request');
  const history = useAssistantRequests(athlete?.id);
  const request = useAssistantRequest(requestId);

  const go = (next) => setParams(Object.fromEntries(Object.entries(next).filter(([, v]) => v)));

  if (isLoading) return <Loader />;

  return (
    <div>
      <PageHeader
        title="دستیار هوش مصنوعی"
        subtitle="عکس‌ها و پیش‌نویس برنامه را بده؛ دستیار تحلیل بدنی و برنامه اصولی می‌نویسد، تو بررسی و تأیید می‌کنی."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <DemoBadge {...status.data} />
            <LinkButton to="/coach/assistant/learned" variant="dark" size="sm">
              آنچه دستیار یاد گرفته
            </LinkButton>
          </div>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="flex min-w-0 flex-col gap-4">
          <Card className="flex flex-col gap-3">
            <CardTitle>
              <span className="text-sage">۱.</span> انتخاب شاگرد
            </CardTitle>
            <SelectField
              aria-label="شاگرد"
              value={athlete?.id ?? ''}
              onChange={(e) => go({ athlete: e.target.value })}
            >
              {athletes.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </SelectField>
          </Card>

          {requestId ? (
            <>
              <Button
                variant="ghost"
                className="self-start"
                onClick={() => go({ athlete: athlete?.id })}
              >
                <Icon name="plus" className="h-4 w-4" /> درخواست جدید
              </Button>
              {request.isLoading ? (
                <Loader />
              ) : request.data ? (
                <ResultView
                  key={`${request.data.id}-${request.data.versions.length}`}
                  request={request.data}
                  athleteName={athletes.find((a) => a.id === request.data.athleteId)?.name ?? ''}
                />
              ) : (
                <Card className="text-mute text-sm">این درخواست پیدا نشد.</Card>
              )}
            </>
          ) : (
            athlete && (
              <NewRequestForm
                key={athlete.id}
                athleteId={athlete.id}
                onCreated={(id) => go({ athlete: athlete.id, request: id })}
              />
            )
          )}
        </div>

        <aside className="min-w-0">
          <RequestHistory
            requests={history.data ?? []}
            activeId={requestId}
            onOpen={(id) => go({ athlete: athlete?.id, request: id })}
          />
        </aside>
      </div>
    </div>
  );
}
