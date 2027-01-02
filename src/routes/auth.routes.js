import express from 'express';
import { validate } from '../middlewares/validate.js'
import { authenticateUser } from '../middlewares/auth.middleware.js'
import { authorizeRoles } from '../middlewares/authorize.middleware.js'
import { registerSchema, loginSchema } from '../validators/auth.validator.js'
import { registerUser, loginUser, getCurrentUser } from '../controllers/auth.controller.js';
const router = express.Router();

router.post('/register', validate(registerSchema), registerUser);
router.post('/login', validate(loginSchema), loginUser);
router.get('/me', authenticateUser, getCurrentUser);


export default router;
