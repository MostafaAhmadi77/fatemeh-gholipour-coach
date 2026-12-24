// "/courses" — دوره‌ها with a category menu and course cards.
import { BookingCta, CategoryMenu, PageIntro } from '@/components/site';
import { courseCategories } from '@/data/catalog';
import { CourseCard } from '@/features/catalog/CourseCard';
import { useCategoryFilter } from '@/features/catalog/useCategoryFilter';
import { useCatalog } from '@/hooks/api/useCatalog';

export default function CoursesPage() {
  const { courses } = useCatalog();
  const { menu, active, setActive, filtered } = useCategoryFilter(courses, courseCategories);
  const labelOf = (id) => courseCategories.find((c) => c.id === id)?.label ?? '';

  return (
    <>
      <PageIntro
        eyebrow="Courses"
        title="دوره‌ها"
        text="دوره‌های کوتاه و تخصصی؛ آنلاین یا حضوری. دسته مورد نظرت را انتخاب کن."
      />
      <section className="container-site py-12">
        <CategoryMenu items={menu} value={active} onChange={setActive} label="دسته‌بندی دوره‌ها" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} categoryLabel={labelOf(course.category)} />
          ))}
        </div>
        {!filtered.length && (
          <p className="text-taupe py-16 text-center">دوره‌ای در این دسته نیست.</p>
        )}
      </section>
      <BookingCta
        title="نمی‌دانی کدام دوره؟"
        text="با یک جلسه ارزیابی، بهترین مسیر را با هم انتخاب می‌کنیم."
      />
    </>
  );
}
