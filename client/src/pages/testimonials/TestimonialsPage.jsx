// "/testimonials" — رضایت مشتری‌ها: rating summary, before/after placeholders, filterable quotes.
import { BookingCta, CategoryMenu, PageIntro, SectionHeading, StarRating } from '@/components/site';
import {
  satisfactionSummary,
  testimonialCategories,
  testimonials,
  transformations,
} from '@/data/testimonials';
import { useCategoryFilter } from '@/features/catalog/useCategoryFilter';
import { TestimonialCard } from '@/features/testimonials/TestimonialCard';
import { TransformationCard } from '@/features/testimonials/TransformationCard';

export default function TestimonialsPage() {
  const { menu, active, setActive, filtered } = useCategoryFilter(
    testimonials,
    testimonialCategories,
  );

  return (
    <>
      <PageIntro
        eyebrow="Client love"
        title="رضایت شاگردان، بهترین معرفی ماست"
        text="تجربه واقعی زن‌هایی که مسیرشان را با برنامه اختصاصی و همراهی آنلاین طی کردند."
      >
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <div className="bg-ivory shadow-soft flex items-center gap-3 rounded-full px-5 py-3">
            <b className="text-espresso text-2xl">{satisfactionSummary.rating}</b>
            <StarRating value={5} />
            <span className="text-taupe text-xs">از {satisfactionSummary.reviews} نظر</span>
          </div>
        </div>
      </PageIntro>

      <section className="container-site grid gap-4 py-14 sm:grid-cols-3">
        {satisfactionSummary.stats.map((stat) => (
          <div key={stat.label} className="bg-espresso text-ivory rounded-[24px] p-6">
            <p className="text-gold text-3xl font-black">{stat.value}</p>
            <p className="text-mute mt-1 text-sm">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="container-site pb-16">
        <SectionHeading
          eyebrow="Before · After"
          title="تغییرها"
          text="جای عکس‌های واقعی (با رضایت شاگردان) آماده است."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {transformations.map((item) => (
            <TransformationCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      <section className="container-site pb-20">
        <SectionHeading eyebrow="Stories" title="داستان‌ها" />
        <div className="mt-8">
          <CategoryMenu items={menu} value={active} onChange={setActive} label="نوع برنامه" />
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <TestimonialCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      <BookingCta title="داستان بعدی، داستان توست" />
    </>
  );
}
