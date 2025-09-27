export default function TodoCard({ todo, onToggle, onEdit, onDelete }) {
  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">
            {todo.title}
            {todo.completed && <span className="ml-2 text-xs text-green-600">(Done)</span>}
          </h3>
          {todo.description && <p className="mt-1 text-sm text-gray-700">{todo.description}</p>}
          <div className="mt-2 text-xs text-gray-500 flex gap-3">
            <span>Category: {todo.category}</span>
            {todo.dueDate && <span>Due: {new Date(todo.dueDate).toLocaleDateString()}</span>}
          </div>
        </div>
        <div className="flex gap-2">
          <button className="text-sm text-blue-600" onClick={() => onToggle(todo)}>Toggle</button>
          <button className="text-sm text-amber-600" onClick={() => onEdit(todo)}>Edit</button>
          <button className="text-sm text-red-600" onClick={() => onDelete(todo)}>Delete</button>
        </div>
      </div>
    </div>
  )
}


