import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import Input from '../components/Input.jsx'
import Button from '../components/Button.jsx'
import api from '../lib/api.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const [emailOrUsername, setEmailOrUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const { setToken, setUser } = useAuth()

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const { data } = await api.post('/auth/login', { emailOrUsername, password })
      setToken(data.token)
      setUser(data.user)
      const dest = location.state?.from?.pathname || '/dashboard'
      navigate(dest, { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    }
  }

  return (
   
    <div className="mx-auto mt-10 max-w-md rounded-lg bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-semibold">Login</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <Input label="Email or Username" value={emailOrUsername} onChange={(e) => setEmailOrUsername(e.target.value)} required />
        <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <div className="text-sm text-red-600">{error}</div>}
        <Button type="submit" className="w-full">Sign In</Button>
      </form>
      <p className="mt-4 text-sm">No account? <Link to="/register" className="text-blue-600">Register</Link></p>
    </div>
    
  )
}


