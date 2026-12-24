// "/courses/:courseId" — one course: description, outcomes, syllabus, price and sign-up buttons.
import { Link, useParams } from 'react-router-dom';
import { LinkButton, Photo, PriceTag } from '@/components/site';
import { catalogImage } from '@/data/images';
import { Icon } from '@/components/ui';
import { courseCategories } from '@/data/catalog';
import { useCatalog } from '@/hooks/api/useCatalog';
import { toPersianDigits } from '@/utils/digits';

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const { courses, isLoading } = useCatalog();
  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <div className="container-site text-mute py-24 text-center">
        {isLoading ? 'در حال بارگذاری…' : 'این دوره پیدا نشد.'}{' '}
        <Link to="/courses" className="text-sage font-bold">
          همه دوره‌ها
        </Link>
      </div>
    );
  }
  const category = courseCategories.find((c) => c.id === course.category);
  const facts = [
    ['سطح', course.level],
    ['نوع برگزاری', course.format],
    ['مدت', `${toPersianDigits(course.durationWeeks)} هفته`],
    ['تعداد جلسات', toPersianDigits(course.lessons)],
  ];

  return (
    <article>
      <section className="bg-surface-raised">
        <div className="container-site grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <Link to={`/courses?cat=${course.category}`} className="text-sage text-sm">
              دوره‌ها / {category?.label}
            </Link>
            <h1 className="mt-3 text-4xl font-black leading-tight text-white sm:text-5xl">
              {course.title}
            </h1>
            <p className="text-soft mt-3 text-lg">{course.subtitle}</p>
            <p className="text-soft mt-5 leading-8">{course.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PriceTag value={course.price} className="text-white" />
              <LinkButton to={`/signup?course=${course.id}`}>ثبت‌نام در دوره</LinkButton>
              <LinkButton to="/booking" variant="outline">
                مشاوره قبل از ثبت‌نام
              </LinkButton>
            </div>
          </div>
          <Photo
            image={catalogImage('course', course)}
            className="aspect-[4/3]"
            label={category?.label}
            eager
          />
        </div>
      </section>

      <section className="container-site grid gap-10 py-16 lg:grid-cols-[1fr_320px]">
        <div>
          <h2 className="text-2xl font-black text-white">بعد از این دوره</h2>
          <ul className="mt-5 grid gap-3">
            {(course.outcomes ?? []).map((item) => (
              <li
                key={item}
                className="ring-line bg-surface-card flex items-start gap-3 rounded-2xl p-4 ring-1"
              >
                <Icon name="check" className="text-sage mt-0.5 h-5 w-5 shrink-0" />
                <span className="text-soft">{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-2xl font-black text-white">سرفصل‌ها</h2>
          <div className="mt-5 flex flex-col gap-3">
            {(course.syllabus ?? []).map((part) => (
              <details
                key={part.title}
                className="ring-line bg-surface-card group rounded-2xl p-5 ring-1"
                open
              >
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-white">
                  {part.title}
                  <Icon name="plus" className="h-4 w-4 transition group-open:rotate-45" />
                </summary>
                <ul className="text-soft marker:text-sage mt-3 list-inside list-disc space-y-1 text-sm">
                  {part.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>

        <aside className="bg-surface-card h-fit rounded-[26px] p-6 text-white lg:sticky lg:top-28">
          <h3 className="font-black">مشخصات دوره</h3>
          <dl className="divide-line mt-4 divide-y">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between py-3 text-sm">
                <dt className="text-mute">{label}</dt>
                <dd className="font-bold">{value}</dd>
              </div>
            ))}
          </dl>
          <LinkButton to={`/signup?course=${course.id}`} variant="gold" className="mt-5 w-full">
            ثبت‌نام
          </LinkButton>
        </aside>
      </section>
    </article>
  );
}
