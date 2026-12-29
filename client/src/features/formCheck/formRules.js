// Form-check rules: which joint angle to watch per exercise, how a rep is counted,
// which mistakes to look for and how each rep is scored.
import { applyVariant } from '@/features/three/poseMath';

// MediaPipe landmark indexes [left, right]
const LANDMARKS = {
  ear: [7, 8],
  sh: [11, 12],
  el: [13, 14],
  wr: [15, 16],
  hip: [23, 24],
  kn: [25, 26],
  an: [27, 28],
  heel: [29, 30],
  toe: [31, 32],
};

/** Bones drawn over the camera image. */
export const SKELETON_LINES = [
  [11, 12],
  [11, 13],
  [13, 15],
  [12, 14],
  [14, 16],
  [11, 23],
  [12, 24],
  [23, 24],
  [23, 25],
  [25, 27],
  [24, 26],
  [26, 28],
  [27, 29],
  [29, 31],
  [27, 31],
  [28, 30],
  [30, 32],
  [28, 32],
];

export const CUES = {
  lean: 'کمرت رو صاف نگه دار؛ سینه بالا',
  leanUp: 'تنه را صاف و عمود نگه دار',
  kneeToe: 'زانو جلوتر از پنجه رفته؛ لگن را بیشتر عقب بده',
  kneeBend: 'زانو را زیاد خم نکن؛ حرکت از لگن است',
  back: 'کمرت رو صاف نگه دار؛ سر در امتداد ستون فقرات',
  archBack: 'کمر را قوس نده؛ شکم سفت',
  elbowFix: 'آرنج کنار بدن ثابت بماند',
  swing: 'بدن را تاب نده',
  slow: 'آهسته‌تر و کنترل‌شده اجرا کن',
  plankHigh: 'باسن را کمی بالا بیاور؛ بدن یک خط صاف',
  plankLow: 'باسن را پایین‌تر بیاور؛ بدن یک خط صاف',
  plankGood: 'عالی، همین‌طور نگه دار ✓',
  notVisible: 'تمام بدنت را از بغل در کادر بیاور',
};

/** Color of a 0–100 score: sage / amber / red. */
export const scoreColor = (score) =>
  score >= 80 ? '#8CBB95' : score >= 55 ? '#FFC94D' : '#FF8A7A';

/** Angle at b (degrees) formed by a-b-c. */
function angleAt(a, b, c) {
  const abx = a.x - b.x;
  const aby = a.y - b.y;
  const cbx = c.x - b.x;
  const cby = c.y - b.y;
  const lengths = Math.hypot(abx, aby) * Math.hypot(cbx, cby) || 1e-9;
  return (Math.acos(Math.max(-1, Math.min(1, (abx * cbx + aby * cby) / lengths))) * 180) / Math.PI;
}

/** Lean of the line hip->shoulder from vertical (degrees). */
const leanFromVertical = (hip, shoulder) =>
  (Math.atan2(Math.abs(shoulder.x - hip.x), hip.y - shoulder.y) * 180) / Math.PI;

/** Target angles derived from the coach's tuned 3D move. */
export function targetAngles(poses, variant) {
  const [, end] = applyVariant(poses, { ...variant, torso: 0, knee: 0, arm: 0 });
  return {
    variant,
    knee: 180 - (end[6] + variant.knee),
    hip: 180 - Math.abs(end[2] + variant.torso - end[5]),
    elbow: 180 - Math.abs(end[4]),
    torso: Math.abs(end[2] + variant.torso),
    poses,
  };
}

/** Rule set for a move. Custom moves get one auto-derived from their poses. */
export function rulesForMove(moveId, target) {
  const rules = {
    squat: {
      metric: 'knee',
      rest: 'high',
      start: 150,
      end: 160,
      target: Math.max(70, target.knee),
      tol: 25,
      deepCue: 'پایین‌تر برو',
      checks: ['lean', 'kneeToe'],
      leanMax: Math.max(35, target.torso) + 20,
    },
    lunge: {
      metric: 'kneeMin',
      rest: 'high',
      start: 140,
      end: 155,
      target: Math.max(75, target.knee),
      tol: 20,
      deepCue: 'پایین‌تر برو؛ زانوی عقب نزدیک زمین',
      checks: ['leanUp'],
      leanMax: 25,
    },
    deadlift: {
      metric: 'hip',
      rest: 'high',
      start: 150,
      end: 162,
      target: Math.max(80, target.hip),
      tol: 30,
      deepCue: 'لگن را بیشتر عقب بده و پایین‌تر خم شو',
      checks: ['kneeBend', 'back'],
    },
    'shoulder-press': {
      metric: 'elbow',
      rest: 'low',
      start: 120,
      end: 105,
      target: Math.min(160, Math.max(140, target.elbow)),
      tol: 12,
      deepCue: 'دست‌ها را کامل بالا ببر',
      checks: ['archBack'],
    },
    'bicep-curl': {
      metric: 'elbow',
      rest: 'high',
      start: 130,
      end: 145,
      target: Math.max(40, target.elbow),
      tol: 25,
      deepCue: 'کامل بالا بیاور',
      checks: ['elbowFix', 'swing'],
    },
    'glute-bridge': {
      metric: 'hip',
      rest: 'low',
      start: 145,
      end: 135,
      target: 165,
      tol: 8,
      deepCue: 'لگن را بالاتر ببر و باسن را منقبض کن',
      checks: [],
    },
    'hip-thrust': {
      metric: 'hip',
      rest: 'low',
      start: 145,
      end: 135,
      target: 168,
      tol: 8,
      deepCue: 'لگن را تا خط صاف بالا ببر',
      checks: [],
    },
    plank: { metric: 'line', hold: true, checks: [] },
  };
  if (rules[moveId]) return rules[moveId];

  // custom move: watch the joint that changes the most between start and end
  const [start, end] = target.poses;
  const metric = [
    ['knee', Math.abs(end[6] - start[6])],
    ['elbow', Math.abs(end[4] - start[4])],
    ['hip', Math.abs(end[2] - end[5] - (start[2] - start[5]))],
  ].sort((a, b) => b[1] - a[1])[0][0];
  const restAngle =
    metric === 'knee'
      ? 180 - Math.abs(start[6])
      : metric === 'elbow'
        ? 180 - Math.abs(start[4])
        : 180 - Math.abs(start[2] - start[5]);
  const goal = metric === 'knee' ? target.knee : metric === 'elbow' ? target.elbow : target.hip;
  const restIsHigh = restAngle >= goal;
  return {
    metric,
    rest: restIsHigh ? 'high' : 'low',
    start: restIsHigh
      ? restAngle - (restAngle - goal) * 0.35
      : restAngle + (goal - restAngle) * 0.35,
    end: restIsHigh ? restAngle - (restAngle - goal) * 0.12 : restAngle + (goal - restAngle) * 0.12,
    target: goal,
    tol: 20,
    deepCue: restIsHigh ? 'دامنه حرکت را کامل‌تر کن' : 'کامل‌تر باز کن',
    checks: [],
  };
}

