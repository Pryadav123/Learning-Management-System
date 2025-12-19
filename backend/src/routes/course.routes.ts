import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/roleMiddleware';
import {
  createCourseController,
  getMyCoursesController,
  updateCourseController,
  deleteCourseController,
} from '../controllers/course.controller';
import { assignCourseController } from '../controllers/assignment.controller';

const router = Router();

router.use(authMiddleware, requireRole('mentor'));

router.post('/', createCourseController);
router.get('/my', getMyCoursesController);
router.put('/:id', updateCourseController);
router.delete('/:id', deleteCourseController);

// Assign course to students (mentor only)
router.post('/:id/assign', assignCourseController);

export default router;
