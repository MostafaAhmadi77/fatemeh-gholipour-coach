// Runs the coach-vs-assistant comparison for one version: demo (rule reasons), AI (dedicated cheap
// text-model call, see comparePrompt.js) or the name-based fallback when the AI call fails.
import { env } from '../../config/env.js';
import { chatJson, isAiConfigured } from './client.js';
import { buildComparison, fallbackDiffs } from './compare.js';
import { buildCompareMessages } from './comparePrompt.js';
import { demoComparisonAi } from './demoRules.js';

/** Demo mode: the name-based diff explained with the demo rule reasons. */
export function demoComparison({ draftText, program, needs, reasons = {} }) {
  const ai = demoComparisonAi(fallbackDiffs(draftText, program), reasons, needs);
  return buildComparison({ draftText, program, ai, source: 'demo', aiTried: true });
}

/** Instant name-based comparison (reason «—»); the AI one replaces it when it succeeds. */
export const quickComparison = ({ draftText, program }) =>
  buildComparison({ draftText, program, source: 'fallback' });

/** The dedicated AI comparison. Never throws: on failure returns the fallback with the error message. */
export async function aiComparison({ draftText, program, needs, nutrition }, { timeoutMs } = {}) {
  if (!draftText?.trim() || !isAiConfigured()) return quickComparison({ draftText, program });
  try {
    const ai = await chatJson(
      buildCompareMessages({
        draftText,
        program,
        needs,
        hasNutrition: Boolean(nutrition),
        autoDiffs: fallbackDiffs(draftText, program),
      }),
      { model: env.ai.model, temperature: 0.2, maxTokens: 2500, timeoutMs },
    );
    return buildComparison({ draftText, program, ai, source: 'ai', aiTried: true });
  } catch (error) {
    return buildComparison({
      draftText,
      program,
      source: 'fallback',
      aiTried: true,
      error: error.message,
    });
  }
}
