// import { Response } from 'express';
// import { asyncHandler } from '../utils/asyncHandler';
// import { success, error } from '../utils/responseFormatter';
// import { AuthRequest } from '../middleware/auth.middleware';
// import { transcribeAudio } from '../services/voice-assistant/speechToTextService';
// import { synthesizeSpeech } from '../services/voice-assistant/textToSpeechService';
// import { parseIntent } from '../services/voice-assistant/intentParserService';
// import { discoverSchemes } from '../services/voice-assistant/schemeDiscoveryService';
// import { explainIneligibility } from '../services/voice-assistant/explanationService';
// import UserModel from '../models/User.model';
// import VoiceQueryLogModel from '../models/VoiceQueryLog.model';
// import { VOICE_QUERY_TYPES } from '../config/constants';

// export const processVoiceQuery = asyncHandler(async (req: AuthRequest, res: Response) => {
//   const file = (req as any).file;
//   const { textFallback, language = 'en' } = req.body;

//   if (!file && !textFallback) {
//     return error(res, 400, 'No audio or text query provided');
//   }

//   // Prefer actual audio transcription; fall back to typed text if browser already did speech-to-text
//   const transcript = file ? await transcribeAudio(file.buffer, language) : textFallback;

//   const intent = parseIntent(transcript);
//   const user = await UserModel.findById(req.user!.userId);
//   const userState = user?.profile?.state;

//   let responseText: string;

//   if (intent.queryType === VOICE_QUERY_TYPES.SCHEME_DISCOVERY) {
//     responseText = await discoverSchemes(transcript, userState);
//   } else if (intent.queryType === VOICE_QUERY_TYPES.ELIGIBILITY_EXPLANATION) {
//     // In a full implementation, scheme name would be extracted from context/session
//     responseText = 'Kripya specify karein kaunsi scheme ke baare mein aap puchh rahe hain.';
//   } else {
//     responseText = await discoverSchemes(transcript, userState);
//   }

//   const audioBuffer = await synthesizeSpeech(responseText, language);

//   await VoiceQueryLogModel.create({
//     userId: req.user!.userId,
//     transcript,
//     queryType: intent.queryType,
//     responseText,
//     language,
//   });

//   return success(res, 200, 'Voice query processed', {
//     transcript,
//     responseText,
//     audioResponseBase64: audioBuffer.toString('base64'),
//     queryType: intent.queryType,
//   });
// });

import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { success, error } from '../utils/responseFormatter';
import { AuthRequest } from '../middleware/auth.middleware';
import { transcribeAudio } from '../services/voice-assistant/speechToTextService';
import { synthesizeSpeech } from '../services/voice-assistant/textToSpeechService';
import { parseIntent } from '../services/voice-assistant/intentParserService';
import { discoverSchemes } from '../services/voice-assistant/schemeDiscoveryService';
import UserModel from '../models/User.model';
import VoiceQueryLogModel from '../models/VoiceQueryLog.model';
import { VOICE_QUERY_TYPES } from '../config/constants';
import { env } from '../config/env.config';

export const processVoiceQuery = asyncHandler(async (req: AuthRequest, res: Response) => {
  // Fails clearly and early if AI keys aren't configured yet, instead of an unhandled
  // fetch error deep inside speechToTextService — makes local setup debugging much faster.
  if (!env.aiApiKey || !env.whisperApiKey) {
    return error(res, 503, 'Voice assistant is not configured yet — AI_API_KEY / WHISPER_API_KEY missing in backend .env');
  }

  const file = (req as any).file;
  const { textFallback, language = 'en' } = req.body;

  if (!file && !textFallback) {
    return error(res, 400, 'No audio or text query provided');
  }

  const transcript = file ? await transcribeAudio(file.buffer, language) : textFallback;

  const intent = parseIntent(transcript);
  const user = await UserModel.findById(req.user!.userId);
  const userState = user?.profile?.state;

  let responseText: string;

  if (intent.queryType === VOICE_QUERY_TYPES.SCHEME_DISCOVERY || intent.queryType === VOICE_QUERY_TYPES.GENERAL) {
    responseText = await discoverSchemes(transcript, userState);
  } else if (intent.queryType === VOICE_QUERY_TYPES.ELIGIBILITY_EXPLANATION) {
    responseText = 'Kripya specify karein kaunsi scheme ke baare mein aap puchh rahe hain.';
  } else {
    responseText = await discoverSchemes(transcript, userState);
  }

  let audioResponseBase64: string | undefined;
  try {
    const audioBuffer = await synthesizeSpeech(responseText, language);
    audioResponseBase64 = audioBuffer.toString('base64');
  } catch (ttsError) {
    // Text response still works even if TTS specifically fails/isn't configured —
    // degrade gracefully instead of failing the whole request.
    console.warn('TTS synthesis failed, returning text-only response:', ttsError);
  }

  await VoiceQueryLogModel.create({
    userId: req.user!.userId,
    transcript,
    queryType: intent.queryType,
    responseText,
    language,
  });

  return success(res, 200, 'Voice query processed', {
    transcript,
    responseText,
    audioResponseBase64,
    queryType: intent.queryType,
  });
});