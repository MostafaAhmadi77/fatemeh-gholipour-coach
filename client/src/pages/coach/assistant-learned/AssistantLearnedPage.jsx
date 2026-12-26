// "/coach/assistant/learned" — what the assistant learned: editable style guide + feedback stats.
import { Card, Loader, PageHeader, StatCard } from '@/components/ui';
import { LinkButton } from '@/components/site';
import { useAssistantLearned } from '@/hooks/api/useAssistant';
import { DemoBadge } from '@/features/assistant/DemoBadge';
import { StyleGuideEditor } from '@/features/assistant/StyleGuideEditor';
import { toPersianDigits } from '@/utils/digits';

export default function AssistantLearnedPage() {
  const { data, isLoading } = useAssistantLearned();
  if (isLoading || !data) return <Loader />;
  const { stats } = data;

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="آنچه دستیار یاد گرفته"
        subtitle="یادگیری از بازخوردهای شما: راهنمای سبک + برنامه‌های تأییدشده به‌عنوان الگو."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <DemoBadge mode={data.mode} model={data.model} />
            <LinkButton to="/coach/assistant" variant="dark" size="sm">
              بازگشت به دستیار
            </LinkButton>
          </div>
        }
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard value={toPersianDigits(stats.approved)} label="برنامه تأییدشده" highlight />
        <StatCard
          value={stats.avgRating ? toPersianDigits(stats.avgRating) : '—'}
          label="میانگین امتیاز"
        />
        <StatCard value={toPersianDigits(stats.revisions)} label="بازنویسی" />
        <StatCard value={toPersianDigits(stats.rejected)} label="رد شده" />
      </div>
      <StyleGuideEditor styleGuide={data.styleGuide} />
      <Card className="text-mute text-xs leading-7">
        نحوه یادگیری: دستیار مدل را آموزش (fine-tune) نمی‌دهد. هر بار که برنامه می‌سازد، راهنمای سبک
        بالا و ۲ تا ۳ برنامه تأییدشده مشابه (هم‌هدف، هم‌سطح، با کلمات مشترک) را به‌عنوان الگو
        می‌خواند. پس هرچه بیشتر تأیید، ویرایش و امتیاز بدهی، خروجی به سلیقه تو نزدیک‌تر می‌شود.
      </Card>
    </div>
  );
}
