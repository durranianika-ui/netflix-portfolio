import { functionsBaseUrl, supabaseAnonKey } from "@/lib/supabaseClient";
import { buildAssistantContext } from "@/data/assistantContext";

export interface AskAnikaMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AskAnikaResult {
  answer: string;
  /** True when the answer came from the local grounded matcher, not Gemini. */
  offline: boolean;
}

const NO_INFO =
  "The portfolio does not provide that information. You can reach Anika directly at anikamehendiratta02@gmail.com.";

/**
 * Ask Anika.
 *
 * The browser only ever calls the Edge Function at
 * `<project>/functions/v1/ask-anika`. The Gemini key lives in Supabase
 * secrets and is never present in this bundle.
 *
 * With no Supabase project configured, this falls back to a local grounded
 * matcher over the same approved context, so the feature degrades to
 * "answers only what the portfolio states" rather than breaking.
 */
export async function askAnika(
  question: string,
  history: AskAnikaMessage[] = [],
): Promise<AskAnikaResult> {
  if (!functionsBaseUrl || !supabaseAnonKey) {
    return { answer: answerLocally(question), offline: true };
  }

  try {
    const res = await fetch(`${functionsBaseUrl}/ask-anika`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${supabaseAnonKey}`,
        apikey: supabaseAnonKey,
      },
      body: JSON.stringify({ question, history }),
    });

    if (!res.ok) {
      return { answer: answerLocally(question), offline: true };
    }

    const json = (await res.json()) as { answer?: string };
    const answer = json.answer?.trim();
    return answer
      ? { answer, offline: false }
      : { answer: answerLocally(question), offline: true };
  } catch {
    return { answer: answerLocally(question), offline: true };
  }
}

/**
 * Grounded offline matcher.
 *
 * Scores the question against the approved context sections and returns the
 * best match verbatim. It cannot fabricate: if nothing scores, it says the
 * portfolio does not cover it.
 */
function answerLocally(question: string): string {
  const sections = buildAssistantContext();
  const words = question
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3);

  if (words.length === 0) return NO_INFO;

  let best: { score: number; text: string } | null = null;

  for (const section of sections) {
    const haystack = `${section.topic} ${section.content}`.toLowerCase();
    let score = 0;
    for (const w of words) if (haystack.includes(w)) score += 1;
    if (score > 0 && (!best || score > best.score)) {
      best = { score, text: `**${section.topic}**\n\n${section.content}` };
    }
  }

  if (!best || best.score < 2) return NO_INFO;
  return best.text;
}

export const SUGGESTED_QUESTIONS = [
  "What commercial growth has Anika delivered?",
  "What OTA platforms has Anika managed?",
  "What is Anika's leadership experience?",
  "How has Anika used AI automation?",
  "What paid-media results has Anika achieved?",
  "Is Anika open to relocation?",
];
