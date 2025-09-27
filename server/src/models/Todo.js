import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, maxlength: 100, trim: true },
    description: { type: String, maxlength: 500, default: '' },
    dueDate: { type: Date },
    category: { type: String, enum: ['Urgent', 'Non-Urgent'], required: true },
    completed: { type: Boolean, default: false },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export const Todo = mongoose.model('Todo', todoSchema);


