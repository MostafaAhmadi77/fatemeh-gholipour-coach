// Workout programs + today's workout for the athlete panel.
import * as programsService from '../services/programs.service.js';

export const getOne = (req, res) => res.json(programsService.getProgram(req.params.athleteId));

export function send(req, res) {
  const { title, note, days, extras } = req.body;
  res.json(
    programsService.sendProgram(req.params.athleteId, { title: title.trim(), note, days, extras }),
  );
}

/** GET /api/panel/today — the logged-in athlete's workout of the day. */
export function today(req, res) {
  const athleteId = req.user.athleteId;
  res.json({
    workout: programsService.getTodayWorkout(athleteId),
    program: programsService.getProgram(athleteId),
  });
}
