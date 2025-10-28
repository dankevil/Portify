import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link, Navigate } from 'react-router-dom'
import {Plus, Edit3, BarChart3, Globe, Settings, Eye, ArrowUpRight, Loader2, Save, Key, Trash2, Upload, CheckCircle, XCircle} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { lumi } from '../lib/lumi'
import { TemplatePreview } from '../components/TemplatePreview'
import toast from 'react-hot-toast'

interface Portfolio {
  _id: string
  title: string
  template: string
  status: string
  domain?: string
  views: number
  createdAt: string
  updatedAt: string
  content?: any
}

interface UserProfile {
  userId: string
  email: string
  userName: string
  userRole: string
  status: string
  plan: string
  stripeCustomerId?: string
  subscriptionId?: string
  subscriptionStatus?: string
  subscriptionEndDate?: string
  profilePicture: string
  bio: string
  createdAt: string
  lastActive: string
}

export function Dashboard() {
  const { user, isAuthenticated } = useAuth()
  const [activeTab, setActiveTab] = useState('portfolio')
  const [portfolios, setPortfolios] = useState<Portfolio[]>([])
  const [loading, setLoading] = useState(true)
  const [isLoadingCheckout, setIsLoadingCheckout] = useState(false)

  // Settings state
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [profileLoading, setProfileLoading] = useState(false)
  const [profileEditing, setProfileEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    userName: '',
    bio: '',
    profilePicture: ''
  })

  // Password change state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [passwordLoading, setPasswordLoading] = useState(false)

  // Account deletion state
  const [deleteConfirm, setDeleteConfirm] = useState('')
  const [deleteLoading, setDeleteLoading] = useState(false)

  // Analytics state
  const [analytics, setAnalytics] = useState<any>(null)
  const [analyticsLoading, setAnalyticsLoading] = useState(false)

  // Domain state
  const [domainData, setDomainData] = useState({
    subdomain: '',
    customDomain: '',
    selectedPortfolio: ''
  })
  const [domainLoading, setDomainLoading] = useState(false)
  const [domainChecking, setDomainChecking] = useState(false)
  const [domainAvailable, setDomainAvailable] = useState<boolean | null>(null)

  const stats = analytics ? [
    { label: 'Total Views', value: analytics.totalViews?.toLocaleString() || '0', change: `${analytics.viewGrowth >= 0 ? '+' : ''}${analytics.viewGrowth}%` },
    { label: 'This Month', value: analytics.monthlyViews?.toLocaleString() || '0', change: `${analytics.viewGrowth >= 0 ? '+' : ''}${analytics.viewGrowth}%` },
    { label: 'Total Likes', value: analytics.totalLikes?.toLocaleString() || '0', change: `${analytics.conversionRate}%` },
    { label: 'Avg. Session', value: `${Math.floor(analytics.avgSessionTime / 60)}m ${analytics.avgSessionTime % 60}s`, change: '+0%' }
  ] : [
    { label: 'Total Views', value: '0', change: '+0%' },
    { label: 'This Month', value: '0', change: '+0%' },
    { label: 'Total Likes', value: '0', change: '+0%' },
    { label: 'Avg. Session', value: '0m 0s', change: '+0%' }
  ]

  const tabs = [
    { id: 'portfolio', label: 'MY PORTFOLIO', icon: Edit3 },
    { id: 'analytics', label: 'ANALYTICS', icon: BarChart3 },
    { id: 'domain', label: 'DOMAIN', icon: Globe },
    { id: 'settings', label: 'SETTINGS', icon: Settings }
  ]

  useEffect(() => {
    fetchPortfolios()
  }, [])

  useEffect(() => {
    if (activeTab === 'settings' && !userProfile) {
      fetchUserProfile()
    }
    if (activeTab === 'analytics' && !analytics) {
      fetchAnalytics()
    }
  }, [activeTab, userProfile, analytics])

  const fetchPortfolios = async () => {
    try {
      setLoading(true)
      const data = await lumi.api.portfolios.getAll()
      setPortfolios(data)
    } catch (error) {
      console.error('Fetch portfolios error:', error)
      toast.error('Failed to load portfolios')
    } finally {
      setLoading(false)
    }
  }

  const fetchUserProfile = async () => {
    try {
      const profile = await lumi.api.user.getProfile()
      setUserProfile(profile)
      setProfileData({
        userName: profile.userName,
        bio: profile.bio,
        profilePicture: profile.profilePicture
      })
    } catch (error) {
      console.error('Fetch profile error:', error)
      toast.error('Failed to load profile')
    }
  }

  const fetchAnalytics = async () => {
    try {
      setAnalyticsLoading(true)
      const data = await lumi.api.analytics.getOverview()
      setAnalytics(data)
    } catch (error) {
      console.error('Fetch analytics error:', error)
      toast.error('Failed to load analytics')
    } finally {
      setAnalyticsLoading(false)
    }
  }

  const handleProfileUpdate = async () => {
    try {
      setProfileLoading(true)
      const updatedProfile = await lumi.api.user.updateProfile(profileData)
      setUserProfile(updatedProfile.user)
      setProfileEditing(false)
      toast.success('Profile updated successfully')
    } catch (error: any) {
      console.error('Profile update error:', error)
      toast.error(error.error || 'Failed to update profile')
    } finally {
      setProfileLoading(false)
    }
  }

  const handlePasswordChange = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    try {
      setPasswordLoading(true)
      await lumi.api.user.changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      })
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      })
      toast.success('Password changed successfully')
    } catch (error: any) {
      console.error('Password change error:', error)
      toast.error(error.error || 'Failed to change password')
    } finally {
      setPasswordLoading(false)
    }
  }

  const handleAccountDeletion = async () => {
    if (deleteConfirm !== 'DELETE') {
      toast.error('Please type DELETE to confirm')
      return
    }

    try {
      setDeleteLoading(true)
      await lumi.api.user.deleteAccount({ confirmText: deleteConfirm })
      await lumi.auth.signOut()
      toast.success('Account deleted successfully')
    } catch (error: any) {
      console.error('Account deletion error:', error)
      toast.error(error.error || 'Failed to delete account')
    } finally {
      setDeleteLoading(false)
    }
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      const uploadedFiles = await lumi.tools.file.upload([file])
      if (uploadedFiles && uploadedFiles.length > 0) {
        setProfileData(prev => ({ ...prev, profilePicture: uploadedFiles[0].url }))
        toast.success('Profile picture uploaded')
      }
    } catch (error) {
      console.error('File upload error:', error)
      toast.error('Failed to upload image')
    }
  }

  const checkDomainAvailability = async (domain: string) => {
    if (!domain.trim()) {
      setDomainAvailable(null)
      return
    }

    try {
      setDomainChecking(true)
      const result = await lumi.api.domain.checkAvailability(domain)
      setDomainAvailable(result.available)
    } catch (error) {
      console.error('Domain check error:', error)
      setDomainAvailable(false)
    } finally {
      setDomainChecking(false)
    }
  }

  const handleDomainUpdate = async (portfolioId: string, domain: string) => {
    try {
      setDomainLoading(true)
      await lumi.api.portfolios.updateDomain(portfolioId, domain)
      await fetchPortfolios() // Refresh portfolio list
      setDomainData(prev => ({ ...prev, customDomain: '', selectedPortfolio: '' }))
      toast.success('Domain updated successfully')
    } catch (error: any) {
      console.error('Domain update error:', error)
      toast.error(error.error || 'Failed to update domain')
    } finally {
      setDomainLoading(false)
    }
  }

  const handleProSubscription = async () => {
    if (userProfile?.plan === 'pro') {
      toast.success('You are already a Pro user!')
      return
    }

    try {
      setIsLoadingCheckout(true)
      const response = await fetch('/api/subscription/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        }
      })

      if (!response.ok) {
        throw new Error('Failed to create checkout session')
      }

      const { url } = await response.json()
      window.location.href = url
    } catch (error) {
      console.error('Checkout error:', error)
      toast.error('Failed to start checkout. Please try again.')
    } finally {
      setIsLoadingCheckout(false)
    }
  }

  const handleCancelSubscription = async () => {
    if (!window.confirm('Are you sure you want to cancel your Pro subscription? You will still have access until the end of your current billing period.')) {
      return
    }

    try {
      const response = await fetch('/api/subscription/cancel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        }
      })

      if (!response.ok) {
        throw new Error('Failed to cancel subscription')
      }

      await response.json()
      toast.success('Subscription cancelled successfully')

      // Refresh user profile to show updated subscription status
      fetchUserProfile()
    } catch (error) {
      console.error('Cancel subscription error:', error)
      toast.error('Failed to cancel subscription. Please try again.')
    }
  }

  // Redirect to auth if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-black">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold tracking-tight">
              PORTIFY.AI
            </Link>
            <div className="flex items-center gap-6">
              <span className="text-sm">
                Welcome, <span className="font-bold">{user?.userName}</span>
              </span>
              <button
                onClick={() => lumi.auth.signOut()}
                className="text-sm hover:opacity-60 transition-opacity"
              >
                SIGN OUT
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar Navigation */}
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
          <div className="lg:col-span-3">
            {activeTab === 'portfolio' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex items-center justify-between mb-8">
                  <h1 className="text-3xl font-bold">MY PORTFOLIOS</h1>
                  <Link
                    to="/builder"
                    className="bg-black text-white px-6 py-3 text-sm font-medium hover:bg-gray-800 transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    CREATE NEW
                  </Link>
                </div>

                {loading ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin" />
                  </div>
                ) : portfolios.length === 0 ? (
                  <div className="border-2 border-dashed border-gray-300 p-12 text-center">
                    <Eye className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-xl font-bold mb-2">No Portfolios Yet</h3>
                    <p className="text-gray-600 mb-6">Create your first AI-powered portfolio</p>
                    <Link
                      to="/builder"
                      className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 text-sm font-medium hover:bg-gray-800 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      CREATE PORTFOLIO
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {portfolios.map((portfolio) => (
                      <div key={portfolio._id} className="border-2 border-gray-200">
                        <TemplatePreview
                          template={portfolio.template || 'modern'}
                          title={portfolio.title}
                          name={portfolio.content?.name || 'Portfolio Owner'}
                        />
                        <div className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h3 className="text-xl font-bold">{portfolio.title}</h3>
                              <p className="text-gray-600 capitalize">{portfolio.template} Template</p>
                            </div>
                            <div className="flex items-center gap-3">
                              {portfolio.status === 'published' && (
                                <Link
                                  to={`/p/${portfolio._id}`}
                                  className="text-sm font-medium hover:opacity-60 transition-opacity flex items-center gap-1"
                                >
                                  VIEW LIVE
                                  <ArrowUpRight className="w-4 h-4" />
                                </Link>
                              )}
                              <Link 
                                to={`/editor?id=${portfolio._id}`}
                                className="bg-black text-white px-4 py-2 text-sm font-medium hover:bg-gray-800 transition-colors"
                              >
                                EDIT
                              </Link>
                            </div>
                          </div>
                          <div className="grid grid-cols-4 gap-4 text-sm">
                            <div>
                              <div className="font-medium">Status</div>
                              <div className={portfolio.status === 'published' ? 'text-green-600' : 'text-yellow-600'}>
                                {portfolio.status.charAt(0).toUpperCase() + portfolio.status.slice(1)}
                              </div>
                            </div>
                            <div>
                              <div className="font-medium">Created</div>
                              <div className="text-gray-600">
                                {new Date(portfolio.createdAt).toLocaleDateString()}
                              </div>
                            </div>
                            <div>
                              <div className="font-medium">Updated</div>
                              <div className="text-gray-600">
                                {new Date(portfolio.updatedAt).toLocaleDateString()}
                              </div>
                            </div>
                            <div>
                              <div className="font-medium">Views</div>
                              <div className="text-gray-600">{portfolio.views || 0}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'analytics' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <h1 className="text-3xl font-bold mb-8">ANALYTICS</h1>

                {analyticsLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin" />
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                      {stats.map((stat) => (
                        <div key={stat.label} className="border border-gray-200 p-6">
                          <div className="text-2xl font-bold mb-2">{stat.value}</div>
                          <div className="text-sm text-gray-600 mb-1">{stat.label}</div>
                          <div className={`text-xs ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                            {stat.change}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="border border-gray-200 p-6">
                        <h3 className="text-xl font-bold mb-4">PORTFOLIO SUMMARY</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Total Portfolios</span>
                            <span className="font-bold">{analytics?.totalPortfolios || 0}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Published</span>
                            <span className="font-bold text-green-600">{analytics?.publishedPortfolios || 0}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Conversion Rate</span>
                            <span className="font-bold">{analytics?.conversionRate || 0}%</span>
                          </div>
                        </div>
                      </div>

                      <div className="border border-gray-200 p-6">
                        <h3 className="text-xl font-bold mb-4">PERFORMANCE</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">View Growth</span>
                            <span className={`font-bold ${analytics?.viewGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {analytics?.viewGrowth >= 0 ? '+' : ''}{analytics?.viewGrowth || 0}%
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Avg. Session</span>
                            <span className="font-bold">{Math.floor((analytics?.avgSessionTime || 0) / 60)}m {(analytics?.avgSessionTime || 0) % 60}s</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Engagement</span>
                            <span className="font-bold">{analytics?.totalLikes && analytics?.totalViews ? Math.round((analytics.totalLikes / analytics.totalViews) * 100) : 0}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            )}

            {activeTab === 'domain' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <h1 className="text-3xl font-bold mb-8">DOMAIN SETTINGS</h1>

                <div className="space-y-8">
                  {/* Free Subdomain Section */}
                  <div className="border border-gray-200 p-6">
                    <h3 className="text-xl font-bold mb-4">FREE SUBDOMAIN</h3>
                    <div className="space-y-4">
                      {portfolios.filter(p => p.status === 'published').map((portfolio) => (
                        <div key={portfolio._id} className="border border-gray-100 p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium">{portfolio.title}</h4>
                            <div className="flex items-center gap-2">
                              {portfolio.domain ? (
                                <span className="text-green-600 text-sm flex items-center gap-1">
                                  <CheckCircle className="w-4 h-4" />
                                  Custom Domain
                                </span>
                              ) : (
                                <span className="text-blue-600 text-sm flex items-center gap-1">
                                  <Globe className="w-4 h-4" />
                                  Subdomain
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <input
                              type="text"
                              value={portfolio.domain || `${user?.userName || 'username'}`}
                              className="border border-gray-300 px-4 py-2 text-sm flex-1"
                              readOnly
                            />
                            <span className="text-gray-600">.portify.ai</span>
                            <Link
                              to={`/p/${portfolio._id}`}
                              className="text-sm text-blue-600 hover:text-blue-800 underline"
                              target="_blank"
                            >
                              View Live
                            </Link>
                          </div>
                        </div>
                      ))}
                      {portfolios.filter(p => p.status === 'published').length === 0 && (
                        <p className="text-gray-600 text-sm">
                          Publish a portfolio to set up a subdomain
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Custom Domain Section */}
                  <div className="border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold">CUSTOM DOMAIN</h3>
                      {userProfile?.plan === 'free' && (
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 text-xs font-medium">
                          PRO FEATURE
                        </span>
                      )}
                    </div>

                    {userProfile?.plan === 'free' ? (
                      <div className="text-center py-8">
                        <Globe className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                        <h4 className="font-medium mb-2">Custom Domain</h4>
                        <p className="text-gray-600 mb-4">
                          Connect your own domain name with Pro plan ($10/year)
                        </p>
                        <button
                          onClick={handleProSubscription}
                          disabled={isLoadingCheckout}
                          className="bg-black text-white px-6 py-2 text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                          {isLoadingCheckout ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              Processing...
                            </>
                          ) : (
                            'UPGRADE TO PRO'
                          )}
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Select Portfolio</label>
                          <select
                            value={domainData.selectedPortfolio}
                            onChange={(e) => setDomainData(prev => ({ ...prev, selectedPortfolio: e.target.value }))}
                            className="border border-gray-300 px-4 py-2 text-sm w-full"
                          >
                            <option value="">Choose a portfolio...</option>
                            {portfolios.filter(p => p.status === 'published').map((portfolio) => (
                              <option key={portfolio._id} value={portfolio._id}>
                                {portfolio.title}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium mb-2">Custom Domain</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              placeholder="yourdomain.com"
                              value={domainData.customDomain}
                              onChange={(e) => {
                                setDomainData(prev => ({ ...prev, customDomain: e.target.value }))
                                checkDomainAvailability(e.target.value)
                              }}
                              className="border border-gray-300 px-4 py-2 text-sm flex-1"
                              disabled={!domainData.selectedPortfolio}
                            />
                            {domainChecking && (
                              <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
                            )}
                            {domainAvailable === true && (
                              <CheckCircle className="w-4 h-4 text-green-500" />
                            )}
                            {domainAvailable === false && (
                              <XCircle className="w-4 h-4 text-red-500" />
                            )}
                          </div>
                          {domainAvailable === false && (
                            <p className="text-red-600 text-sm mt-1">Domain is not available</p>
                          )}
                          {domainAvailable === true && (
                            <p className="text-green-600 text-sm mt-1">Domain is available!</p>
                          )}
                        </div>

                        <button
                          onClick={() => handleDomainUpdate(domainData.selectedPortfolio, domainData.customDomain)}
                          disabled={!domainData.selectedPortfolio || !domainData.customDomain || domainAvailable !== true || domainLoading}
                          className="bg-black text-white px-6 py-2 text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                          {domainLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                          SET CUSTOM DOMAIN
                        </button>

                        <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                          <p className="font-medium mb-1">Setup Instructions:</p>
                          <ol className="list-decimal list-inside space-y-1">
                            <li>Add a CNAME record pointing to portify.ai</li>
                            <li>Wait for DNS propagation (can take up to 24 hours)</li>
                            <li>Your custom domain will be active</li>
                          </ol>
                        </div>
                      </div>
                    )}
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
                <h1 className="text-3xl font-bold mb-8">SETTINGS</h1>

                {!userProfile ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin" />
                  </div>
                ) : (
                  <div className="space-y-8">
                    {/* Profile Information */}
                    <div className="border border-gray-200 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold">ACCOUNT INFORMATION</h3>
                        {!profileEditing ? (
                          <button
                            onClick={() => setProfileEditing(true)}
                            className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
                          >
                            <Edit3 className="w-4 h-4" />
                            EDIT
                          </button>
                        ) : (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setProfileEditing(false)
                                setProfileData({
                                  userName: userProfile.userName,
                                  bio: userProfile.bio,
                                  profilePicture: userProfile.profilePicture
                                })
                              }}
                              className="text-sm text-gray-600 hover:text-gray-800"
                            >
                              CANCEL
                            </button>
                            <button
                              onClick={handleProfileUpdate}
                              disabled={profileLoading}
                              className="bg-black text-white px-4 py-2 text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 flex items-center gap-2"
                            >
                              {profileLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                              <Save className="w-4 h-4" />
                              SAVE
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium mb-2">Email</label>
                          <input
                            type="email"
                            value={userProfile.email}
                            className="border border-gray-300 px-4 py-2 text-sm w-full bg-gray-50"
                            readOnly
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Username</label>
                          <input
                            type="text"
                            value={profileEditing ? profileData.userName : userProfile.userName}
                            onChange={(e) => setProfileData(prev => ({ ...prev, userName: e.target.value }))}
                            className="border border-gray-300 px-4 py-2 text-sm w-full"
                            readOnly={!profileEditing}
                          />
                        </div>
                      </div>

                      <div className="mt-6">
                        <label className="block text-sm font-medium mb-2">Bio</label>
                        <textarea
                          value={profileEditing ? profileData.bio : userProfile.bio}
                          onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                          placeholder="Tell visitors about yourself..."
                          className="border border-gray-300 px-4 py-2 text-sm w-full h-24 resize-none"
                          readOnly={!profileEditing}
                          maxLength={500}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          {(profileEditing ? profileData.bio : userProfile.bio || '').length}/500 characters
                        </p>
                      </div>

                      <div className="mt-6">
                        <label className="block text-sm font-medium mb-2">Profile Picture</label>
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                            {(profileEditing ? profileData.profilePicture : userProfile.profilePicture) ? (
                              <img
                                src={profileEditing ? profileData.profilePicture : userProfile.profilePicture}
                                alt="Profile"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span className="text-gray-500 text-xl font-bold">
                                {userProfile.userName.charAt(0).toUpperCase()}
                              </span>
                            )}
                          </div>
                          {profileEditing && (
                            <div>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileUpload}
                                className="hidden"
                                id="profile-pic-upload"
                              />
                              <label
                                htmlFor="profile-pic-upload"
                                className="bg-gray-100 text-gray-700 px-4 py-2 text-sm font-medium hover:bg-gray-200 transition-colors cursor-pointer flex items-center gap-2"
                              >
                                <Upload className="w-4 h-4" />
                                UPLOAD
                              </label>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Change Password */}
                    <div className="border border-gray-200 p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Key className="w-5 h-5" />
                        CHANGE PASSWORD
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Current Password</label>
                          <input
                            type="password"
                            value={passwordData.currentPassword}
                            onChange={(e) => setPasswordData(prev => ({ ...prev, currentPassword: e.target.value }))}
                            className="border border-gray-300 px-4 py-2 text-sm w-full"
                            placeholder="Enter current password"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">New Password</label>
                          <input
                            type="password"
                            value={passwordData.newPassword}
                            onChange={(e) => setPasswordData(prev => ({ ...prev, newPassword: e.target.value }))}
                            className="border border-gray-300 px-4 py-2 text-sm w-full"
                            placeholder="Enter new password"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Confirm Password</label>
                          <input
                            type="password"
                            value={passwordData.confirmPassword}
                            onChange={(e) => setPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                            className="border border-gray-300 px-4 py-2 text-sm w-full"
                            placeholder="Confirm new password"
                          />
                        </div>
                      </div>
                      <div className="mt-4">
                        <button
                          onClick={handlePasswordChange}
                          disabled={passwordLoading || !passwordData.currentPassword || !passwordData.newPassword}
                          className="bg-black text-white px-6 py-2 text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 flex items-center gap-2"
                        >
                          {passwordLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                          CHANGE PASSWORD
                        </button>
                      </div>
                    </div>

                    {/* Subscription */}
                    <div className="border border-gray-200 p-6">
                      <h3 className="text-xl font-bold mb-4">SUBSCRIPTION</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Current Plan: {userProfile.plan.toUpperCase()}</div>
                            <div className="text-sm text-gray-600">
                              {userProfile.plan === 'free' ? 'Expires: Never' : 'Active subscription'}
                            </div>
                            {userProfile.plan === 'pro' && userProfile.subscriptionStatus && (
                              <div className="text-sm text-gray-600 mt-1">
                                Status: <span className={`capitalize ${
                                  userProfile.subscriptionStatus === 'active' ? 'text-green-600' :
                                  userProfile.subscriptionStatus === 'canceled' ? 'text-yellow-600' :
                                  'text-red-600'
                                }`}>
                                  {userProfile.subscriptionStatus.replace('_', ' ')}
                                </span>
                                {userProfile.subscriptionEndDate && (
                                  <span className="ml-2">
                                    {userProfile.subscriptionStatus === 'canceled' ? '(Ends: ' : '(Renews: '}
                                    {new Date(userProfile.subscriptionEndDate).toLocaleDateString()}
                                    {userProfile.subscriptionStatus === 'canceled' && ')'}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                          {userProfile.plan === 'free' && (
                            <button
                              onClick={handleProSubscription}
                              disabled={isLoadingCheckout}
                              className="bg-black text-white px-6 py-2 text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                              {isLoadingCheckout ? (
                                <>
                                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                  Processing...
                                </>
                              ) : (
                                'UPGRADE TO PRO'
                              )}
                            </button>
                          )}
                        </div>

                        {userProfile.plan === 'pro' && (
                          <div className="border-t border-gray-100 pt-4">
                            <h4 className="font-medium mb-3">Pro Plan Features</h4>
                            <ul className="space-y-2 text-sm text-gray-600">
                              <li className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                Custom domain support
                              </li>
                              <li className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                Premium templates
                              </li>
                              <li className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                Advanced analytics
                              </li>
                              <li className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                Priority support
                              </li>
                            </ul>

                            {userProfile.subscriptionStatus === 'active' && (
                              <div className="mt-4 pt-4 border-t border-gray-100">
                                <button
                                  onClick={handleCancelSubscription}
                                  className="text-red-600 hover:text-red-800 text-sm font-medium"
                                >
                                  Cancel Subscription
                                </button>
                                <p className="text-xs text-gray-500 mt-1">
                                  Your subscription will remain active until the end of the current billing period.
                                </p>
                              </div>
                            )}

                            {userProfile.subscriptionStatus === 'canceled' && (
                              <div className="mt-4 pt-4 border-t border-gray-100">
                                <div className="text-yellow-600 text-sm">
                                  Subscription cancelled - Access until {userProfile.subscriptionEndDate ? new Date(userProfile.subscriptionEndDate).toLocaleDateString() : 'unknown date'}
                                </div>
                                <button
                                  onClick={handleProSubscription}
                                  disabled={isLoadingCheckout}
                                  className="mt-2 bg-black text-white px-4 py-2 text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                >
                                  {isLoadingCheckout ? (
                                    <>
                                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                      Processing...
                                    </>
                                  ) : (
                                    'Reactivate Pro'
                                  )}
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Danger Zone */}
                    <div className="border border-red-200 p-6">
                      <h3 className="text-xl font-bold text-red-600 mb-4 flex items-center gap-2">
                        <Trash2 className="w-5 h-5" />
                        DANGER ZONE
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Permanently delete your account and all associated portfolios. This action cannot be undone.
                      </p>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-2 text-red-600">
                            Type "DELETE" to confirm
                          </label>
                          <input
                            type="text"
                            value={deleteConfirm}
                            onChange={(e) => setDeleteConfirm(e.target.value)}
                            className="border border-red-300 px-4 py-2 text-sm w-full"
                            placeholder="DELETE"
                          />
                        </div>
                        <button
                          onClick={handleAccountDeletion}
                          disabled={deleteLoading || deleteConfirm !== 'DELETE'}
                          className="border border-red-300 text-red-600 px-6 py-2 text-sm font-medium hover:bg-red-50 transition-colors disabled:opacity-50 flex items-center gap-2"
                        >
                          {deleteLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                          DELETE ACCOUNT
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}