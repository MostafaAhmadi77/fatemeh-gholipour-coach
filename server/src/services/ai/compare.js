// Coach draft vs assistant program: side-by-side days, a name-based fallback diff (no AI), and
// normalizing / merging the AI comparison so the result is never empty when the programs differ.
// To change diff types or their order, edit DIFF_TYPES here and client/src/features/assistant/diffTypes.js.
import { WEEK_DAYS } from '../../utils/weekDays.js';
import { parseDraftText } from './programText.js';
import { textKey } from './resultShape.js';

export const DIFF_TYPES = [
  'replaced',
  'removed',
  'added',
  'sets-reps',
  'order',
  'rest-tempo',
  'new-section',
];
export const IMPORTANCE = ['high', 'medium', 'low'];
export const GENERAL_DAY = 'کل برنامه';

const fa = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
const dose = (ex) => (ex ? `${fa(ex.sets)}×${fa(ex.reps)}` : '');
export const exerciseLabel = (ex) => (ex ? `${ex.name} ${dose(ex)}`.trim() : '');

/** same name → 'same'; one name inside the other (a variation, e.g. ددلیفت → ددلیفت رومانیایی) → 'variant'. */
function nameMatch(a, b) {
  const ka = textKey(a.name);
  const kb = textKey(b.name);
  if (!ka || !kb) return null;
  if (ka === kb) return 'same';
  if (Math.min(ka.length, kb.length) >= 3 && (ka.includes(kb) || kb.includes(ka))) return 'variant';
  return null;
}

/** Pairs coach and assistant exercises of one day. Returns rows { coach, assistant, kind }. */
function pairDay(coachExercises, assistantExercises) {
  const used = new Set();
  const rows = coachExercises.map((coach) => {
    let found = -1;
    let kind = null;
    for (const pass of ['same', 'variant']) {
      found = assistantExercises.findIndex((a, i) => !used.has(i) && nameMatch(coach, a) === pass);
      if (found >= 0) {
        kind = pass;
        break;
      }
    }
    if (found < 0) return { coach, assistant: null, kind: 'removed' };
    used.add(found);
    const assistant = assistantExercises[found];
    const sameDose =
      String(coach.sets) === String(assistant.sets) &&
      textKey(coach.reps) === textKey(assistant.reps);
    return {
      coach,
      assistant,
      kind: kind === 'variant' ? 'replaced' : sameDose ? 'same' : 'sets-reps',
    };
  });
  // An unmatched coach move + the unmatched assistant move closest in position = a replacement.
  const free = assistantExercises.map((_, i) => i).filter((i) => !used.has(i));
  rows.forEach((row, coachIndex) => {
    if (row.kind !== 'removed' || !free.length) return;
    const best = free.reduce((a, b) =>
      Math.abs(b - coachIndex) < Math.abs(a - coachIndex) ? b : a,
    );
    free.splice(free.indexOf(best), 1);
    row.assistant = assistantExercises[best];
    row.kind = 'replaced';
  });
  const added = free.map((i) => ({ coach: null, assistant: assistantExercises[i], kind: 'added' }));
  return [...rows, ...added];
}

const dayOrder = (day) => {
  const i = WEEK_DAYS.indexOf(day);
  return i < 0 ? 99 : i;
};

/** Both programs per day with a status on every exercise (drives the side-by-side view). */
export function sideBySide(draftText, program) {
  const coachDays = parseDraftText(draftText);
  const names = [...new Set([...coachDays.map((d) => d.day), ...program.days.map((d) => d.day)])];
  names.sort((a, b) => dayOrder(a) - dayOrder(b));
  return names.map((day) => {
    const coach = coachDays.find((d) => d.day === day)?.exercises ?? [];
    const assistant = program.days.find((d) => d.day === day)?.exercises ?? [];
    return { day, rows: pairDay(coach, assistant) };
  });
}

const SECTION_CHECKS = [
  ['warmup', /گرم/, 'گرم کردن'],
  ['correctives', /اصلاح/, 'حرکات اصلاحی'],
  ['progression', /پیشرفت|اضافه‌?بار|هفته/, 'برنامه پیشرفت هفتگی'],
  ['cooldown', /سرد|کشش/, 'سرد کردن و کشش'],
];

const sectionText = (program, key) => {
  if (key === 'cooldown') return program.cooldown;
  if (key === 'progression')
    return program.progression.length
      ? `${program.progression.map((p) => `هفته ${p.week}`).join('، ')} (اضافه‌بار تدریجی)`
      : '';
  return (program[key] ?? []).map((i) => i.name).join('، ');
};

