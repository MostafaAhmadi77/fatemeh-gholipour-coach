// Medical tests of one athlete (/api/athletes/:athleteId/medical-tests). Thin layer over the service.
import * as medicalTests from '../services/medicalTests.service.js';

export const list = (req, res) => res.json(medicalTests.listTests(req.params.athleteId));

export const getOne = (req, res) =>
  res.json(medicalTests.getTest(req.params.athleteId, req.params.testId));

export async function create(req, res) {
  const { title, date, fileName, dataUrl } = req.body;
  res.status(201).json(
    await medicalTests.addTest(req.params.athleteId, {
      title: title.trim(),
      date,
      fileName: String(fileName ?? '').slice(0, 120),
      dataUrl,
      uploadedBy: req.user.role,
    }),
  );
}

export function remove(req, res) {
  medicalTests.removeTest(req.params.athleteId, req.params.testId);
  res.status(204).end();
}
