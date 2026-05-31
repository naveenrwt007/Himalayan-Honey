import { useState } from 'react'
import { motion } from 'framer-motion'
import { authService } from '../services/api'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../context/store'

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (isLogin) {
        const { data } = await authService.login({ email: form.email, password: form.password })
        login(data.user, data.token)
        localStorage.setItem('token', data.token)
        toast.success('Logged in successfully')
        navigate('/')
      } else {
        const { data } = await authService.register({
          name: form.name,
          email: form.email,
          password: form.password,
          confirmPassword: form.confirmPassword,
        })
        login(data.user, data.token)
        localStorage.setItem('token', data.token)
        toast.success('Account created successfully')
        navigate('/')
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-light-cream py-12">
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-lg p-8"
        >
          <h1 className="font-display text-3xl font-bold text-forest-green text-center mb-8">
            {isLogin ? 'Login' : 'Register'}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <input name="name" value={form.name} onChange={handleChange} type="text" placeholder="Full Name" className="w-full border border-gray-300 px-4 py-2 rounded focus:ring-2 focus:ring-honey-gold outline-none" />
            )}
            <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email" className="w-full border border-gray-300 px-4 py-2 rounded focus:ring-2 focus:ring-honey-gold outline-none" />
            <input name="password" value={form.password} onChange={handleChange} type="password" placeholder="Password" className="w-full border border-gray-300 px-4 py-2 rounded focus:ring-2 focus:ring-honey-gold outline-none" />
            {!isLogin && (
              <input name="confirmPassword" value={form.confirmPassword} onChange={handleChange} type="password" placeholder="Confirm Password" className="w-full border border-gray-300 px-4 py-2 rounded focus:ring-2 focus:ring-honey-gold outline-none" />
            )}
            <button type="submit" className="w-full btn-primary">
              {isLogin ? 'Login' : 'Register'}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-300"></div></div>
            <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">Or</span></div>
          </div>

          <button className="w-full border border-honey-gold text-honey-gold px-4 py-2 rounded hover:bg-honey-gold hover:text-forest-green transition">
            🔵 Login with Google
          </button>

          <p className="text-center mt-6 text-gray-600">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-honey-gold font-semibold hover:underline"
            >
              {isLogin ? 'Register' : 'Login'}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
