import { Router } from 'express';
import { register, login, getCurrentUser } from '../controllers/auth.controller';
import { validateRegister, validateLogin } from '../middleware/validation';
import { authenticate } from '../middleware/auth';

const router = Router();

// POST /api/auth/register - Register a new user
router.post('/register', validateRegister, register);

// POST /api/auth/login - Login user
router.post('/login', validateLogin, login);

// GET /api/auth/me - Get current user (protected)
router.get('/me', authenticate, getCurrentUser);

export default router;
