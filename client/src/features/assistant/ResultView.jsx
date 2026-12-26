// Result of one assistant request: analysis, editable program, changes, and the review actions.
import { useState } from 'react';
import { Badge, Card } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useAssistantActions } from '@/hooks/api/useAssistant';
import { toPersianDigits } from '@/utils/digits';
import { AiProgramEditor } from './AiProgramEditor';
import { AnalysisCard } from './AnalysisCard';
import { ChangesCard } from './ChangesCard';
import { DemoBadge } from './DemoBadge';
import { GeneratingCard } from './GeneratingCard';
import { STATUS_LABELS } from './RequestHistory';
import { ReviewActions } from './ReviewActions';

const copy = (value) => JSON.parse(JSON.stringify(value));

export function ResultView({ request, athleteName }) {
  const toast = useToast();
  const actions = useAssistantActions(request.athleteId);
  const latest = request.versions.at(-1);
  const [program, setProgram] = useState(() => copy(request.finalProgram ?? latest.program));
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

  return (
    <div className="flex flex-col gap-4">
      <Card className="flex flex-wrap items-center gap-2">
        <b className="flex-1 text-sm">
          نتیجه برای {athleteName} · نسخه {toPersianDigits(request.versions.length)}
        </b>
        <Badge tone={status.tone}>{status.text}</Badge>
        <DemoBadge mode={latest.mode} model={latest.model} />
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
          <AnalysisCard analysis={latest.analysis} />
          <ChangesCard changes={latest.changes} />
          <AiProgramEditor program={program} onChange={setProgram} />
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
