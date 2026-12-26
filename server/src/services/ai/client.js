// Provider-agnostic client for any OpenAI-compatible /chat/completions API (AvalAI, GapGPT, OpenAI…).
// Configured only by env (AI_BASE_URL, AI_API_KEY, AI_MODEL, AI_VISION_MODEL). No key = demo mode (see demo.js).
import { env } from '../../config/env.js';
import { HttpError } from '../../utils/HttpError.js';

export const isAiConfigured = () => Boolean(env.ai.apiKey);

export const aiInfo = () => ({
  mode: isAiConfigured() ? 'ai' : 'demo',
  model: isAiConfigured() ? env.ai.model : null,
  visionModel: isAiConfigured() ? env.ai.visionModel : null,
});

/** Model routing: attachments (photos, lab images, lab PDF text) → vision model, else AI_MODEL. */
export const pickModel = (hasAttachments) =>
  isAiConfigured() ? (hasAttachments ? env.ai.visionModel : env.ai.model) : null;

/** User message content with text + images (images are data URLs: "data:image/jpeg;base64,..."). */
export function visionContent(text, imageDataUrls = []) {
  return [
    { type: 'text', text },
    ...imageDataUrls.map((url) => ({ type: 'image_url', image_url: { url, detail: 'high' } })),
  ];
}

// Provider replies that mean the account balance is used up (AvalAI, OpenAI-style gateways).
const NO_CREDIT = /credit|balance|insufficient|quota|billing|payment|اعتبار|موجودی/i;
export const NO_CREDIT_MESSAGE =
  'اعتبار سرویس هوش مصنوعی تمام شده؛ پنل AvalAI را شارژ کنید یا بدون عکس ارسال کنید';

async function post(body, timeoutMs = env.ai.timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${env.ai.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.ai.apiKey}` },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) {
      const detail = data?.error?.message || response.statusText;
      const noCredit =
        response.status === 402 || NO_CREDIT.test(`${detail} ${data?.error?.code ?? ''}`);
      const error = new HttpError(
        502,
        noCredit ? NO_CREDIT_MESSAGE : `سرویس هوش مصنوعی خطا داد (${response.status}): ${detail}`,
      );
      error.noCredit = noCredit;
      error.providerStatus = response.status;
      throw error;
    }
    return data?.choices?.[0]?.message?.content ?? '';
  } catch (error) {
    if (error.name === 'AbortError')
      throw new HttpError(504, 'پاسخ هوش مصنوعی طول کشید؛ دوباره امتحان کن');
    if (error instanceof HttpError) throw error;
    throw new HttpError(502, `ارتباط با سرویس هوش مصنوعی برقرار نشد: ${error.message}`);
  } finally {
    clearTimeout(timer);
  }
}

/** Pulls the first JSON object out of a model reply (tolerates ```json fences and extra text). */
export function parseJsonReply(text) {
  const cleaned = String(text ?? '')
    .replace(/```(?:json)?/gi, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1));
      } catch {
        /* fall through */
      }
    }
  }
  throw new HttpError(502, 'خروجی هوش مصنوعی قابل خواندن نبود؛ دوباره امتحان کن');
}

/**
 * Sends messages and returns the parsed JSON object.
 * Asks for response_format=json_object; if the gateway rejects that option, retries once without it.
 */
export async function chatJson(
  messages,
  { model = env.ai.model, temperature = 0.4, maxTokens = 6000, timeoutMs } = {},
) {
  const body = { model, messages, temperature, max_tokens: maxTokens };
  let text;
  try {
    text = await post({ ...body, response_format: { type: 'json_object' } }, timeoutMs);
  } catch (error) {
    if (error.providerStatus !== 400 || error.noCredit) throw error;
    text = await post(body, timeoutMs); // some gateways/models don't support response_format
  }
  return parseJsonReply(text);
}

/** Plain-text completion (used to re-summarize the coach style guide). */
export const chatText = (messages, { temperature = 0.3, maxTokens = 900 } = {}) =>
  post({ model: env.ai.model, messages, temperature, max_tokens: maxTokens });
