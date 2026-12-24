// GET/PUT /api/nutrition/:athleteId
import * as nutritionService from '../services/nutrition.service.js';

export const getOne = (req, res) => res.json(nutritionService.getNutrition(req.params.athleteId));

export function send(req, res) {
  const { title, calories, protein, note, meals } = req.body;
  res.json(
    nutritionService.sendNutrition(req.params.athleteId, {
      title: title.trim(),
      calories,
      protein,
      note,
      meals,
    }),
  );
}
