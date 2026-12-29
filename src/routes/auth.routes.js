import express from 'express';
import { validate } from '../middlewares/validate.js'
import { registerSchema } from '../validators/auth.validator.js'
import { registerUser } from '../controllers/auth.controller.js';
const router = express.Router();

router.post('/register', validate(registerSchema), registerUser);

export default router;
