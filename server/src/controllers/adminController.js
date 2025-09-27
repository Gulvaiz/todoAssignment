import { User } from '../models/User.js';
import { Todo } from '../models/Todo.js';

export async function listUsers(req, res) {
  const users = await User.find({}, { passwordHash: 0 }).sort({ createdAt: -1 });
  res.json(users);
}

export async function updateUserRole(req, res) {
  const { id } = req.params;
  const { role } = req.body;
  if (!['user', 'admin'].includes(role)) {
    return res.status(400).json({ message: 'Invalid role' });
  }
  const user = await User.findByIdAndUpdate(id, { role }, { new: true, select: '-passwordHash' });
  if (!user) return res.status(404).json({ message: 'Not found' });
  res.json(user);
}

export async function listAllTodos(req, res) {
  const todos = await Todo.find({}).sort({ createdAt: -1 });
  res.json(todos);
}


