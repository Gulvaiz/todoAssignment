import { useEffect, useState } from 'react'
import api from '../lib/api.js'

export default function Admin() {
  const [users, setUsers] = useState([])
  const [todos, setTodos] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ title: '', description: '', category: 'Non-Urgent', dueDate: '', completed: false })
  const [showAllTodos, setShowAllTodos] = useState(true)

  const fetchData = async () => {
    const [u, t] = await Promise.all([
      api.get('/admin/users'),
      api.get('/admin/todos'),
    ])
    setUsers(u.data)
    setTodos(t.data)
  }

  useEffect(() => { fetchData() }, [])

  const toggleRole = async (user) => {
    const newRole = user.role === 'admin' ? 'user' : 'admin'
    await api.patch(`/admin/users/${user._id}/role`, { role: newRole })
    fetchData()
  }

  const onEdit = (todo) => {
    setEditing(todo)
    setForm({
      title: todo.title,
      description: todo.description || '',
      category: todo.category,
      dueDate: todo.dueDate ? new Date(todo.dueDate).toISOString().slice(0, 10) : '',
      completed: !!todo.completed,
    })
  }

  const onDelete = async (todo) => {
    await api.delete(`/todos/${todo._id}`)
    fetchData()
  }

  const onToggleComplete = async (todo) => {
    await api.patch(`/todos/${todo._id}/complete`)
    fetchData()
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!editing) return
    await api.put(`/todos/${editing._id}`, form)
    setEditing(null)
    setForm({ title: '', description: '', category: 'Non-Urgent', dueDate: '', completed: false })
    fetchData()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <button className="text-sm text-blue-600" onClick={() => setShowAllTodos((v) => !v)}>
          {showAllTodos ? 'Hide Todos' : 'Show Todos'}
        </button>
      </div>

      <section className="rounded bg-white p-4 shadow">
        <h2 className="mb-3 text-lg font-semibold">Users</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left">
                <th className="py-2">Email</th>
                <th className="py-2">Username</th>
                <th className="py-2">Role</th>
                <th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t">
                  <td className="py-2">{u.email}</td>
                  <td className="py-2">{u.username}</td>
                  <td className="py-2">{u.role}</td>
                  <td className="py-2">
                    <button className="text-blue-600" onClick={() => toggleRole(u)}>
                      Set {u.role === 'admin' ? 'user' : 'admin'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {showAllTodos && (
        <section className="rounded bg-white p-4 shadow">
          <h2 className="mb-3 text-lg font-semibold">All Todos</h2>
          <div className="grid gap-2">
            {todos.map((t) => (
              <div key={t._id} className="flex items-center justify-between border-b py-2 text-sm">
                <div>
                  <div className="font-medium">{t.title} {t.completed && <span className="text-xs text-green-600">(Done)</span>}</div>
                  <div className="text-gray-600">{t.description}</div>
                  <div className="text-xs text-gray-500">{t.category} {t.dueDate && `• Due ${new Date(t.dueDate).toLocaleDateString()}`}</div>
                </div>
                <div className="flex gap-3">
                  <button className="text-blue-600" onClick={() => onToggleComplete(t)}>Toggle</button>
                  <button className="text-amber-600" onClick={() => onEdit(t)}>Edit</button>
                  <button className="text-red-600" onClick={() => onDelete(t)}>Delete</button>
                </div>
              </div>
            ))}
          </div>

          {editing && (
            <form onSubmit={onSubmit} className="mt-4 grid gap-3 border-t pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-sm font-medium text-gray-700">Title</span>
                  <input className="mt-1 w-full rounded border px-3 py-2" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </label>
                <label className="block">
                  <span className="block text-sm font-medium text-gray-700">Due Date</span>
                  <input type="date" className="mt-1 w-full rounded border px-3 py-2" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
                </label>
                <label className="block">
                  <span className="block text-sm font-medium text-gray-700">Category</span>
                  <select className="mt-1 w-full rounded border px-3 py-2" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option>Non-Urgent</option>
                    <option>Urgent</option>
                  </select>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={form.completed} onChange={(e) => setForm({ ...form, completed: e.target.checked })} />
                  <span className="text-sm">Completed</span>
                </label>
                <label className="md:col-span-2 block">
                  <span className="block text-sm font-medium text-gray-700">Description</span>
                  <textarea rows="3" className="mt-1 w-full rounded border px-3 py-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </label>
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" className="text-sm" onClick={() => setEditing(null)}>Cancel</button>
                <button type="submit" className="rounded bg-blue-600 px-3 py-2 text-white">Save Changes</button>
              </div>
            </form>
          )}
        </section>
      )}
    </div>
  )
}


