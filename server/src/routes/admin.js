import { Router } from 'express';
import { param, body } from 'express-validator';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { listAllTodos, listUsers, updateUserRole } from '../controllers/adminController.js';

const router = Router();

router.use(requireAuth, requireRole('admin'));

router.get('/users', listUsers);
router.patch('/users/:id/role', [param('id').isMongoId(), body('role').isIn(['user', 'admin'])], updateUserRole);
router.get('/todos', listAllTodos);

export default router;


