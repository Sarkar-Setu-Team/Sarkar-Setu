import fs from 'fs';
import path from 'path';

interface ConditionResult {
  field: string;
  requiredValue: unknown;
  actualValue: unknown;
  passed: boolean;
}

const BASE_PROMPT = fs.readFileSync(path.join(__dirname, '../prompts/base_system_prompt.txt'), 'utf-8');
const EXPLAINER_PROMPT = fs.readFileSync(path.join(__dirname, '../prompts/eligibility_explainer_prompt.txt'), 'utf-8');

export const explainEligibilityResult = async (
  schemeName: string,
  breakdown: ConditionResult[],
  apiKey: string
): Promise<string> => {
  const conditionsText = breakdown
    .map((c) => `${c.field}: required ${c.requiredValue}, citizen has ${c.actualValue} — ${c.passed ? 'PASSED' : 'FAILED'}`)
    .join('\n');

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 250,
      system: `${BASE_PROMPT}\n\n${EXPLAINER_PROMPT}`,
      messages: [{ role: 'user', content: `Scheme: ${schemeName}\n\nCondition breakdown:\n${conditionsText}` }],
    }),
  });

  const data = await response.json();
  return data.content[0].text;
};