// Card of one course on /courses.
import { Link } from 'react-router-dom';
import { ArtPanel, PriceTag } from '@/components/site';
import { toPersianDigits } from '@/utils/digits';

const TONE_BY_CATEGORY = {
  fitness: 'espresso',
  nutrition: 'sand',
  corrective: 'blush',
  pro: 'gold',
};

export function CourseCard({ course, categoryLabel }) {
  return (
    <Link
      to={`/courses/${course.id}`}
      className="ring-sand hover:shadow-soft group flex flex-col overflow-hidden rounded-[26px] bg-white/70 ring-1 transition duration-300 hover:-translate-y-1 hover:bg-white"
    >
      <ArtPanel
        tone={TONE_BY_CATEGORY[course.category] ?? 'espresso'}
        className="m-2 aspect-[16/10] rounded-[20px]"
      >
        <span className="bg-ivory/90 text-espresso absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold">
          {categoryLabel}
        </span>
      </ArtPanel>
      <div className="flex flex-1 flex-col p-5 pt-3">
        <h3 className="text-espresso text-lg font-black">{course.title}</h3>
        <p className="text-cocoa mt-1 flex-1 text-sm leading-7">{course.subtitle}</p>
        <div className="text-taupe mt-4 flex flex-wrap gap-2 text-[11.5px]">
          <span className="bg-cream rounded-full px-2.5 py-1">{course.level}</span>
          <span className="bg-cream rounded-full px-2.5 py-1">{course.format}</span>
          <span className="bg-cream rounded-full px-2.5 py-1">
            {toPersianDigits(course.durationWeeks)} هفته · {toPersianDigits(course.lessons)} جلسه
          </span>
        </div>
        <div className="border-sand text-espresso mt-4 border-t pt-4">
          <PriceTag value={course.price} />
        </div>
      </div>
    </Link>
  );
}
