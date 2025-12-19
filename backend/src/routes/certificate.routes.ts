import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/roleMiddleware';
import { getCertificateController } from '../controllers/certificate.controller';

const router = Router();

router.use(authMiddleware, requireRole('student'));

router.get('/certificates/:courseId', getCertificateController);

export default router;
