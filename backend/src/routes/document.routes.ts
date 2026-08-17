import { Router } from 'express';
import {
  listUserDocuments,
  uploadDocument,
  getReadinessForScheme,
} from '../controllers/document.controller';
import { authenticate } from '../middleware/auth.middleware';
import { uploadSingleFile } from '../middleware/uploadHandler.middleware';

const router = Router();

router.use(authenticate);
router.get('/', listUserDocuments);
router.post('/upload', uploadSingleFile, uploadDocument);
router.get('/readiness/:schemeId', getReadinessForScheme);

export default router;