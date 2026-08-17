import { env } from '../../config/env.config';

interface WhisperResponse {
  text?: string;
}

// Uses OpenAI Whisper API to transcribe audio
export const transcribeAudio = async (
  audioBuffer: Buffer,
  language: string = 'en'
): Promise<string> => {
  const formData = new FormData();

  formData.append(
    'file',
    new Blob([audioBuffer]),
    'audio.webm'
  );

  formData.append('model', 'whisper-1');
  formData.append('language', language === 'hi' ? 'hi' : 'en');

  const response = await fetch(
    'https://api.openai.com/v1/audio/transcriptions',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.whisperApiKey}`,
      },
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error(
      `Whisper transcription failed: ${response.status} ${response.statusText}`
    );
  }

  const data = (await response.json()) as WhisperResponse;

  if (!data.text) {
    throw new Error('Invalid response received from Whisper API');
  }

  return data.text;
};