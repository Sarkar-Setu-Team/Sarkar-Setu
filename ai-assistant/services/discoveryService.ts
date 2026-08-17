// Standalone version of the discovery logic — mirrors backend/src/services/voice-assistant/schemeDiscoveryService.ts
// Kept here as the ai-assistant module's own entry point so this folder can be deployed/tested
// independently of the main backend if the AI layer is ever split into its own service.

import fs from 'fs';
import path from 'path';

interface SchemeSummary {
  name: string;
  description: string;
}

const BASE_PROMPT = fs.readFileSync(path.join(__dirname, '../prompts/base_system_prompt.txt'), 'utf-8');
const DISCOVERY_PROMPT = fs.readFileSync(path.join(__dirname, '../prompts/scheme_discovery_prompt.txt'), 'utf-8');

export const discoverSchemes = async (
  userQuery: string,
  matchedSchemes: SchemeSummary[],
  apiKey: string
): Promise<string> => {
  if (matchedSchemes.length === 0) {
    return "Mujhe aapke query se milti-julti koi scheme nahi mili. Kripya thoda aur specific batayein.";
  }

  const schemeContext = matchedSchemes.map((s) => `${s.name}: ${s.description}`).join('\n');

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 300,
      system: `${BASE_PROMPT}\n\n${DISCOVERY_PROMPT}`,
      messages: [{ role: 'user', content: `User asked: "${userQuery}"\n\nMatched schemes:\n${schemeContext}` }],
    }),
  });

  const data = await response.json();
  return data.content[0].text;
};