import { VOICE_QUERY_TYPES } from '../../config/constants';

export interface ParsedIntent {
  queryType: string;
  keywords: string[];
}

// Lightweight keyword-based intent classification before routing to the right AI service.
// Kept rule-based (not AI-based) so the core routing stays fast, predictable, and cheap —
// the LLM is only invoked after we already know which flow to use.
const INTENT_KEYWORDS: Record<string, string[]> = {
  [VOICE_QUERY_TYPES.SCHEME_DISCOVERY]: ['scheme', 'benefit', 'yojana', 'find', 'chahiye', 'khoj'],
  [VOICE_QUERY_TYPES.ELIGIBILITY_EXPLANATION]: ['eligible', 'kyun nahi', 'why not', 'patr', 'qualify'],
  [VOICE_QUERY_TYPES.DOCUMENT_HELP]: ['document', 'kagaz', 'proof', 'certificate', 'upload'],
};

export const parseIntent = (transcript: string): ParsedIntent => {
  const lower = transcript.toLowerCase();

  for (const [type, keywords] of Object.entries(INTENT_KEYWORDS)) {
    const matched = keywords.filter((kw) => lower.includes(kw));
    if (matched.length > 0) {
      return { queryType: type, keywords: matched };
    }
  }

  return { queryType: VOICE_QUERY_TYPES.GENERAL, keywords: [] };
};