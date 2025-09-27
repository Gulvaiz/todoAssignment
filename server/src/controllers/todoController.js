import { validationResult } from 'express-validator';
import { Todo } from '../models/Todo.js';

export async function listTodos(req, res) {
  try {
    const filter = req.user.role === 'admin' ? {} : { user: req.user.userId };
    const todos = await Todo.find(filter).sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
}

export async function createTodo(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { title, description, dueDate, category } = req.body;
    const todo = await Todo.create({
      title,
      description: description || '',
      dueDate: dueDate ? new Date(dueDate) : undefined,
      category,
      user: req.user.userId,
    });
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
}

export async function updateTodo(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { id } = req.params;
  const { title, description, dueDate, category, completed } = req.body;
  try {
    const todo = await Todo.findById(id);
    if (!todo) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && String(todo.user) !== req.user.userId) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (dueDate !== undefined) todo.dueDate = dueDate ? new Date(dueDate) : undefined;
    if (category !== undefined) todo.category = category;
    if (completed !== undefined) todo.completed = completed;
    await todo.save();
    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
}

export async function deleteTodo(req, res) {
  const { id } = req.params;
  try {
    const todo = await Todo.findById(id);
    if (!todo) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && String(todo.user) !== req.user.userId) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    await todo.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
}

export async function toggleComplete(req, res) {
  const { id } = req.params;
  try {
    const todo = await Todo.findById(id);
    if (!todo) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && String(todo.user) !== req.user.userId) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
}


