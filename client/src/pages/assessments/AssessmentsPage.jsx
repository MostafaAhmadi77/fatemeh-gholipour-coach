// "/assessments" — آنالیز و معاینات: each assessment, what it includes, price and booking link.
import { BookingCta, PageIntro } from '@/components/site';
import { AssessmentCard } from '@/features/catalog/AssessmentCard';
import { useCatalog } from '@/hooks/api/useCatalog';

export default function AssessmentsPage() {
  const { assessments } = useCatalog();

  return (
    <>
      <PageIntro
        eyebrow="Analysis & assessments"
        title="آنالیز و معاینات"
        text="قبل از هر برنامه، بدنت را دقیق می‌سنجیم: ترکیب بدن، پاسچر، الگوهای حرکتی و آمادگی جسمانی. نتیجه هر معاینه به‌صورت گزارش مکتوب تحویل داده می‌شود."
      />
      <section className="container-site flex flex-col gap-5 py-14">
        {assessments.map((assessment, index) => (
          <AssessmentCard key={assessment.id} assessment={assessment} index={index} />
        ))}
      </section>
      <BookingCta title="وقت معاینه‌ات را همین حالا رزرو کن" />
    </>
  );
}
