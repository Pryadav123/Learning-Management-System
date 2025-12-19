import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/roleMiddleware';
const router = Router();
router.get('/student-only', authMiddleware, requireRole('student'), (req, res) => {
    res.json({ message: 'Hello student', user: req.user });
});
export default router;
//# sourceMappingURL=test.routes.js.map