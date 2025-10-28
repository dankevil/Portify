import { motion, useScroll, useTransform } from 'framer-motion'
import { 
  ArrowRight, Upload, Sparkles, Globe, 
  Check, Star, Zap, BarChart3, Lock,
  ChevronDown, Code, Palette, Users, Award
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { Link } from 'react-router-dom'
import { useState, useRef } from 'react'

export function LandingPage() {
  const { isAuthenticated, user } = useAuth()
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [isLoadingCheckout, setIsLoadingCheckout] = useState(false)
  const { scrollY } = useScroll()
  const containerRef = useRef(null)

  // Parallax transforms for different elements
  const y1 = useTransform(scrollY, [0, 500], [0, 150])
  const y2 = useTransform(scrollY, [0, 500], [0, -100])
  const y3 = useTransform(scrollY, [500, 1500], [0, 200])
  const opacity1 = useTransform(scrollY, [0, 300], [1, 0.3])

  // Handle Pro subscription checkout
  const handleProSubscription = async () => {
    if (!isAuthenticated) {
      // Redirect to auth if not logged in
      window.location.href = '/auth'
      return
    }

    if (user?.plan === 'pro') {
      // Already pro user, redirect to dashboard
      window.location.href = '/dashboard'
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
      alert('Failed to start checkout. Please try again.')
    } finally {
      setIsLoadingCheckout(false)
    }
  }

  const templates = [
    {
      id: 'modern',
      name: 'Modern',
      desc: 'Clean & professional',
      preview: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400&h=300'
    },
    {
      id: 'minimal',
      name: 'Minimal',
      desc: 'Elegant simplicity',
      preview: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=300'
    },
    {
      id: 'creative',
      name: 'Creative',
      desc: 'Bold & expressive',
      preview: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=300'
    },
    {
      id: 'glassmorphism',
      name: 'Glassmorphism',
      desc: 'Modern transparency',
      preview: 'https://images.pexels.com/photos/3556087/pexels-photo-3556087.jpeg?auto=compress&cs=tinysrgb&w=400&h=300'
    }
  ]

  const features = [
    {
      icon: Upload,
      title: 'Resume Upload',
      description: 'Upload PDF, DOC, or TXT. AI instantly extracts and understands your qualifications.',
      badge: 'Fast'
    },
    {
      icon: Sparkles,
      title: 'AI Content Generation',
      description: 'Our advanced AI rewrites your resume into compelling, role-specific portfolio content.',
      badge: 'Smart'
    },
    {
      icon: Palette,
      title: 'Live Customization',
      description: 'Edit sections in real-time, add images, adjust colors, and see changes instantly.',
      badge: 'Flexible'
    },
    {
      icon: Globe,
      title: 'One-Click Publishing',
      description: 'Instantly publish to your custom subdomain or connect your own domain.',
      badge: 'Simple'
    }
  ]

  const useCases = [
    {
      title: 'Job Seekers',
      desc: 'Stand out from hundreds of applicants with a stunning, AI-enhanced portfolio.',
      icon: Award
    },
    {
      title: 'Freelancers',
      desc: 'Showcase your best work and land higher-paying projects with a professional site.',
      icon: Zap
    },
    {
      title: 'Career Changers',
      desc: 'Highlight transferable skills and create a compelling new professional narrative.',
      icon: BarChart3
    },
    {
      title: 'Students',
      desc: 'Build your first professional portfolio to impress internship and entry-level recruiters.',
      icon: Code
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Senior Product Designer',
      company: 'Tech Startup',
      text: 'Created my portfolio in 30 seconds and got 5 interview requests within a week. Game-changer!',
      image: '👩‍💼'
    },
    {
      name: 'Marcus Johnson',
      role: 'Full Stack Developer',
      company: 'Remote Agency',
      text: 'The AI content generation is insanely good. It made my tech skills sound way more impressive.',
      image: '👨‍💻'
    },
    {
      name: 'Emma Rodriguez',
      role: 'UX/UI Designer',
      company: 'Design Agency',
      text: 'No coding needed, beautiful templates, and instant publishing. This is what I\'ve been looking for.',
      image: '👩‍🎨'
    }
  ]

  const faqs = [
    {
      q: 'How does the AI understand my resume?',
      a: 'Our AI uses advanced natural language processing to analyze your resume, extracting key skills, experience, and achievements. It then reorganizes this information into compelling portfolio sections optimized for your industry.'
    },
    {
      q: 'Can I use my own domain?',
      a: 'Yes! With our Pro plan, you can connect your own custom domain. Free users get a subdomain (username.portify.ai) which is perfect for getting started.'
    },
    {
      q: 'Is my data secure?',
      a: 'Absolutely. We use industry-standard encryption (SSL/TLS), secure authentication with JWT tokens, and never share your data. Your portfolio is completely private until you choose to share it.'
    },
    {
      q: 'Can I edit after publishing?',
      a: 'Yes! Your portfolio is fully editable. Make changes anytime, and they\'re published instantly. You can also swap templates, reorganize sections, and customize colors without restarting.'
    },
    {
      q: 'Do you offer custom domain support?',
      a: 'Yes, our Pro plan includes custom domain connection. Simply point your domain DNS to our servers, and we handle the rest. Full SSL certificate support included.'
    },
    {
      q: 'What file formats can I upload?',
      a: 'We support PDF, DOC, DOCX, and TXT files. Our system also has OCR capabilities, so scanned documents work too. File size limit is 25MB.'
    }
  ]

  const stats = [
    { label: 'Portfolios Created', value: '10K+' },
    { label: 'Average Time to Publish', value: '30s' },
    { label: 'User Satisfaction', value: '98%' }
  ]

  return (
    <div className="min-h-screen bg-white overflow-hidden" ref={containerRef} style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)' }}>

      {/* Header/Navigation */}
      <header className="border-b border-gray-100 sticky top-0 z-50 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="text-2xl font-bold tracking-tight bg-gradient-to-r from-black to-gray-600 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              PORTIFY.AI
            </motion.div>
            <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
              <a href="#features" className="hover:text-gray-600 transition-colors">
                Features
              </a>
              <a href="#templates" className="hover:text-gray-600 transition-colors">
                Templates
              </a>
              <a href="#pricing" className="hover:text-gray-600 transition-colors">
                Pricing
              </a>
              <a href="#faq" className="hover:text-gray-600 transition-colors">
                FAQ
              </a>
              {isAuthenticated ? (
                <Link 
                  to="/dashboard"
                  className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Dashboard
                </Link>
              ) : (
                <Link 
                  to="/auth"
                  className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Start Free
                </Link>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section with Parallax Background */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Parallax Background Circles */}
        <motion.div
          className="absolute top-20 -left-40 w-80 h-80 bg-gradient-to-br from-blue-300 to-blue-200 rounded-full blur-3xl opacity-60"
          style={{ y: y1 }}
        />
        <motion.div
          className="absolute top-40 -right-32 w-72 h-72 bg-gradient-to-br from-purple-300 to-purple-200 rounded-full blur-3xl opacity-50"
          style={{ y: y2 }}
        />
        <motion.div
          className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-br from-pink-300 to-pink-200 rounded-full blur-3xl opacity-40"
          style={{ y: y3 }}
        />

        {/* Floating Geometric Shapes */}
        <motion.div
          className="absolute top-32 left-20 w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-300 rounded-full opacity-20 blur-sm"
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            rotate: [0, 360, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-60 right-32 w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-300 rounded-lg opacity-25 blur-sm"
          animate={{
            y: [0, 25, 0],
            x: [0, -15, 0],
            rotate: [0, -180, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 1, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-32 left-16 w-20 h-20 bg-gradient-to-br from-pink-400 to-pink-300 rounded-full opacity-15 blur-sm"
          animate={{
            scale: [1, 1.2, 1],
            y: [0, -20, 0],
            x: [0, 10, 0]
          }}
          transition={{ duration: 7, repeat: Infinity, delay: 2, ease: "easeInOut" }}
        />

        {/* Grid Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />
        </div>

        {/* Main Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
              <motion.div 
                className="inline-block mb-6 px-4 py-2 bg-blue-50 text-blue-700 text-sm font-semibold rounded-full"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                ✨ AI-Powered Portfolio Builder
              </motion.div>
              
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                From Resume to Portfolio in 
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  30 Seconds
                </span>
            </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-xl">
                Upload your resume and let AI transform it into a stunning, professional portfolio website. Beautiful templates. Zero coding. Instant publishing.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/builder"
                      className="bg-black text-white px-8 py-4 text-lg font-semibold rounded-lg hover:bg-gray-800 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                  >
                      Create Portfolio
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  {user?.plan !== 'pro' && (
                    <button
                      onClick={handleProSubscription}
                      disabled={isLoadingCheckout}
                      className="px-8 py-4 border-2 border-purple-600 text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isLoadingCheckout ? (
                        <>
                          <div className="w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        'Subscribe to Pro'
                      )}
                    </button>
                  )}
                </>
              ) : (
                <>
                  <Link
                    to="/auth"
                      className="bg-black text-white px-8 py-4 text-lg font-semibold rounded-lg hover:bg-gray-800 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                  >
                      Start Free
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    to="/auth"
                    className="px-8 py-4 border-2 border-purple-600 text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-colors"
                  >
                    Subscribe to Pro
                  </Link>
                </>
              )}
                <button className="px-8 py-4 border-2 border-gray-300 text-gray-900 font-semibold rounded-lg hover:border-gray-900 transition-colors">
                  Watch Demo
                </button>
              </div>

              <div className="flex items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Free forever plan</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>No credit card needed</span>
              </div>
            </div>
          </motion.div>

            {/* Hero Image with Parallax */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              {/* Floating Background Elements */}
              <motion.div
                className="absolute top-10 right-10 w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-400 rounded-lg opacity-30 blur-xl"
                animate={{
                  y: [0, -25, 0],
                  x: [0, 15, 0],
                  rotate: [0, 45, 0]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -bottom-10 left-10 w-36 h-36 bg-gradient-to-br from-purple-500 to-purple-400 rounded-full opacity-25 blur-2xl"
                animate={{
                  y: [0, 20, 0],
                  x: [0, -20, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 8, repeat: Infinity, delay: 1, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute top-1/2 right-0 w-28 h-28 bg-gradient-to-br from-pink-500 to-pink-400 rounded-full opacity-20 blur-2xl"
                animate={{
                  scale: [1, 1.3, 1],
                  rotate: [0, -45, 0],
                  y: [0, -10, 0]
                }}
                transition={{ duration: 7, repeat: Infinity, delay: 2, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute top-20 left-0 w-16 h-16 bg-gradient-to-br from-green-500 to-green-400 rounded-full opacity-35 blur-lg"
                animate={{
                  y: [0, -15, 0],
                  x: [0, 10, 0],
                  rotate: [0, 180, 0]
                }}
                transition={{ duration: 5, repeat: Infinity, delay: 0.5, ease: "easeInOut" }}
              />

              {/* Main Preview Card */}
              <motion.div
                className="relative z-10 bg-gradient-to-br from-white to-gray-50 rounded-2xl aspect-video flex items-center justify-center overflow-hidden shadow-2xl border border-gray-200"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center text-gray-600 p-8">
                  <motion.div
                    className="w-28 h-28 border-4 border-blue-200 rounded-full mx-auto mb-6 flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-14 h-14 text-blue-600" />
                  </motion.div>
                  <p className="text-xl font-semibold text-gray-800">Your Portfolio Preview</p>
                  <p className="text-sm mt-2 text-gray-500">Live preview of your site after AI generation</p>
                </div>

                {/* Animated elements inside preview */}
                <motion.div
                  className="absolute top-4 right-4 w-3 h-3 bg-blue-500 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div
                  className="absolute bottom-4 left-4 w-2 h-2 bg-purple-500 rounded-full"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.8, 0.3]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                />
              </motion.div>

              {/* Floating Feature Cards */}
              <motion.div
                className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-2xl border border-gray-200 z-20"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.05, y: -25 }}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-semibold text-gray-800">AI Enhanced</span>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-4 left-4 bg-white p-4 rounded-xl shadow-2xl border border-gray-200 z-20"
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 0.5, ease: "easeInOut" }}
                whileHover={{ scale: 1.05, y: 25 }}
              >
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-semibold text-gray-800">Instant Publish</span>
                </div>
              </motion.div>

              <motion.div
                className="absolute top-1/2 -left-4 bg-white p-3 rounded-xl shadow-2xl border border-gray-200 z-20"
                animate={{ x: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, delay: 1, ease: "easeInOut" }}
                whileHover={{ scale: 1.05, x: -15 }}
              >
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-600" />
                  <span className="text-xs font-semibold text-gray-800">30s</span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Stats with Parallax */}
          <motion.div 
            className="grid grid-cols-3 gap-8 mt-20 pt-20 border-t border-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ opacity: opacity1 }}
          >
            {stats.map((stat, i) => (
              <motion.div 
                key={i} 
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div 
                  className="text-3xl lg:text-4xl font-bold text-black mb-2"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                >
                  {stat.value}
                </motion.div>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works - Features Section */}
      <section id="features" className="bg-gray-50 py-24 relative overflow-hidden">
        {/* Parallax Background Elements */}
        <motion.div
          className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-blue-200 to-blue-100 rounded-full blur-3xl opacity-40"
          style={{ y: useTransform(scrollY, [800, 1600], [0, 100]) }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-purple-200 to-purple-100 rounded-full blur-3xl opacity-30"
          style={{ y: useTransform(scrollY, [800, 1600], [0, -100]) }}
        />

        {/* Floating Icons */}
        <motion.div
          className="absolute top-20 right-20 w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-400 rounded-full flex items-center justify-center opacity-70 blur-sm"
          style={{ y: useTransform(scrollY, [800, 1600], [0, -50]) }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles className="w-6 h-6 text-white" />
        </motion.div>

        <motion.div
          className="absolute bottom-32 left-16 w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-400 rounded-lg flex items-center justify-center opacity-60 blur-sm"
          style={{ y: useTransform(scrollY, [800, 1600], [0, 80]) }}
          animate={{
            rotate: [0, -180, 0],
            y: [0, -10, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 1, ease: "easeInOut" }}
        >
          <Upload className="w-8 h-8 text-white" />
        </motion.div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Create your professional portfolio in four simple steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-200"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {feature.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section with Parallax */}
      <section className="py-24 relative">
        <motion.div
          className="absolute -top-20 right-0 w-80 h-80 bg-gradient-to-bl from-green-200 to-transparent rounded-full blur-3xl opacity-15"
          style={{ y: useTransform(scrollY, [1600, 2400], [0, 150]) }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Perfect For Everyone</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Whether you're starting your career or advancing your skills, Portify.AI helps you stand out
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {useCases.map((useCase, i) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-8 rounded-xl border border-gray-200 hover:border-gray-400 hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <useCase.icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">{useCase.title}</h3>
                <p className="text-gray-600">{useCase.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Section with Parallax */}
      <section id="templates" className="bg-gray-50 py-24 relative overflow-hidden">
        <motion.div
          className="absolute top-20 left-0 w-80 h-80 bg-gradient-to-br from-yellow-300 to-yellow-200 rounded-full blur-3xl opacity-40"
          style={{ y: useTransform(scrollY, [2400, 3200], [0, 200]) }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-64 h-64 bg-gradient-to-tl from-green-300 to-green-200 rounded-full blur-3xl opacity-30"
          style={{ y: useTransform(scrollY, [2400, 3200], [0, -150]) }}
        />

        {/* Floating Template Icons */}
        <motion.div
          className="absolute top-32 right-32 w-14 h-14 bg-gradient-to-br from-pink-500 to-pink-400 rounded-full flex items-center justify-center opacity-60 blur-sm"
          style={{ y: useTransform(scrollY, [2400, 3200], [0, -80]) }}
          animate={{
            rotate: [0, -360],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        >
          <Palette className="w-7 h-7 text-white" />
        </motion.div>

        <motion.div
          className="absolute bottom-40 left-20 w-18 h-18 bg-gradient-to-br from-blue-500 to-blue-400 rounded-lg flex items-center justify-center opacity-50 blur-sm"
          style={{ y: useTransform(scrollY, [2400, 3200], [0, 120]) }}
          animate={{
            rotate: [0, 180, 0],
            x: [0, 15, 0]
          }}
          transition={{ duration: 9, repeat: Infinity, delay: 2, ease: "easeInOut" }}
        >
          <Globe className="w-9 h-9 text-white" />
        </motion.div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Beautiful Templates</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose from professionally designed templates built for conversions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {templates.map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-black transition-all duration-300 mb-4">
                  <div className="aspect-video bg-gray-200 overflow-hidden">
                  <img 
                    src={template.preview} 
                    alt={template.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-1">{template.name}</h3>
                <p className="text-sm text-gray-600">{template.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">Plus 3 more premium templates with Pro plan</p>
            {isAuthenticated ? (
              user?.plan === 'pro' ? (
                <Link
                  to="/builder"
                  className="inline-block bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Explore All Templates
                </Link>
              ) : (
                <button
                  onClick={handleProSubscription}
                  disabled={isLoadingCheckout}
                  className="inline-block bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isLoadingCheckout ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Unlock Premium Templates'
                  )}
                </button>
              )
            ) : (
              <Link
                to="/auth"
                className="inline-block bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Explore All Templates
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials Section with Parallax */}
      <section className="py-24 relative overflow-hidden">
        <motion.div
          className="absolute -bottom-32 right-0 w-96 h-96 bg-gradient-to-bl from-pink-300 to-pink-200 rounded-full blur-3xl opacity-30"
          style={{ y: useTransform(scrollY, [3200, 4000], [0, -100]) }}
        />
        <motion.div
          className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-br from-orange-300 to-orange-200 rounded-full blur-3xl opacity-25"
          style={{ y: useTransform(scrollY, [3200, 4000], [0, 150]) }}
        />

        {/* Floating Star Icons */}
        <motion.div
          className="absolute top-40 right-40 w-10 h-10 bg-gradient-to-br from-yellow-500 to-yellow-400 rounded-full flex items-center justify-center opacity-70 blur-sm"
          style={{ y: useTransform(scrollY, [3200, 4000], [0, -60]) }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Star className="w-5 h-5 text-white fill-white" />
        </motion.div>

        <motion.div
          className="absolute bottom-48 left-32 w-12 h-12 bg-gradient-to-br from-green-500 to-green-400 rounded-full flex items-center justify-center opacity-60 blur-sm"
          style={{ y: useTransform(scrollY, [3200, 4000], [0, 100]) }}
          animate={{
            rotate: [0, -180, 0],
            y: [0, -8, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 1.5, ease: "easeInOut" }}
        >
          <Award className="w-6 h-6 text-white" />
        </motion.div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Loved by Creators</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join thousands of professionals who've transformed their careers with Portify.AI
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-xl p-8 border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="text-3xl">{testimonial.image}</div>
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section with Parallax */}
      <section id="pricing" className="bg-gray-50 py-24 relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-b from-blue-300 to-blue-200 rounded-full blur-3xl opacity-40"
          style={{ y: useTransform(scrollY, [4000, 4800], [0, 150]) }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-tl from-purple-300 to-purple-200 rounded-full blur-3xl opacity-30"
          style={{ y: useTransform(scrollY, [4000, 4800], [0, -120]) }}
        />

        {/* Floating Price Icons */}
        <motion.div
          className="absolute top-28 right-28 w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-400 rounded-full flex items-center justify-center opacity-60 blur-sm"
          style={{ y: useTransform(scrollY, [4000, 4800], [0, -90]) }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          <BarChart3 className="w-8 h-8 text-white" />
        </motion.div>

        <motion.div
          className="absolute bottom-36 left-24 w-14 h-14 bg-gradient-to-br from-cyan-500 to-cyan-400 rounded-lg flex items-center justify-center opacity-70 blur-sm"
          style={{ y: useTransform(scrollY, [4000, 4800], [0, 110]) }}
          animate={{
            rotate: [0, -180, 0],
            x: [0, 12, 0]
          }}
          transition={{ duration: 7, repeat: Infinity, delay: 1, ease: "easeInOut" }}
        >
          <Lock className="w-7 h-7 text-white" />
        </motion.div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Start free. Upgrade anytime as your needs grow.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div 
              className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-gray-400 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <p className="text-gray-600 mb-6">Perfect for getting started</p>
              <div className="text-4xl font-bold mb-8">$0<span className="text-lg text-gray-500 font-normal">/month</span></div>
              
              <ul className="space-y-4 mb-8">
                {['AI portfolio generation', 'username.portify.ai subdomain', '3 templates', 'Basic analytics', 'Email support'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                </li>
                ))}
              </ul>

              <Link 
                to="/auth"
                className="w-full py-3 border-2 border-gray-300 text-gray-900 font-bold rounded-lg hover:border-gray-900 transition-colors text-center block"
              >
                Start Free
              </Link>
            </motion.div>

            <motion.div 
              className="bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl p-8 border-2 border-blue-600 shadow-2xl relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02, y: -10 }}
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold">
                MOST POPULAR
              </div>
              
              <h3 className="text-2xl font-bold mb-2">Pro</h3>
              <p className="text-blue-100 mb-6">For professionals & freelancers</p>
              <div className="text-4xl font-bold mb-8">$10<span className="text-lg text-blue-100 font-normal">/year</span></div>
              
              <ul className="space-y-4 mb-8">
                {['Everything in Free', 'Custom domain support', 'Premium templates', 'Advanced analytics', 'Priority support', 'Portfolio templates marketplace'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-5 h-5 flex-shrink-0" />
                    <span>{item}</span>
                </li>
                ))}
              </ul>

              <button
                onClick={handleProSubscription}
                disabled={isLoadingCheckout}
                className="w-full py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoadingCheckout ? (
                  <>
                    <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </>
                ) : user?.plan === 'pro' ? (
                  'Go to Dashboard'
                ) : (
                  'Upgrade to Pro'
                )}
              </button>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600">Free trial for 1 month • No credit card required • Cancel anytime</p>
          </div>
        </div>
      </section>

      {/* Security & Trust Section with Parallax */}
      <section className="py-24 bg-white relative">
        <motion.div
          className="absolute -top-20 left-0 w-64 h-64 bg-gradient-to-br from-green-200 to-transparent rounded-full blur-3xl opacity-10"
          style={{ y: useTransform(scrollY, [4800, 5600], [0, -100]) }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Your Trust Matters</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              { icon: Lock, title: 'Enterprise Security', desc: 'SSL encryption, secure authentication, and data privacy compliance.' },
              { icon: Users, title: '10K+ Users Trust Us', desc: 'Join professionals worldwide who\'ve successfully built their portfolios.' },
              { icon: Award, title: 'Industry Recognition', desc: 'Featured as a top portfolio builder for AI-powered content.' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
            </div>
      </section>

      {/* FAQ Section with Parallax */}
      <section id="faq" className="bg-gray-50 py-24 relative">
        <motion.div
          className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-purple-200 to-transparent rounded-full blur-3xl opacity-10"
          style={{ y: useTransform(scrollY, [5600, 6400], [0, 100]) }}
        />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about Portify.AI
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors font-semibold"
                >
                  {faq.q}
                  <ChevronDown 
                    className={`w-5 h-5 transition-transform ${expandedFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {expandedFaq === i && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 py-4 border-t border-gray-200 bg-gray-50 text-gray-600 leading-relaxed"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with Parallax */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-24 relative overflow-hidden">
        {/* Parallax Background */}
        <motion.div
          className="absolute inset-0"
          style={{ y: useTransform(scrollY, [6400, 7200], [0, 100]) }}
        >
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        </motion.div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Transform Your Portfolio?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who've already created stunning portfolios. Start free today—no credit card required.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/builder"
                    className="inline-block bg-white text-blue-600 px-10 py-4 text-lg font-bold rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    Create Your Portfolio Now
                  </Link>
                  {user?.plan !== 'pro' && (
                    <button
                      onClick={handleProSubscription}
                      disabled={isLoadingCheckout}
                      className="inline-block bg-purple-600 text-white px-10 py-4 text-lg font-bold rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isLoadingCheckout ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        'Upgrade to Pro'
                      )}
                    </button>
                  )}
                </>
              ) : (
                <>
                  <Link
                    to="/auth"
                    className="inline-block bg-white text-blue-600 px-10 py-4 text-lg font-bold rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    Start Free
                  </Link>
                  <Link
                    to="/auth"
                    className="inline-block bg-purple-600 text-white px-10 py-4 text-lg font-bold rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Subscribe to Pro
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="text-2xl font-bold text-white mb-4">PORTIFY.AI</div>
              <p className="text-sm text-gray-400">Transform your resume into a stunning portfolio with AI in seconds.</p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Product</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#templates" className="hover:text-white transition-colors">Templates</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-sm">
            <p>&copy; 2024 Portify.AI. All rights reserved.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}