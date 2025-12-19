import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/roleMiddleware';
import { listUsers, approveMentorController, deleteUserController } from '../controllers/admin.controller';

const router = Router();

router.use(authMiddleware, requireRole('admin'));

router.get('/users', listUsers);
router.put('/users/:id/approve-mentor', approveMentorController);
router.delete('/users/:id', deleteUserController);

export default router;
