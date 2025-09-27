import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function NavBar() {
  const { isAuthenticated, user, setToken, setUser, isAdmin } = useAuth()
  const navigate = useNavigate()

  const logout = () => {
    setToken(null)
    setUser(null)
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold">TodoApp</Link>
        <div className="flex items-center gap-4">
          {isAuthenticated && (
            <>
              <Link to="/dashboard" className="text-sm">Dashboard</Link>
              {isAdmin && <Link to="/admin" className="text-sm">Admin</Link>}
              <span className="text-sm text-gray-600">{user?.username}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs ${isAdmin ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'}`}>
                {isAdmin ? 'admin' : 'user'}
              </span>
              <button onClick={logout} className="text-sm text-red-600">Logout</button>
            </>
          )}
          {!isAuthenticated && (
            <>
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/register" className="text-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}


