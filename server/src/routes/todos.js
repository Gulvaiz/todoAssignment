import { Router } from 'express';
import { body, param } from 'express-validator';
import { requireAuth } from '../middleware/auth.js';
import { createTodo, deleteTodo, listTodos, toggleComplete, updateTodo } from '../controllers/todoController.js';

const router = Router();

router.use(requireAuth);

router.get('/', listTodos);

router.post(
  '/',
  [
    body('title').isString().trim().isLength({ min: 1, max: 100 }),
    body('description').optional().isString().isLength({ max: 500 }),
    body('dueDate').optional().isISO8601().toDate(),
    body('category').isIn(['Urgent', 'Non-Urgent']),
  ],
  createTodo
);

router.put(
  '/:id',
  [
    param('id').isMongoId(),
    body('title').optional().isString().trim().isLength({ min: 1, max: 100 }),
    body('description').optional().isString().isLength({ max: 500 }),
    body('dueDate').optional().isISO8601().toDate(),
    body('category').optional().isIn(['Urgent', 'Non-Urgent']),
    body('completed').optional().isBoolean(),
  ],
  updateTodo
);

router.delete('/:id', [param('id').isMongoId()], deleteTodo);

router.patch('/:id/complete', [param('id').isMongoId()], toggleComplete);

export default router;