/** Uses the body side facing the camera (more visible landmarks). 0 = left, 1 = right */
function visibleSide(points) {
  const visibility = (indexes) => indexes.reduce((sum, i) => sum + (points[i]?.v ?? 1), 0);
  return visibility([11, 23, 25, 27]) >= visibility([12, 24, 26, 28]) ? 0 : 1;
}

/** Measures angles + detects mistakes for one frame. `points` = [{ x, y, v }] in pixels. */
export function measureFrame(points, rules) {
  const side = visibleSide(points);
  const other = 1 - side;
  const p = (name) => points[LANDMARKS[name][side]];

  const needed =
    rules.metric === 'elbow'
      ? [p('sh'), p('el'), p('wr'), p('hip')]
      : rules.metric === 'hip'
        ? [p('sh'), p('hip'), p('kn')]
        : rules.metric === 'line'
          ? [p('sh'), p('hip'), p('an')]
          : [p('sh'), p('hip'), p('kn'), p('an')];
  const visible = needed.every((point) => (point?.v ?? 1) > 0.45);

  const knee = angleAt(p('hip'), p('kn'), p('an'));
  const otherKnee = angleAt(
    points[LANDMARKS.hip[other]],
    points[LANDMARKS.kn[other]],
    points[LANDMARKS.an[other]],
  );
  const hip = angleAt(p('sh'), p('hip'), p('kn'));
  const elbow = angleAt(p('sh'), p('el'), p('wr'));
  const lean = leanFromVertical(p('hip'), p('sh'));

  let value;
  if (rules.metric === 'knee') value = knee;
  else if (rules.metric === 'kneeMin')
    value = Math.min(knee, (points[LANDMARKS.kn[other]]?.v ?? 1) > 0.4 ? otherKnee : 180);
  else if (rules.metric === 'hip') value = hip;
  else if (rules.metric === 'elbow') value = elbow;
  else value = angleAt(p('sh'), p('hip'), p('an'));

  const issues = [];
  for (const check of rules.checks) {
    if (check === 'lean' && lean > (rules.leanMax ?? 55)) issues.push(CUES.lean);
    if (check === 'leanUp' && lean > (rules.leanMax ?? 25)) issues.push(CUES.leanUp);
    if (check === 'kneeToe') {
      const direction = Math.sign(p('toe').x - p('heel').x) || 1;
      const shin = Math.hypot(p('kn').x - p('an').x, p('kn').y - p('an').y) || 1;
      if (((p('kn').x - p('toe').x) * direction) / shin > 0.12) issues.push(CUES.kneeToe);
    }
    if (check === 'kneeBend' && knee < 125) issues.push(CUES.kneeBend);
    if (check === 'back') {
      const ear = points[LANDMARKS.ear[side]];
      if ((ear?.v ?? 1) > 0.4 && angleAt(p('hip'), p('sh'), ear) < 125) issues.push(CUES.back);
    }
    if (check === 'archBack' && lean > 18) issues.push(CUES.archBack);
    if (check === 'elbowFix' && angleAt(p('hip'), p('sh'), p('el')) > 35)
      issues.push(CUES.elbowFix);
    if (check === 'swing' && lean > 15) issues.push(CUES.swing);
  }

  // plank: is the hip above (+) or below (−) the shoulder–ankle line?
  const shoulder = p('sh');
  const ankle = p('an');
  const sag =
    (p('hip').y - (shoulder.y + ankle.y) / 2) /
    (Math.hypot(shoulder.x - ankle.x, shoulder.y - ankle.y) || 1);

  return { value, knee, hip, elbow, lean, side, visible, issues, sag };
}
