// "/programs" — نوع برنامه‌ها with a category menu, program cards and a short "how it works".
import { BookingCta, CategoryMenu, PageIntro } from '@/components/site';
import { programCategories } from '@/data/catalog';
import { ProgramCard } from '@/features/catalog/ProgramCard';
import { useCategoryFilter } from '@/features/catalog/useCategoryFilter';
import { useCatalog } from '@/hooks/api/useCatalog';

export default function ProgramsPage() {
  const { programTypes } = useCatalog();
  const { menu, active, setActive, filtered } = useCategoryFilter(programTypes, programCategories);

  return (
    <>
      <PageIntro
        eyebrow="Program types"
        title="نوع برنامه‌ها"
        text="هر برنامه ماهانه است و بعد از ارزیابی، مخصوص تو نوشته می‌شود. پنل شخصی‌ات هم دقیقاً بر اساس برنامه‌ات چیده می‌شود."
      />
      <section className="container-site py-12">
        <CategoryMenu
          items={menu}
          value={active}
          onChange={setActive}
          label="دسته‌بندی برنامه‌ها"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </section>
      <BookingCta />
    </>
  );
}
