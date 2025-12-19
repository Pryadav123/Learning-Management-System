import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/roleMiddleware';
import {
  addChapterController,
  getChaptersForCourseController,
} from '../controllers/chapter.controller';

const router = Router();

router.use(authMiddleware, requireRole('mentor'));

router.post('/courses/:id/chapters', addChapterController);
router.get('/courses/:id/chapters', getChaptersForCourseController);

export default router;
