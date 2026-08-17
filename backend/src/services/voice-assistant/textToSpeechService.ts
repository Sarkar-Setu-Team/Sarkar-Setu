import { env } from '../../config/env.config';

// Converts the assistant's text response into spoken audio for playback
export const synthesizeSpeech = async (text: string, language: string = 'en'): Promise<Buffer> => {
  const voice = language === 'hi' ? 'alloy' : 'alloy'; // model supports multilingual output via same voice

  const response = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.ttsApiKey}`,
    },
    body: JSON.stringify({ model: 'tts-1', input: text, voice }),
  });

  if (!response.ok) {
    throw new Error(`TTS synthesis failed: ${response.statusText}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  return Buffer.from(arrayBuffer);
};