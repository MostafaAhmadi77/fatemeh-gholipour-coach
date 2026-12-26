// Result of one assistant request: needs assessment, verdict on the coach draft, coach-vs-assistant
// comparison, analysis, health notes, editable program, nutrition, the «دانلود PDF» button and review actions.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge, Button, Card, Icon } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useAssistantActions } from '@/hooks/api/useAssistant';
import { assistantApi } from '@/services/api';
import { toPersianDigits } from '@/utils/digits';
import { AiProgramEditor } from './AiProgramEditor';
import { AnalysisCard } from './AnalysisCard';
import { ChangesCard } from './ChangesCard';
import { ComparisonCard } from './ComparisonCard';
import { DemoBadge } from './DemoBadge';
import { GeneratingCard } from './GeneratingCard';
import { HealthNotesCard } from './HealthNotesCard';
import { NeedsCard } from './NeedsCard';
import { NutritionCard } from './NutritionCard';
import { STATUS_LABELS } from './RequestHistory';
import { ReviewActions } from './ReviewActions';
import { useAutoCompare } from './useAutoCompare';
import { VerdictCard } from './VerdictCard';

const copy = (value) => JSON.parse(JSON.stringify(value));

export function ResultView({ request, athleteName }) {
  const toast = useToast();
  const actions = useAssistantActions(request.athleteId);
  const latest = request.versions.at(-1);
  const [program, setProgram] = useState(() =>
    copy(request.finalProgram ?? request.editedProgram ?? latest.program),
  );
  const navigate = useNavigate();
  const comparing = useAutoCompare(request);
  const busy = Object.values(actions).some((m) => m.isPending);
  const status = STATUS_LABELS[request.status] ?? STATUS_LABELS.generated;

  const run = async (mutation, args, message) => {
    try {
      await mutation.mutateAsync({ id: request.id, ...args });
      if (message) toast(message);
    } catch (error) {
      toast(error.message);
    }
  };

  /** The PDF shows the coach's current edits, so they are saved (not sent) first. */
  async function openPdf() {
    try {
      if (request.status !== 'approved') await assistantApi.saveProgram(request.id, program);
    } catch (error) {
      toast(error.message);
    }
    navigate(`/coach/assistant/${request.id}/print`);
  }

  return (
    <div className="flex flex-col gap-4">
      <Card className="flex flex-wrap items-center gap-2">
        <b className="flex-1 text-sm">
          نتیجه برای {athleteName} · نسخه {toPersianDigits(request.versions.length)}
        </b>
        <Badge tone={status.tone}>{status.text}</Badge>
        <DemoBadge mode={latest.mode} model={latest.model} />
        <Button size="sm" variant="ghost" onClick={openPdf}>
          <Icon name="download" className="h-4 w-4" /> دانلود PDF
        </Button>
        {latest.examplesUsed > 0 && (
          <Badge tone="mute">{toPersianDigits(latest.examplesUsed)} نمونه قبلی به‌عنوان الگو</Badge>
        )}
        {latest.revisionComment && (
          <p className="text-mute basis-full text-xs">
            بازنویسی بر اساس: «{latest.revisionComment}»
          </p>
        )}
      </Card>

      {actions.revise.isPending ? (
        <GeneratingCard text="دستیار در حال بازنویسی برنامه با نظر شماست…" />
      ) : (
        <>
          <NeedsCard needs={latest.needs} />
          <VerdictCard verdict={latest.comparison?.verdict} />
          <ComparisonCard comparison={latest.comparison} comparing={comparing} />
          {!latest.comparison && <ChangesCard changes={latest.changes} />}
          {request.input.photos?.length > 0 && <AnalysisCard analysis={latest.analysis} />}
          <HealthNotesCard health={latest.health} />
          <AiProgramEditor program={program} onChange={setProgram} />
          <NutritionCard nutrition={latest.nutrition} />
        </>
      )}

      <ReviewActions
        request={request}
        busy={busy}
        onApprove={({ rating, feedback }) =>
          run(
            actions.approve,
            { program, rating: rating ?? undefined, feedback },
            `برنامه برای ${athleteName} ارسال شد ✅`,
          )
        }
        onRevise={(comment) => run(actions.revise, { comment }, 'نسخه جدید آماده شد')}
        onReject={(comment) =>
          run(actions.reject, { comment }, 'برنامه رد شد؛ دستیار از آن یاد می‌گیرد')
        }
        onRate={({ rating, feedback }) =>
          run(actions.rate, { rating, feedback }, 'بازخورد ثبت شد 🙏')
        }
      />
    </div>
  );
}
