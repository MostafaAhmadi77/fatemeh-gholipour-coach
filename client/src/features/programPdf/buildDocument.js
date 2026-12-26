// Builds the one "document" object the printable program renders, from either
//   • an AI assistant request (final/edited program + analysis + nutrition + health notes), or
//   • an athlete's current plan (regular program + nutrition plan sent by the coach).
import { latestWeight } from '@/utils/athlete';
import { computeBmi } from '@/utils/bmi';

export function bodyFromAthlete(athlete) {
  const heightCm = athlete?.heightCm ?? null;
  const weightKg = athlete ? latestWeight(athlete) : null;
  return { heightCm, weightKg, bmi: computeBmi(heightCm, weightKg) };
}

export function docFromRequest(request, { athlete, coachName }) {
  const latest = request.versions.at(-1);
  const hasPhotos = (request.input.photos?.length ?? 0) > 0;
  return {
    athleteName: athlete?.name ?? '',
    coachName,
    date: request.approvedAt ?? latest.createdAt,
    program: request.finalProgram ?? request.editedProgram ?? latest.program,
    body: request.body ?? bodyFromAthlete(athlete),
    analysis: hasPhotos ? latest.analysis : null, // no photos = no body analysis to show
    health: latest.health ?? null,
    nutrition: latest.nutrition ?? null,
    needs: latest.needs ?? [],
    comparison: latest.comparison ?? null,
    coachNotes: request.input.notes ?? '',
    tests: request.input.medicalTests ?? [],
  };
}

/** nameOf(moveId) resolves library move names (useMoves().byId). */
export function docFromCurrentPlan({ athlete, program, nutrition, nameOf, coachName }) {
  const extras = program?.extras ?? {};
  return {
    athleteName: athlete?.name ?? '',
    coachName,
    date: program?.sentAt ?? new Date().toISOString(),
    program: program && {
      title: program.title,
      summary: program.note ?? '',
      split: '',
      weeks: extras.weeks ?? null,
      warmup: extras.warmup ?? [],
      correctives: extras.correctives ?? [],
      progression: extras.progression ?? [],
      cooldown: extras.cooldown ?? '',
      days: program.days.map((day) => ({
        day: day.day,
        focus: day.focus ?? '',
        exercises: day.exercises.map((ex) => ({
          name: ex.name || nameOf(ex.moveId),
          sets: ex.sets,
          reps: ex.reps,
          restSec: ex.restSec,
          tempo: ex.tempo ?? '',
          note: ex.note ?? '',
        })),
      })),
    },
    body: bodyFromAthlete(athlete),
    analysis: null,
    health: null,
    nutrition: nutrition && {
      summary: nutrition.note ?? '',
      calories: nutrition.calories,
      protein: nutrition.protein,
      carbs: null,
      fat: null,
      meals: nutrition.meals ?? [],
      hydration: '',
      tips: [],
    },
    coachNotes: '',
    tests: [],
  };
}
