import { VOICE_SYSTEM_PROMPT, buildExplanationPrompt } from './promptTemplates';
import { env } from '../../config/env.config';
import { ConditionBreakdown } from '../eligibilityEngine/eligibilityScorer';

interface AnthropicResponse {
  content?: Array<{
    type?: string;
    text?: string;
  }>;
}

export const explainIneligibility = async (
  schemeName: string,
  breakdown: ConditionBreakdown[]
): Promise<string> => {
  const failedConditions = breakdown
    .filter((b) => !b.passed)
    .map((b) => ({
      field: b.field,
      requiredValue: b.requiredValue,
      actualValue: b.actualValue,
    }));

  if (failedConditions.length === 0) {
    return `Aap "${schemeName}" ke liye eligible hain.`;
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': env.aiApiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 200,
      system: VOICE_SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: buildExplanationPrompt(schemeName, failedConditions),
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`Anthropic API error: ${response.status} ${response.statusText}`);
  }

  const data = (await response.json()) as AnthropicResponse;

  const text = data.content?.[0]?.text;

  if (!text) {
    throw new Error('Invalid response received from Anthropic API');
  }

  return text;
};