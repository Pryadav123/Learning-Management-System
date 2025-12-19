import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/roleMiddleware';
const router = Router();
router.get('/prem', authMiddleware, requireRole('prem'), (req, res) => {
    res.json({ message: 'Hello prem', user: req.user });
});
export default router;
//# sourceMappingURL=test.routes.js.map