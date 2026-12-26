// "Learning over time" = feedback memory (no fine-tuning): a coach style guide that is re-summarized
// after each feedback, plus the most relevant past approved programs used as few-shot examples.
import { getDb, updateDb } from '../../data/store.js';
import { chatText, isAiConfigured } from './client.js';
import { programToText } from './programText.js';
import { buildStyleGuideMessages } from './prompts.js';
import { textKey } from './resultShape.js';

const MAX_EXAMPLES = 3;
const MAX_GUIDE_LINES = 12;

/** db.assistant is created lazily so existing databases keep working. */
export function assistantDb(db = getDb()) {
  db.assistant ??= { styleGuide: { text: '', updatedAt: null, source: 'empty' }, requests: [] };
  return db.assistant;
}

export const getStyleGuide = () => assistantDb().styleGuide;

export function setStyleGuide(text, source = 'coach') {
  return updateDb((db) => {
    assistantDb(db).styleGuide = {
      text: String(text ?? '').trim(),
      updatedAt: new Date().toISOString(),
      source,
    };
    return assistantDb(db).styleGuide;
  });
}

const words = (text) =>
  new Set(
    String(text ?? '')
      .split(/[\s،,.:\-–×]+/)
      .map(textKey)
      .filter((w) => w.length > 2),
  );

/** Picks the 2–3 most relevant approved requests: same goal / level, then keyword overlap. */
export function pickExamples(request, programTypeOf) {
  const goal = programTypeOf(request.athleteId);
  const queryWords = words(`${request.input.draftText} ${request.input.notes}`);
  return assistantDb()
    .requests.filter((r) => r.status === 'approved' && r.finalProgram && r.id !== request.id)
    .map((r) => {
      let score = 0;
      if (programTypeOf(r.athleteId) === goal) score += 5;
      if (r.input.level && r.input.level === request.input.level) score += 3;
      score += (r.rating ?? 3) - 3; // well-rated examples first
      const other = words(`${r.input.draftText} ${r.input.notes}`);
      for (const w of queryWords) if (other.has(w)) score += 0.5;
      return { r, score };
    })
    .sort((a, b) => b.score - a.score || b.r.approvedAt.localeCompare(a.r.approvedAt))
    .slice(0, MAX_EXAMPLES)
    .map(({ r }) => ({
      goal: programTypeOf(r.athleteId),
      level: r.input.level,
      rating: r.rating,
      programText: programToText(r.finalProgram).slice(0, 1800),
    }));
}

/** Human-readable list of what the coach changed between the AI program and her final version. */
export function describeEdits(aiProgram, finalProgram) {
  if (!aiProgram || !finalProgram) return [];
  const flat = (p) => p.days.flatMap((d) => d.exercises.map((ex) => ({ ...ex, day: d.day })));
  const before = flat(aiProgram);
  const after = flat(finalProgram);
  const key = (ex) => textKey(ex.name);
  const edits = [];
  for (const ex of after) {
    const old = before.find((b) => key(b) === key(ex));
    if (!old) edits.push(`حرکت «${ex.name}» را اضافه کرد (${ex.day})`);
    else if (old.sets !== ex.sets || old.reps !== ex.reps || old.restSec !== ex.restSec)
      edits.push(
        `«${ex.name}»: ${old.sets}×${old.reps} (${old.restSec}ث) → ${ex.sets}×${ex.reps} (${ex.restSec}ث)`,
      );
  }
  for (const ex of before)
    if (!after.some((a) => key(a) === key(ex))) edits.push(`حرکت «${ex.name}» را حذف کرد`);
  if (aiProgram.days.length !== finalProgram.days.length)
    edits.push(
      `تعداد جلسات را از ${aiProgram.days.length} به ${finalProgram.days.length} تغییر داد`,
    );
  return edits.slice(0, 15);
}

/** Demo-mode summarizer: keeps the newest feedback lines as bullets (no AI). */
function mergeGuideLocally(currentGuide, newLines) {
  const lines = String(currentGuide ?? '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  for (const line of newLines) {
    const bullet = `- ${line.replace(/^-\s*/, '')}`;
    if (!lines.includes(bullet)) lines.push(bullet);
  }
  return lines.slice(-MAX_GUIDE_LINES).join('\n');
}

/**
 * Called after approve / reject / rating. `feedback` = { decision, rating, text, edits[] }.
 * Re-summarizes the style guide (AI if configured, else a local merge). Never throws.
 */
export async function learnFromFeedback(feedback) {
  const current = getStyleGuide().text;
  const parts = [
    feedback.decision && `تصمیم مربی: ${feedback.decision}`,
    feedback.rating && `امتیاز: ${feedback.rating} از ۵`,
    feedback.text && `نظر مربی: ${feedback.text}`,
    feedback.edits?.length && `ویرایش‌های مربی روی خروجی:\n${feedback.edits.join('\n')}`,
  ].filter(Boolean);
  if (!feedback.text && !feedback.edits?.length) return getStyleGuide(); // nothing to learn from

  try {
    if (isAiConfigured()) {
      const text = await chatText(
        buildStyleGuideMessages({ currentGuide: current, feedback: parts.join('\n') }),
      );
      if (text?.trim())
        return setStyleGuide(
          text
            .trim()
            .split('\n')
            .slice(0, MAX_GUIDE_LINES + 2)
            .join('\n'),
          'ai',
        );
    }
  } catch (error) {
    console.warn('style guide summary failed, using local merge:', error.message);
  }
  const local = [
    feedback.text,
    ...(feedback.edits ?? []).slice(0, 3).map((e) => `مربی ترجیح داد: ${e}`),
  ].filter(Boolean);
  return setStyleGuide(mergeGuideLocally(current, local), 'auto');
}

export function getStats() {
  const requests = assistantDb().requests;
  const rated = requests.filter((r) => r.rating);
  return {
    total: requests.length,
    approved: requests.filter((r) => r.status === 'approved').length,
    rejected: requests.filter((r) => r.status === 'rejected').length,
    revisions: requests.reduce((sum, r) => sum + Math.max(0, (r.versions?.length ?? 1) - 1), 0),
    ratedCount: rated.length,
    avgRating: rated.length
      ? Math.round((rated.reduce((s, r) => s + r.rating, 0) / rated.length) * 10) / 10
      : null,
  };
}
