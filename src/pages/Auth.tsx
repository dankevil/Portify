import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { lumi } from '../lib/lumi'
import toast from 'react-hot-toast'
import { LogIn, UserPlus, Eye, EyeOff, Lock, Mail, User } from 'lucide-react'

const GoogleIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039L38.802 6.842C34.553 2.948 29.522 1 24 1C11.318 1 1 11.318 1 24s10.318 23 23 23s23-10.318 23-23c0-1.653-.255-3.26-.721-4.793z"></path>
      <path fill="#FF3D00" d="M6.306 14.691c-1.996 3.657-3.245 7.84-3.245 12.309c0 1.258.113 2.491.323 3.693l8.653-6.866l-1.03-5.338z"></path>
      <path fill="#4CAF50" d="M24 48c5.522 0 10.553-1.948 14.802-5.198l-8.6-6.666c-2.022 1.346-4.522 2.164-7.202 2.164c-5.223 0-9.659-3.341-11.303-7.886l-8.919 6.846C7.905 43.141 15.393 48 24 48z"></path>
      <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l8.6 6.666C44.731 36.216 48 30.562 48 24c0-1.653-.255-3.26-.721-4.793z"></path>
    </svg>
);

export function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  })
  
  const [signupForm, setSignupForm] = useState({
    userName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  
  const [adminForm, setAdminForm] = useState({
    adminId: '',
    password: ''
  })

  const navigate = useNavigate()
  const { signIn } = useAuth()

  // Handle Google Login Token
  useState(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    if (token) {
      localStorage.setItem('auth_token', token);
      
      // Fetch user data with the token
      fetch('http://localhost:5000/api/auth/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(async data => {
        if (data.error) {
          toast.error(data.error);
        } else {
          localStorage.setItem('user', JSON.stringify(data));
          toast.success('Login successful!');
          await signIn();
          if (data.userRole === 'ADMIN') {
            navigate('/admin');
          } else {
            navigate('/dashboard');
          }
        }
      })
      .catch(() => toast.error('Failed to fetch user data.'));
    }
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const user = await lumi.auth.login(loginForm.email, loginForm.password)

      toast.success('Login successful!')

      // Redirect based on role
      if (user.userRole === 'ADMIN') {
        navigate('/admin')
      } else {
        navigate('/dashboard')
      }
    } catch (error: any) {
      toast.error(error.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:5000/api/auth/google';
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    if (signupForm.password !== signupForm.confirmPassword) {
      toast.error('Passwords do not match')
      setLoading(false)
      return
    }

    try {
      const user = await lumi.auth.register({
        userName: signupForm.userName,
        email: signupForm.email,
        password: signupForm.password
      })

      toast.success('Account created successfully!')
      navigate('/dashboard')
    } catch (error: any) {
      toast.error(error.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const user = await lumi.auth.adminLogin(adminForm.adminId, adminForm.password)

      toast.success('Admin login successful!')
      navigate('/admin')
    } catch (error: any) {
      toast.error(error.message || 'Admin login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">PORTIFY.AI</h1>
          <p className="text-gray-600">Create your professional portfolio</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex gap-4 mb-6 border-b border-gray-200">
            <button
              onClick={() => {
                setIsLogin(true)
                setIsAdmin(false)
              }}
              className={`flex-1 py-3 text-sm font-medium transition-colors ${
                isLogin && !isAdmin
                  ? 'text-black border-b-2 border-black'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              USER LOGIN
            </button>
            <button
              onClick={() => {
                setIsLogin(false)
                setIsAdmin(false)
              }}
              className={`flex-1 py-3 text-sm font-medium transition-colors ${
                !isLogin && !isAdmin
                  ? 'text-black border-b-2 border-black'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              SIGN UP
            </button>
            <button
              onClick={() => {
                setIsAdmin(true)
                setIsLogin(false)
              }}
              className={`flex-1 py-3 text-sm font-medium transition-colors ${
                isAdmin
                  ? 'text-black border-b-2 border-black'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              ADMIN
            </button>
          </div>

          {/* User Login Form */}
          {isLogin && !isAdmin && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 focus:outline-none focus:border-black"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    className="w-full pl-10 pr-12 py-2 border border-gray-300 focus:outline-none focus:border-black"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-3 hover:bg-gray-800 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    LOGIN
                  </>
                )}
              </button>

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-gray-400 text-sm">OR</span>
                <div className="flex-grow border-t border-gray-300"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full bg-white text-black border border-gray-300 py-3 hover:bg-gray-50 transition-colors font-medium flex items-center justify-center gap-2"
              >
                <GoogleIcon />
                SIGN IN WITH GOOGLE
              </button>
            </form>
          )}

          {/* Signup Form */}
          {!isLogin && !isAdmin && (
            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={signupForm.userName}
                    onChange={(e) => setSignupForm({ ...signupForm, userName: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 focus:outline-none focus:border-black"
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={signupForm.email}
                    onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 focus:outline-none focus:border-black"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={signupForm.password}
                    onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                    className="w-full pl-10 pr-12 py-2 border border-gray-300 focus:outline-none focus:border-black"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={signupForm.confirmPassword}
                    onChange={(e) => setSignupForm({ ...signupForm, confirmPassword: e.target.value })}
                    className="w-full pl-10 pr-12 py-2 border border-gray-300 focus:outline-none focus:border-black"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-3 hover:bg-gray-800 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <UserPlus className="w-5 h-5" />
                    CREATE ACCOUNT
                  </>
                )}
              </button>

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-gray-400 text-sm">OR</span>
                <div className="flex-grow border-t border-gray-300"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full bg-white text-black border border-gray-300 py-3 hover:bg-gray-50 transition-colors font-medium flex items-center justify-center gap-2"
              >
                <GoogleIcon />
                SIGN UP WITH GOOGLE
              </button>
            </form>
          )}

          {/* Admin Login Form */}
          {isAdmin && (
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div className="bg-yellow-50 border border-yellow-200 p-4 mb-4">
                <p className="text-sm text-yellow-800">
                  <strong>Admin Access:</strong> Use admin credentials to access the admin dashboard.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Admin ID</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={adminForm.adminId}
                    onChange={(e) => setAdminForm({ ...adminForm, adminId: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 focus:outline-none focus:border-black"
                    placeholder="admin"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={adminForm.password}
                    onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
                    className="w-full pl-10 pr-12 py-2 border border-gray-300 focus:outline-none focus:border-black"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-600 text-white py-3 hover:bg-red-700 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    ADMIN LOGIN
                  </>
                )}
              </button>
            </form>
          )}

          {/* Demo Credentials */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center mb-2">Demo Credentials:</p>
            <div className="text-xs text-gray-600 space-y-1 text-center">
              <div>Admin: admin / admin123</div>
              <div>User: john.doe@example.com / password123</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