/** Name-based diff (no AI). Used as the hint for the AI, and as the fallback when the AI call fails. */
export function fallbackDiffs(draftText, program, days = sideBySide(draftText, program)) {
  const diffs = [];
  for (const { day, rows } of days) {
    for (const row of rows) {
      if (row.kind === 'same') continue;
      diffs.push({
        day,
        type: row.kind,
        coach: exerciseLabel(row.coach),
        assistant: exerciseLabel(row.assistant),
        reason: '—',
        need: '',
        importance: row.kind === 'sets-reps' ? 'low' : 'medium',
      });
    }
  }
  for (const [key, pattern, title] of SECTION_CHECKS) {
    const text = sectionText(program, key);
    if (text && !pattern.test(draftText ?? ''))
      diffs.push({
        day: GENERAL_DAY,
        type: 'new-section',
        coach: '',
        assistant: `${title}: ${text}`.slice(0, 240),
        reason: '—',
        need: '',
        importance: key === 'correctives' ? 'high' : 'medium',
      });
  }
  return diffs;
}

const str = (v) => (typeof v === 'string' ? v.trim() : v == null ? '' : String(v).trim());
const strList = (v) => (Array.isArray(v) ? v.map((x) => str(x?.text ?? x)).filter(Boolean) : []);

const TYPE_ALIASES = {
  'sets-reps-changed': 'sets-reps',
  'rest/tempo': 'rest-tempo',
  section: 'new-section',
  correctives: 'new-section',
  warmup: 'new-section',
  progression: 'new-section',
  nutrition: 'new-section',
};
const IMPORTANCE_ALIASES = { بالا: 'high', زیاد: 'high', متوسط: 'medium', پایین: 'low', کم: 'low' };

function normalizeDiff(raw) {
  const type = TYPE_ALIASES[str(raw?.type)] ?? str(raw?.type);
  const importance = IMPORTANCE_ALIASES[str(raw?.importance)] ?? str(raw?.importance);
  const day = str(raw?.day);
  return {
    day: WEEK_DAYS.includes(day) ? day : GENERAL_DAY,
    type: DIFF_TYPES.includes(type) ? type : 'replaced',
    coach: str(raw?.coach),
    assistant: str(raw?.assistant),
    reason: str(raw?.reason) || '—',
    need: str(raw?.need),
    importance: IMPORTANCE.includes(importance) ? importance : 'medium',
  };
}

/** Strips the «N×M» dose so only the exercise / section name is compared. */
const nameKey = (label) =>
  textKey(
    String(label)
      .split(/[:：]/)[0]
      .replace(/[\d۰-۹×x*]+.*$/, ''),
  );

/** Names a fallback diff can be recognized by: the exercise, or a section title and its first item. */
const labelsOf = (label) => {
  const [head, rest = ''] = String(label).split(/[:：]/);
  return [head, rest.split('،')[0]].filter((part) => part.trim());
};

/** Fallback diffs the AI did not mention (matched by day + exercise / section name). */
function missingFromAi(aiDiffs, fallback) {
  const mentioned = (diff, label) =>
    labelsOf(label).some((part) => {
      const key = nameKey(part);
      return key.length >= 2 && textKey(`${diff.coach} ${diff.assistant}`).includes(key);
    });
  return fallback.filter(
    (f) =>
      !aiDiffs.some(
        (a) =>
          (a.day === f.day || a.day === GENERAL_DAY || f.day === GENERAL_DAY) &&
          ((f.coach && mentioned(a, f.coach)) || (f.assistant && mentioned(a, f.assistant))),
      ),
  );
}

const emptyVerdict = () => ({ summary: '', strengths: [], gaps: [] });

/**
 * The comparison stored on a version.
 * source: 'ai' (dedicated comparison call) | 'demo' | 'fallback' (name-based, AI not run or failed).
 * aiTried: the AI comparison was attempted (so the client does not trigger it again).
 */
export function buildComparison({
  draftText,
  program,
  ai = null,
  source,
  aiTried = false,
  error = '',
}) {
  const days = sideBySide(draftText, program);
  const fallback = fallbackDiffs(draftText, program, days);
  const aiDiffs = (Array.isArray(ai?.differences) ? ai.differences : [])
    .map(normalizeDiff)
    .filter((d) => d.coach || d.assistant);
  // Guarantee: never empty while the programs differ, and nothing the name diff found is dropped.
  if (aiDiffs.length) aiDiffs.push(...missingFromAi(aiDiffs, fallback));
  const useAi = aiDiffs.length > 0 || fallback.length === 0;
  return {
    source: ai && useAi ? source : ai ? 'fallback' : source,
    aiTried,
    error,
    hasDraft: Boolean(draftText?.trim()),
    days,
    differences: ai && useAi ? aiDiffs : fallback,
    verdict: ai
      ? {
          summary: str(ai.verdict?.summary),
          strengths: strList(ai.verdict?.strengths),
          gaps: strList(ai.verdict?.gaps),
        }
      : emptyVerdict(),
    createdAt: new Date().toISOString(),
  };
}
