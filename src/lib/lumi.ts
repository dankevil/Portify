// Lumi SDK with backend integration
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

type AuthCallback = (user: any) => void

export const lumi = {
  auth: {
    user: null as any,
    isAuthenticated: false,
    callbacks: [] as AuthCallback[],

    onAuthChange: (callback: AuthCallback) => {
      lumi.auth.callbacks.push(callback)
      // Return unsubscribe function
      return () => {
        const index = lumi.auth.callbacks.indexOf(callback)
        if (index > -1) {
          lumi.auth.callbacks.splice(index, 1)
        }
      }
    },

    notifyAuthChange: (user: any) => {
      lumi.auth.callbacks.forEach(callback => {
        try {
          callback(user)
        } catch (error) {
          console.error('Auth callback error:', error)
        }
      })
    },

    signIn: async () => {
      const token = localStorage.getItem('auth_token')
      const savedUser = localStorage.getItem('user')

      if (token && savedUser) {
        try {
          // Verify token with backend
          const response = await fetch(`${API_URL}/auth/me`, {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          })

          if (response.ok) {
            const user = await response.json()
            lumi.auth.user = user
            lumi.auth.isAuthenticated = true
            localStorage.setItem('user', JSON.stringify(user))
            lumi.auth.notifyAuthChange(user)
            return user
          } else {
            // Token invalid, clear storage
            localStorage.removeItem('auth_token')
            localStorage.removeItem('user')
            lumi.auth.user = null
            lumi.auth.isAuthenticated = false
            lumi.auth.notifyAuthChange(null)
          }
        } catch (error) {
          console.error('Auth verification failed:', error)
          lumi.auth.user = null
          lumi.auth.isAuthenticated = false
          lumi.auth.notifyAuthChange(null)
        }
      } else if (savedUser) {
        // Fallback to localStorage user
        try {
          lumi.auth.user = JSON.parse(savedUser)
          lumi.auth.isAuthenticated = true
          lumi.auth.notifyAuthChange(lumi.auth.user)
        } catch (error) {
          console.error('Failed to parse saved user:', error)
          localStorage.removeItem('user')
        }
      }
    },

    signOut: async () => {
      try {
        // Optional: Call backend logout endpoint
        const token = localStorage.getItem('auth_token')
        if (token) {
          await fetch(`${API_URL}/auth/logout`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`
            }
          }).catch(() => {}) // Ignore errors
        }
      } catch (error) {
        console.error('Logout error:', error)
      }

      lumi.auth.user = null
      lumi.auth.isAuthenticated = false
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user')
      lumi.auth.notifyAuthChange(null)
    },

    // Login with email/password
    login: async (email: string, password: string) => {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Login failed')
      }

      const data = await response.json()

      // Store auth data
      localStorage.setItem('auth_token', data.user.accessToken)
      localStorage.setItem('user', JSON.stringify(data.user))

      // Update auth state
      lumi.auth.user = data.user
      lumi.auth.isAuthenticated = true
      lumi.auth.notifyAuthChange(data.user)

      return data.user
    },

    // Register new user
    register: async (userData: { userName: string; email: string; password: string }) => {
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Registration failed')
      }

      const data = await response.json()

      // Auto-login after registration
      localStorage.setItem('auth_token', data.user.accessToken)
      localStorage.setItem('user', JSON.stringify(data.user))

      lumi.auth.user = data.user
      lumi.auth.isAuthenticated = true
      lumi.auth.notifyAuthChange(data.user)

      return data.user
    },

    // Admin login
    adminLogin: async (adminId: string, password: string) => {
      const response = await fetch(`${API_URL}/auth/admin-login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ adminId, password })
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Admin login failed')
      }

      const data = await response.json()

      localStorage.setItem('auth_token', data.user.accessToken)
      localStorage.setItem('user', JSON.stringify(data.user))

      lumi.auth.user = data.user
      lumi.auth.isAuthenticated = true
      lumi.auth.notifyAuthChange(data.user)

      return data.user
    }
  },

  // API helpers
  api: {
    request: async (endpoint: string, options: RequestInit = {}) => {
      const token = localStorage.getItem('auth_token')
      const config: RequestInit = {
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
          ...options.headers
        },
        ...options
      }

      const response = await fetch(`${API_URL}${endpoint}`, config)

      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Request failed' }))
        throw new Error(error.error || `Request failed with status ${response.status}`)
      }

      return response.json()
    },

    // User operations
    user: {
      getProfile: () => lumi.api.request('/user/profile'),
      updateProfile: (data: any) => lumi.api.request('/user/profile', { method: 'PUT', body: JSON.stringify(data) }),
      changePassword: (data: { currentPassword: string; newPassword: string }) => lumi.api.request('/user/change-password', { method: 'PUT', body: JSON.stringify(data) }),
      deleteAccount: (data: { confirmText: string }) => lumi.api.request('/user/account', { method: 'DELETE', body: JSON.stringify(data) })
    },

    // Portfolio operations
    portfolios: {
      getAll: () => lumi.api.request('/portfolios'),
      getById: (id: string) => lumi.api.request(`/portfolios/${id}`),
      create: (data: any) => lumi.api.request('/portfolios', { method: 'POST', body: JSON.stringify(data) }),
      update: (id: string, data: any) => lumi.api.request(`/portfolios/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
      delete: (id: string) => lumi.api.request(`/portfolios/${id}`, { method: 'DELETE' }),
      updateDomain: (id: string, domain: string) => lumi.api.request(`/portfolios/${id}/domain`, { method: 'PUT', body: JSON.stringify({ domain }) })
    },

    // Domain operations
    domain: {
      checkAvailability: (domain: string) => lumi.api.request(`/domain/check/${domain}`)
    },

    // Analytics operations
    analytics: {
      getOverview: () => lumi.api.request('/analytics/overview')
    },

    // Admin operations
    admin: {
      getUsers: () => lumi.api.request('/admin/users'),
      getPortfolios: () => lumi.api.request('/admin/portfolios'),
      getAnalytics: () => lumi.api.request('/admin/analytics')
    }
  },

  tools: {
    file: {
      upload: async (files: File[]) => {
        const formData = new FormData()
        files.forEach(file => formData.append('files', file))

        const token = localStorage.getItem('auth_token')
        const response = await fetch(`${API_URL}/upload`, {
          method: 'POST',
          headers: {
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
          },
          body: formData
        })

        if (!response.ok) {
          throw new Error('File upload failed')
        }

        const result = await response.json()
        return result.files
      }
    }
  }
}

// Initialize auth state on load
if (typeof window !== 'undefined') {
  // Try to restore auth state
  lumi.auth.signIn().catch(() => {
    // Ignore initialization errors
  })
}

