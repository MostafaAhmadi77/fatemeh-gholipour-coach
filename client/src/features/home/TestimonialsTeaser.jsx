// Three client quotes on the home page, linking to /testimonials.
import { LinkButton, SectionHeading } from '@/components/site';
import { TestimonialCard } from '@/features/testimonials/TestimonialCard';
import { satisfactionSummary, testimonials } from '@/data/testimonials';

export function TestimonialsTeaser() {
  return (
    <section className="container-site py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Kind words"
          title="از زبان شاگردان"
          text={`میانگین امتیاز ${satisfactionSummary.rating} از ${satisfactionSummary.reviews} نظر`}
        />
        <LinkButton to="/testimonials" variant="outline">
          همه نظرها
        </LinkButton>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {testimonials.slice(0, 3).map((item) => (
          <TestimonialCard key={item.name} item={item} />
        ))}
      </div>
    </section>
  );
}
