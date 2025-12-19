import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/roleMiddleware';
import {
  getMyCoursesForStudent,
  getCourseChaptersForStudent,
} from '../controllers/studentCourses.controller';

const router = Router();

router.use(authMiddleware, requireRole('student'));

router.get('/courses/my', getMyCoursesForStudent);
router.get('/courses/:id/chapters', getCourseChaptersForStudent);

export default router;
