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
      className="ring-line hover:shadow-soft bg-surface-card hover:bg-surface-raised group flex flex-col overflow-hidden rounded-[26px] ring-1 transition duration-300 hover:-translate-y-1"
    >
      <ArtPanel
        tone={TONE_BY_CATEGORY[course.category] ?? 'espresso'}
        className="m-2 aspect-[16/10] rounded-[20px]"
      >
        <span className="bg-ink/80 absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold text-white">
          {categoryLabel}
        </span>
      </ArtPanel>
      <div className="flex flex-1 flex-col p-5 pt-3">
        <h3 className="text-lg font-black text-white">{course.title}</h3>
        <p className="text-soft mt-1 flex-1 text-sm leading-7">{course.subtitle}</p>
        <div className="text-mute mt-4 flex flex-wrap gap-2 text-[11.5px]">
          <span className="bg-surface-raised rounded-full px-2.5 py-1">{course.level}</span>
          <span className="bg-surface-raised rounded-full px-2.5 py-1">{course.format}</span>
          <span className="bg-surface-raised rounded-full px-2.5 py-1">
            {toPersianDigits(course.durationWeeks)} هفته · {toPersianDigits(course.lessons)} جلسه
          </span>
        </div>
        <div className="border-line mt-4 border-t pt-4 text-white">
          <PriceTag value={course.price} />
        </div>
      </div>
    </Link>
  );
}
