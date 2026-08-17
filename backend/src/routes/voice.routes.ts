import { Router } from 'express';
import { processVoiceQuery } from '../controllers/voice.controller';
import { authenticate } from '../middleware/auth.middleware';
import { uploadAudioFile } from '../middleware/uploadHandler.middleware';
import { voiceQueryRateLimiter } from '../middleware/rateLimiter.middleware';

const router = Router();

router.use(authenticate);
router.post('/query', voiceQueryRateLimiter, uploadAudioFile, processVoiceQuery);

export default router;