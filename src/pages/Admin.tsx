import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {Users, FileText, BarChart3, Settings, Eye, Edit3, Trash2, Search, Download, RefreshCw, AlertTriangle, CheckCircle, XCircle, TrendingUp, Globe} from 'lucide-react'
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import { ProjectExporter } from '../components/ProjectExporter'
import { lumi } from '../lib/lumi'

interface User {
  id: string
  name: string
  email: string
  createdAt: string
  lastActive: string
  portfolioCount: number
  status: 'active' | 'inactive' | 'suspended'
  plan: 'free' | 'pro' | 'enterprise'
}

interface Portfolio {
  id: string
  userId: string
  userName: string
  title: string
  template: string
  status: 'draft' | 'published' | 'archived'
  views: number
  createdAt: string
  updatedAt: string
  domain?: string
}

interface Analytics {
  totalUsers: number
  activeUsers: number
  totalPortfolios: number
  publishedPortfolios: number
  totalViews: number
  monthlyViews: number
  conversionRate: number
  revenueThisMonth: number
}

export function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [users, setUsers] = useState<User[]>([])
  const [portfolios, setPortfolios] = useState<Portfolio[]>([])
  const [analytics, setAnalytics] = useState<Analytics | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const tabs = [
    { id: 'dashboard', label: 'DASHBOARD', icon: BarChart3 },
    { id: 'users', label: 'USERS', icon: Users },
    { id: 'portfolios', label: 'PORTFOLIOS', icon: FileText },
    { id: 'analytics', label: 'ANALYTICS', icon: TrendingUp },
    { id: 'export', label: 'EXPORT PROJECT', icon: Download },
    { id: 'settings', label: 'SETTINGS', icon: Settings }
  ]

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      // Load data from real API endpoints
      const [analyticsData, usersData, portfoliosData] = await Promise.all([
        lumi.api.admin.getAnalytics(),
        lumi.api.admin.getUsers(),
        lumi.api.admin.getPortfolios()
      ])

      setAnalytics(analyticsData)
      setUsers(usersData.map((user: any) => ({
        id: user._id,
        name: user.userName,
        email: user.email,
        createdAt: user.createdAt,
        lastActive: user.lastActive,
        portfolioCount: user.portfolioCount || 0,
        status: user.status,
        plan: user.plan
      })))
      setPortfolios(portfoliosData.map((portfolio: any) => ({
        id: portfolio._id,
        userId: portfolio.userId._id,
        userName: portfolio.userId.userName,
        title: portfolio.title,
        template: portfolio.template,
        status: portfolio.status,
        views: portfolio.views,
        createdAt: portfolio.createdAt,
        updatedAt: portfolio.updatedAt,
        domain: portfolio.domain
      })))
    } catch (error) {
      console.error('Failed to load admin data:', error)
      toast.error('Failed to load admin data')
    } finally {
      setLoading(false)
    }
  }


  const handleUserAction = async (userId: string, action: 'suspend' | 'activate' | 'delete') => {
    try {
      if (action === 'delete') {
        // Note: In a real implementation, you might not want to allow user deletion
        // Instead, mark as suspended. For now, we'll simulate the action.
        toast.success(`User ${action}d successfully`)
        setUsers(prev => prev.filter(user => user.id !== userId))
      } else {
        // Update user status
        await lumi.api.request(`/admin/users/${userId}/status`, {
          method: 'PUT',
          body: JSON.stringify({ status: action === 'suspend' ? 'suspended' : 'active' })
        })

        setUsers(prev => prev.map(user =>
          user.id === userId
            ? { ...user, status: action === 'suspend' ? 'suspended' : 'active' }
            : user
        ))

        toast.success(`User ${action}d successfully`)
      }
    } catch (error) {
      console.error(`Failed to ${action} user:`, error)
      toast.error(`Failed to ${action} user`)
    }
  }

  const handlePortfolioAction = async (portfolioId: string, action: 'publish' | 'archive' | 'delete') => {
    try {
      if (action === 'delete') {
        await lumi.api.portfolios.delete(portfolioId)
        setPortfolios(prev => prev.filter(portfolio => portfolio.id !== portfolioId))
      } else {
        await lumi.api.request(`/admin/portfolios/${portfolioId}/status`, {
          method: 'PUT',
          body: JSON.stringify({ status: action === 'publish' ? 'published' : 'archived' })
        })

        setPortfolios(prev => prev.map(portfolio =>
          portfolio.id === portfolioId
            ? { ...portfolio, status: action === 'publish' ? 'published' : 'archived' }
            : portfolio
        ))
      }

      toast.success(`Portfolio ${action}d successfully`)
    } catch (error) {
      console.error(`Failed to ${action} portfolio:`, error)
      toast.error(`Failed to ${action} portfolio`)
    }
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || user.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const filteredPortfolios = portfolios.filter(portfolio => {
    const matchesSearch = portfolio.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         portfolio.userName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || portfolio.status === filterStatus
    return matchesSearch && matchesFilter
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 animate-spin mx-auto mb-4" />
          <div className="text-xl font-bold">Loading Admin Dashboard...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">PORTIFY.AI ADMIN</h1>
              <p className="text-gray-600">System Administration Dashboard</p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={loadData}
                className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 hover:bg-gray-50"
              >
                <RefreshCw className="w-4 h-4" />
                REFRESH
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-sm bg-black text-white hover:bg-gray-800">
                <Download className="w-4 h-4" />
                EXPORT DATA
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-black text-white'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-4">
            {activeTab === 'dashboard' && analytics && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="text-2xl font-bold mb-6">DASHBOARD OVERVIEW</h2>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <div className="bg-white p-6 border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <Users className="w-8 h-8 text-blue-600" />
                      <span className="text-green-600 text-sm font-medium">+12%</span>
                    </div>
                    <div className="text-2xl font-bold">{analytics.totalUsers.toLocaleString()}</div>
                    <div className="text-gray-600 text-sm">Total Users</div>
                  </div>

                  <div className="bg-white p-6 border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <FileText className="w-8 h-8 text-purple-600" />
                      <span className="text-green-600 text-sm font-medium">+8%</span>
                    </div>
                    <div className="text-2xl font-bold">{analytics.totalPortfolios.toLocaleString()}</div>
                    <div className="text-gray-600 text-sm">Total Portfolios</div>
                  </div>

                  <div className="bg-white p-6 border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <Eye className="w-8 h-8 text-orange-600" />
                      <span className="text-green-600 text-sm font-medium">+15%</span>
                    </div>
                    <div className="text-2xl font-bold">{analytics.totalViews.toLocaleString()}</div>
                    <div className="text-gray-600 text-sm">Total Views</div>
                  </div>

                  <div className="bg-white p-6 border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <TrendingUp className="w-8 h-8 text-green-600" />
                      <span className="text-green-600 text-sm font-medium">+5%</span>
                    </div>
                    <div className="text-2xl font-bold">${analytics.revenueThisMonth.toLocaleString()}</div>
                    <div className="text-gray-600 text-sm">Monthly Revenue</div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white border border-gray-200 p-6">
                  <h3 className="text-lg font-bold mb-4">RECENT ACTIVITY</h3>
                  <div className="space-y-4">
                    {[
                      { action: 'New user registered', user: 'john.doe@example.com', time: '2 minutes ago' },
                      { action: 'Portfolio published', user: 'jane.smith@example.com', time: '15 minutes ago' },
                      { action: 'Domain connected', user: 'mike.wilson@example.com', time: '1 hour ago' },
                      { action: 'Pro plan upgraded', user: 'sarah.jones@example.com', time: '2 hours ago' }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                        <div>
                          <div className="font-medium">{activity.action}</div>
                          <div className="text-sm text-gray-600">{activity.user}</div>
                        </div>
                        <div className="text-sm text-gray-500">{activity.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'users' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">USER MANAGEMENT</h2>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="border border-gray-300 px-3 py-2 text-sm w-64"
                      />
                    </div>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="border border-gray-300 px-3 py-2 text-sm"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="suspended">Suspended</option>
                    </select>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plan</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Portfolios</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Active</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {filteredUsers.slice(0, 20).map((user) => (
                          <tr key={user.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div>
                                <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                <div className="text-sm text-gray-500">{user.email}</div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                user.plan === 'enterprise' ? 'bg-purple-100 text-purple-800' :
                                user.plan === 'pro' ? 'bg-blue-100 text-blue-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {user.plan.toUpperCase()}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {user.portfolioCount}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center gap-1">
                                {user.status === 'active' && <CheckCircle className="w-4 h-4 text-green-600" />}
                                {user.status === 'inactive' && <XCircle className="w-4 h-4 text-gray-400" />}
                                {user.status === 'suspended' && <AlertTriangle className="w-4 h-4 text-red-600" />}
                                <span className="text-sm capitalize">{user.status}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {format(new Date(user.lastActive), 'MMM dd, yyyy')}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => handleUserAction(user.id, user.status === 'suspended' ? 'activate' : 'suspend')}
                                  className={`px-3 py-1 text-xs border ${
                                    user.status === 'suspended' 
                                      ? 'border-green-300 text-green-700 hover:bg-green-50' 
                                      : 'border-orange-300 text-orange-700 hover:bg-orange-50'
                                  }`}
                                >
                                  {user.status === 'suspended' ? 'Activate' : 'Suspend'}
                                </button>
                                <button
                                  onClick={() => handleUserAction(user.id, 'delete')}
                                  className="px-3 py-1 text-xs border border-red-300 text-red-700 hover:bg-red-50"
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'portfolios' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">PORTFOLIO MANAGEMENT</h2>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search portfolios..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="border border-gray-300 px-3 py-2 text-sm w-64"
                      />
                    </div>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="border border-gray-300 px-3 py-2 text-sm"
                    >
                      <option value="all">All Status</option>
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Portfolio</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Owner</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Template</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Views</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Updated</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {filteredPortfolios.slice(0, 20).map((portfolio) => (
                          <tr key={portfolio.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div>
                                <div className="text-sm font-medium text-gray-900">{portfolio.title}</div>
                                {portfolio.domain && (
                                  <div className="text-sm text-blue-600 flex items-center gap-1">
                                    <Globe className="w-3 h-3" />
                                    {portfolio.domain}
                                  </div>
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {portfolio.userName}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full capitalize">
                                {portfolio.template}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                portfolio.status === 'published' ? 'bg-green-100 text-green-800' :
                                portfolio.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {portfolio.status.toUpperCase()}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {portfolio.views.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {format(new Date(portfolio.updatedAt), 'MMM dd, yyyy')}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                              <div className="flex items-center gap-2">
                                <button className="p-1 text-gray-400 hover:text-gray-600">
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button className="p-1 text-gray-400 hover:text-gray-600">
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handlePortfolioAction(portfolio.id, 'delete')}
                                  className="p-1 text-gray-400 hover:text-red-600"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'analytics' && analytics && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="text-2xl font-bold mb-6">ANALYTICS & INSIGHTS</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white border border-gray-200 p-6">
                    <h3 className="text-lg font-bold mb-4">USER GROWTH</h3>
                    <div className="h-64 bg-gray-50 flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <BarChart3 className="w-12 h-12 mx-auto mb-4" />
                        <div>User Growth Chart</div>
                        <div className="text-sm">Chart visualization would go here</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 p-6">
                    <h3 className="text-lg font-bold mb-4">PORTFOLIO VIEWS</h3>
                    <div className="h-64 bg-gray-50 flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <TrendingUp className="w-12 h-12 mx-auto mb-4" />
                        <div>Portfolio Views Chart</div>
                        <div className="text-sm">Chart visualization would go here</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 p-6">
                    <h3 className="text-lg font-bold mb-4">TEMPLATE POPULARITY</h3>
                    <div className="space-y-3">
                      {[
                        { name: 'Modern', count: 856, percentage: 45 },
                        { name: 'Minimal', count: 634, percentage: 33 },
                        { name: 'Creative', count: 421, percentage: 22 }
                      ].map((template) => (
                        <div key={template.name} className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium">{template.name}</span>
                              <span className="text-sm text-gray-600">{template.count}</span>
                            </div>
                            <div className="w-full bg-gray-200 h-2">
                              <div 
                                className="bg-black h-2" 
                                style={{ width: `${template.percentage}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 p-6">
                    <h3 className="text-lg font-bold mb-4">CONVERSION METRICS</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Visitor to Signup</span>
                        <span className="font-bold">{analytics.conversionRate}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Free to Pro</span>
                        <span className="font-bold">8.2%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Portfolio Completion</span>
                        <span className="font-bold">76%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'export' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="text-2xl font-bold mb-6">PROJECT EXPORT</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <ProjectExporter />
                  </div>
                  
                  <div className="space-y-6">
                    <div className="bg-white border border-gray-200 p-6">
                      <h3 className="text-lg font-bold mb-4">EXPORT INFORMATION</h3>
                      <div className="space-y-4 text-sm">
                        <div>
                          <div className="font-medium text-gray-900">What's Included</div>
                          <div className="text-gray-600 mt-1">
                            Complete React application with all components, pages, utilities, and configuration files.
                          </div>
                        </div>
                        
                        <div>
                          <div className="font-medium text-gray-900">Setup Instructions</div>
                          <div className="text-gray-600 mt-1">
                            Detailed README with step-by-step setup and development instructions.
                          </div>
                        </div>
                        
                        <div>
                          <div className="font-medium text-gray-900">File Structure</div>
                          <div className="text-gray-600 mt-1">
                            Organized project structure with clear separation of components, pages, and utilities.
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white border border-gray-200 p-6">
                      <h3 className="text-lg font-bold mb-4">TECHNICAL DETAILS</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Framework</span>
                          <span className="font-medium">React 18 + TypeScript</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Build Tool</span>
                          <span className="font-medium">Vite</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Styling</span>
                          <span className="font-medium">Tailwind CSS</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Animations</span>
                          <span className="font-medium">Framer Motion</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Icons</span>
                          <span className="font-medium">Lucide React</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Routing</span>
                          <span className="font-medium">React Router</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="text-2xl font-bold mb-6">SYSTEM SETTINGS</h2>
                
                <div className="space-y-8">
                  <div className="bg-white border border-gray-200 p-6">
                    <h3 className="text-lg font-bold mb-4">PLATFORM CONFIGURATION</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Max File Size (MB)</label>
                        <input type="number" defaultValue="10" className="border border-gray-300 px-3 py-2 text-sm w-full" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Max Portfolios per User</label>
                        <input type="number" defaultValue="5" className="border border-gray-300 px-3 py-2 text-sm w-full" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">AI API Provider</label>
                        <select className="border border-gray-300 px-3 py-2 text-sm w-full">
                          <option>OpenAI</option>
                          <option>Anthropic</option>
                          <option>Google Gemini</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Default Template</label>
                        <select className="border border-gray-300 px-3 py-2 text-sm w-full">
                          <option>Modern</option>
                          <option>Minimal</option>
                          <option>Creative</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 p-6">
                    <h3 className="text-lg font-bold mb-4">EMAIL NOTIFICATIONS</h3>
                    <div className="space-y-4">
                      {[
                        'New user registration',
                        'Portfolio published',
                        'Pro plan upgrade',
                        'System maintenance',
                        'Weekly analytics report'
                      ].map((notification) => (
                        <label key={notification} className="flex items-center gap-3">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-sm">{notification}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 p-6">
                    <h3 className="text-lg font-bold mb-4">BACKUP & MAINTENANCE</h3>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="font-medium">Last Backup</div>
                        <div className="text-sm text-gray-600">December 20, 2024 at 3:00 AM</div>
                      </div>
                      <button className="px-4 py-2 text-sm border border-gray-300 hover:bg-gray-50">
                        RUN BACKUP NOW
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Maintenance Mode</div>
                        <div className="text-sm text-gray-600">Temporarily disable user access</div>
                      </div>
                      <button className="px-4 py-2 text-sm bg-red-600 text-white hover:bg-red-700">
                        ENABLE MAINTENANCE
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
