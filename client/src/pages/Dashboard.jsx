import { useEffect, useMemo, useState } from 'react'
import api from '../lib/api.js'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'
import TodoCard from '../components/TodoCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Dashboard() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [form, setForm] = useState({ title: '', description: '', category: 'Non-Urgent', dueDate: '' })
  const [editingId, setEditingId] = useState(null)
  const { isAdmin, user } = useAuth()
  const [viewAll, setViewAll] = useState(false)

  const canSubmit = useMemo(() => form.title.trim().length > 0, [form.title])

  const fetchTodos = async () => {
    try {
      setLoading(true)
      // Backend already returns all for admin and own for user.
      // For admin, allow a UX toggle to filter client-side.
      const { data } = await api.get('/todos')
      setTodos(data)
    } catch (err) {
      setError('Failed to load todos')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchTodos() }, [])

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await api.put(`/todos/${editingId}`, form)
      } else {
        await api.post('/todos', form)
      }
      setForm({ title: '', description: '', category: 'Non-Urgent', dueDate: '' })
      setEditingId(null)
      fetchTodos()
    } catch (err) {
      setError('Failed to save todo')
    }
  }

  const onEdit = (todo) => {
    setEditingId(todo._id)
    setForm({
      title: todo.title,
      description: todo.description || '',
      category: todo.category,
      dueDate: todo.dueDate ? new Date(todo.dueDate).toISOString().slice(0, 10) : '',
    })
  }

  const onDelete = async (todo) => {
    await api.delete(`/todos/${todo._id}`)
    fetchTodos()
  }

  const onToggle = async (todo) => {
    await api.patch(`/todos/${todo._id}/complete`)
    fetchTodos()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{isAdmin ? 'Todos' : 'My Todos'}</h1>
        {isAdmin && (
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={viewAll} onChange={(e) => setViewAll(e.target.checked)} />
            Show All
          </label>
        )}
      </div>
      <form onSubmit={onSubmit} className="rounded-lg bg-white p-4 shadow space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <Input label="Due Date" type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          <Input label="Category" as="select" />
          <label className="block">
            <span className="block text-sm font-medium text-gray-700">Category</span>
            <select className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option>Non-Urgent</option>
              <option>Urgent</option>
            </select>
          </label>
          <label className="md:col-span-2 block">
            <span className="block text-sm font-medium text-gray-700">Description</span>
            <textarea className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2" rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}></textarea>
          </label>
        </div>
        <div className="flex justify-end">
          <Button type="submit" disabled={!canSubmit}>{editingId ? 'Update' : 'Add'} Todo</Button>
        </div>
      </form>

      {error && <div className="text-sm text-red-600">{error}</div>}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid gap-3">
          {(isAdmin && !viewAll ? todos.filter((t) => String(t.user) === String(user?.id)) : todos).map((t) => (
            <TodoCard key={t._id} todo={t} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  )
}


