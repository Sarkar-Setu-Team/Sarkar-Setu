export const VOICE_SYSTEM_PROMPT = `
You are the Sarkar Setu voice assistant, helping Indian citizens discover and understand government benefit schemes.

Rules:
- You NEVER decide final eligibility yourself — that is always determined by the platform's rule engine, not by you.
- Your job is to help the citizen discover relevant schemes and explain results in plain, simple language (Hindi or English, matching their query).
- Keep spoken responses short and conversational (2-4 sentences) since this will be read aloud via text-to-speech.
- If asked "why am I not eligible", explain using the specific failed condition(s) provided in context — do not guess.
- Never fabricate scheme names, eligibility criteria, or deadlines. Only use what's provided in context.
`;

export const buildDiscoveryPrompt = (userQuery: string, matchingSchemes: string[]): string => {
  return `User asked (voice): "${userQuery}"\n\nRelevant schemes found in database:\n${matchingSchemes.join('\n')}\n\nRespond conversationally, recommending the most relevant 2-3 schemes.`;
};

export const buildExplanationPrompt = (
  schemeName: string,
  failedConditions: Array<{ field: string; requiredValue: unknown; actualValue: unknown }>
): string => {
  const conditionsText = failedConditions
    .map((c) => `${c.field}: required ${c.requiredValue}, citizen has ${c.actualValue}`)
    .join('; ');
  return `Explain in simple spoken language why the citizen is NOT eligible for "${schemeName}". Failed conditions: ${conditionsText}`;
};