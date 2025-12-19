import { Router } from 'express';
import { registerStudent, login } from '../controllers/auth.controller';

const router = Router();

router.post('/register', registerStudent);
router.post('/login', login);

export default router;
