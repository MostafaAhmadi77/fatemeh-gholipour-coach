// Counts repetitions (or plank hold time) frame by frame and scores each rep 0–100.
import { CUES } from './formRules';

export class RepCounter {
  inRep = false;
  extreme = 0;
  repStart = 0;
  repIssues = new Set();
  reps = 0;
  scores = [];
  issueCounts = {};
  holdGood = 0;
  holdAll = 0;
  holdIssueSeconds = {};
  lastTime = 0;

  constructor(rules, tempo = { down: 1.2, up: 1.2 }) {
    this.rules = rules;
    this.tempo = tempo;
  }

  /** Feed one measured frame. Returns events: { type: 'cue', text, kind, priority } | { type: 'rep', rep, score, issues } */
  update(frame, seconds) {
    const events = [];
    const rules = this.rules;
    if (!frame.visible) return events;
    if (rules.hold) return this.updateHold(frame, seconds, events);

    const restIsHigh = rules.rest === 'high';
    const value = frame.value;
    const leftRest = restIsHigh ? value < rules.start : value > rules.start;
    const backToRest = restIsHigh ? value > rules.end : value < rules.end;

    if (!this.inRep && leftRest) {
      this.inRep = true;
      this.extreme = value;
      this.repStart = seconds;
      this.repIssues = new Set();
    }
    if (!this.inRep) return events;

    this.extreme = restIsHigh ? Math.min(this.extreme, value) : Math.max(this.extreme, value);
    for (const issue of frame.issues) {
      this.repIssues.add(issue);
      events.push({ type: 'cue', text: issue, kind: 'bad', priority: 2 });
    }

    const deepEnough = restIsHigh
      ? this.extreme <= rules.target + rules.tol
      : this.extreme >= rules.target - rules.tol;
    if (!deepEnough && seconds - this.repStart > 0.6) {
      events.push({ type: 'cue', text: rules.deepCue, kind: 'bad', priority: 1 });
    }

    if (backToRest) {
      this.inRep = false;
      const duration = seconds - this.repStart;
      if (duration < 0.35) return events; // jitter, not a rep
      this.reps++;

      let score = 100;
      if (!deepEnough) {
        const missedBy = restIsHigh
          ? this.extreme - (rules.target + rules.tol)
          : rules.target - rules.tol - this.extreme;
        score -= Math.min(40, 15 + missedBy);
        this.repIssues.add(rules.deepCue);
      }
      if (duration < (this.tempo.down + this.tempo.up) * 0.35) {
        score -= 10;
        this.repIssues.add(CUES.slow);
      }
      score -=
        15 * [...this.repIssues].filter((i) => i !== rules.deepCue && i !== CUES.slow).length;
      score = Math.max(0, Math.min(100, Math.round(score)));

      this.scores.push(score);
      this.repIssues.forEach(
        (issue) => (this.issueCounts[issue] = (this.issueCounts[issue] ?? 0) + 1),
      );
      events.push({ type: 'rep', rep: this.reps, score, issues: [...this.repIssues] });
    }
    return events;
  }

  updateHold(frame, seconds, events) {
    const delta = this.lastTime ? Math.min(0.3, seconds - this.lastTime) : 0;
    this.lastTime = seconds;
    this.holdAll += delta;

    if (frame.value >= 163) {
      this.holdGood += delta;
      events.push({ type: 'cue', text: CUES.plankGood, kind: 'good', priority: 0 });
    } else {
      const cue = frame.sag > 0 ? CUES.plankHigh : CUES.plankLow;
      events.push({ type: 'cue', text: cue, kind: 'bad', priority: 2 });
      this.holdIssueSeconds[cue] = (this.holdIssueSeconds[cue] ?? 0) + delta;
      if (this.holdIssueSeconds[cue] >= 2)
        this.issueCounts[cue] = Math.round(this.holdIssueSeconds[cue]);
    }
    this.reps = Math.round(this.holdGood);
    this.scores = [this.holdAll ? Math.round((this.holdGood / this.holdAll) * 100) : 0];
    return events;
  }

  /** { reps, score, issues (most frequent first), counts } */
  summary() {
    const score = this.scores.length
      ? Math.round(this.scores.reduce((a, b) => a + b, 0) / this.scores.length)
      : 0;
    const issues = Object.entries(this.issueCounts)
      .filter(([, count]) => count > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([issue]) => issue);
    return { reps: this.reps, score, issues, counts: { ...this.issueCounts } };
  }

  get heldSeconds() {
    return this.holdAll;
  }
}
