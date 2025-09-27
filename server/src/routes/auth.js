import { Router } from 'express';
import { body } from 'express-validator';
import { login, register } from '../controllers/authController.js';

const router = Router();

router.post(
  '/register',
  [
    body('email').isEmail().withMessage('Valid email required'),
    body('username').isString().trim().isLength({ min: 3 }).withMessage('Username min length 3'),
    body('password').isString().isLength({ min: 8 }).withMessage('Password min length 8'),
  ],
  register
);

router.post(
  '/login',
  [
    body('emailOrUsername').isString().withMessage('Email or username required'),
    body('password').isString().withMessage('Password required'),
  ],
  login
);

export default router;


