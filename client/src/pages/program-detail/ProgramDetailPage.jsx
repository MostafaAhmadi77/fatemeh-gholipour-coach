// "/programs/:programId" — one program type: what's included, what the athlete panel shows, price.
import { Link, useParams } from 'react-router-dom';
import { BookingCta, LinkButton, Photo, PriceTag } from '@/components/site';
import { catalogImage } from '@/data/images';
import { Icon } from '@/components/ui';
import { athleteModules } from '@/data/athleteModules';
import { programCategories } from '@/data/catalog';
import { useCatalog } from '@/hooks/api/useCatalog';
import { toPersianDigits } from '@/utils/digits';

export default function ProgramDetailPage() {
  const { programId } = useParams();
  const { programTypes, isLoading } = useCatalog();
  const program = programTypes.find((p) => p.id === programId);

  if (!program) {
    return (
      <div className="container-site text-mute py-24 text-center">
        {isLoading ? 'در حال بارگذاری…' : 'این برنامه پیدا نشد.'}{' '}
        <Link to="/programs" className="text-sage font-bold">
          همه برنامه‌ها
        </Link>
      </div>
    );
  }
  const category = programCategories.find((c) => c.id === program.category);
  const panelModules = athleteModules.filter((m) => m.always || program.modules?.includes(m.id));

  return (
    <>
      <section className="bg-surface-raised">
        <div className="container-site grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_.9fr] lg:py-16">
          <div>
            <Link to={`/programs?cat=${program.category}`} className="text-sage text-sm">
              نوع برنامه‌ها / {category?.label}
            </Link>
            <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight text-white sm:text-5xl">
              {program.title}
            </h1>
            <p className="text-sage mt-3 text-lg">{program.tagline}</p>
            <p className="text-soft mt-5 max-w-2xl leading-8">{program.description}</p>
          </div>
          <Photo image={catalogImage('program', program)} className="aspect-[4/3]" eager />
        </div>
      </section>

      <section className="container-site grid gap-10 py-16 lg:grid-cols-[1fr_340px]">
        <div>
          <h2 className="text-2xl font-black text-white">در این برنامه</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {(program.includes ?? []).map((item) => (
              <li
                key={item}
                className="ring-line bg-surface-card flex items-center gap-3 rounded-2xl p-4 ring-1"
              >
                <Icon name="check" className="text-sage h-5 w-5 shrink-0" />
                <span className="text-soft">{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-2xl font-black text-white">پنل شخصی تو</h2>
          <p className="text-soft mt-2">بعد از ثبت‌نام، این بخش‌ها در پنلت فعال می‌شود:</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {panelModules.map((module) => (
              <div
                key={module.id}
                className="bg-surface-card flex flex-col items-center gap-2 rounded-2xl p-4 text-center text-white"
              >
                <Icon name={module.icon} className="text-sage h-6 w-6" />
                <span className="text-xs">{module.label}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="shadow-soft ring-line h-fit rounded-[26px] bg-white p-6 ring-1 lg:sticky lg:top-28">
          <p className="text-mute text-sm">هزینه ماهانه</p>
          <PriceTag value={program.price} per="ماه" className="mt-1 text-white" />
          <p className="text-soft mt-3 text-sm">
            {program.sessionsPerWeek
              ? `${toPersianDigits(program.sessionsPerWeek)} جلسه تمرین در هفته`
              : 'فقط برنامه غذایی'}
          </p>
          <LinkButton to={`/signup?program=${program.id}`} className="mt-6 w-full">
            شروع این برنامه
          </LinkButton>
          <LinkButton to="/booking" variant="outline" className="mt-2 w-full">
            اول ارزیابی می‌خواهم
          </LinkButton>
        </aside>
      </section>
      <BookingCta />
    </>
  );
}
