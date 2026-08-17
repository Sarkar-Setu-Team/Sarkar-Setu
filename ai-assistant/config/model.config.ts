import dotenv from 'dotenv';
dotenv.config();

export const modelConfig = {
  provider: 'anthropic',
  chatModel: 'claude-sonnet-4-6',
  maxTokens: 300,
  temperature: 0.4,
  apiKey: process.env.AI_API_KEY || '',
};