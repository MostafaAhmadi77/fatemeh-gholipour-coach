// Greeting card at the top of the athlete dashboard: date, program type, today's status, start.
import { Button, Icon } from '@/components/ui';
import { BrandMark } from '@/components/brand/BrandMark';
import { longDate, weekDayName } from '@/utils/dates';

export function TodayHero({ athlete, programType, workout, onStart }) {
  return (
    <section className="border-line/60 from-surface-raised via-surface-card to-surface relative overflow-hidden rounded-[26px] border bg-gradient-to-br p-6 sm:p-8">
      <BrandMark
        className="text-gold/10 pointer-events-none absolute -left-6 -top-4 h-36 w-auto"
        strokeWidth={10}
      />
      <p className="text-mute text-sm">
        {weekDayName()} · {longDate()}
      </p>
      <h1 className="mt-1 text-3xl font-black">سلام {athlete.name} 🌿</h1>
      {programType && (
        <span className="bg-gold/15 text-gold mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold">
          <Icon name="sparkle" className="h-3.5 w-3.5" /> {programType.title}
        </span>
      )}
      {workout !== undefined && (
        <p className="text-soft mt-4">
          {workout ? (
            workout.isToday ? (
              `امروز ${workout.day.day} است و روز تمرینت.`
            ) : (
              <>
                امروز استراحت داری. جلسه بعدی: <b className="text-white">{workout.day.day}</b>
              </>
            )
          ) : (
            'مربی هنوز برنامه تمرینی برایت نفرستاده.'
          )}
        </p>
      )}
      {workout?.day.exercises.length > 0 && (
        <Button size="lg" className="mt-5" onClick={onStart}>
          <Icon name="play" /> شروع تمرین
        </Button>
      )}
    </section>
  );
}
