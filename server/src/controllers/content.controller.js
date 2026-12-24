// GET /api/content/* — public marketing content.
import { faq, plans, results, services, testimonials } from '../data/publicContent.js';

export const getPlans = (_req, res) => res.json(plans);
export const getServices = (_req, res) => res.json(services);
export const getTestimonials = (_req, res) => res.json(testimonials);
export const getResults = (_req, res) => res.json(results);
export const getFaq = (_req, res) => res.json(faq);
