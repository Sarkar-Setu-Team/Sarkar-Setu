import SchemeModel from '../../models/Scheme.model';
import { VOICE_SYSTEM_PROMPT, buildDiscoveryPrompt } from './promptTemplates';
import { env } from '../../config/env.config';

interface AnthropicResponse {
  content?: Array<{
    type?: string;
    text?: string;
  }>;
}

export const discoverSchemes = async (
  userQuery: string,
  userState?: string
): Promise<string> => {
  // Simple text search across scheme name/description first
  // (keeps this fast + cheap)
  const matches = await SchemeModel.find({
    $text: { $search: userQuery },
    isActive: true,
    ...(userState
      ? {
          $or: [
            { applicableStates: userState },
            { applicableRegionType: 'central' },
          ],
        }
      : {}),
  }).limit(5);

  if (matches.length === 0) {
    return 'Mujhe aapke query se milti-julti koi scheme nahi mili. Kripya thoda aur specific batayein, jaise "education" ya "housing".';
  }

  const schemeSummaries = matches.map(
    (s) => `${s.name}: ${s.description}`
  );

  const response = await fetch(
    'https://api.anthropic.com/v1/messages',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': env.aiApiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 300,
        system: VOICE_SYSTEM_PROMPT,
        messages: [
          {
            role: 'user',
            content: buildDiscoveryPrompt(
              userQuery,
              schemeSummaries
            ),
          },
        ],
      }),
    }
  );

  if (!response.ok) {
    throw new Error(
      `Anthropic API error: ${response.status} ${response.statusText}`
    );
  }

  const data = (await response.json()) as AnthropicResponse;

  const text = data.content?.[0]?.text;

  if (!text) {
    throw new Error(
      'Invalid response received from Anthropic API'
    );
  }

  return text;
};