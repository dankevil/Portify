import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Mail, Menu, X, ChevronDown, Star, ArrowRight, MessageCircle, Globe, Briefcase, Award, Code2, Zap, Sparkles, Target, Rocket, Cpu, Layers, Hexagon, Play, ExternalLink, Github, Linkedin, Phone, Calendar, Users, TrendingUp } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

interface PortfolioData {
  name: string
  title: string
  about: string
  skills: string[]
  experience: Array<{
    role: string
    company: string
    duration: string
    description: string
  }>
  projects: Array<{
    name: string
    description: string
    technologies: string[]
    link?: string
  }>
  education: Array<{
    degree: string
    institution: string
    year: string
  }>
  contact: {
    email: string
    phone: string
    website: string
    linkedin: string
    github: string
  }
  images: {
    profile?: string
    banner?: string
  }
  template: string
  services?: Array<{
    title: string
    description: string
    icon: string
  }>
  testimonials?: Array<{
    name: string
    role: string
    company: string
    content: string
    rating: number
  }>
  pricing?: Array<{
    name: string
    price: string
    description: string
    features: string[]
  }>
}

interface AntuxTemplateProps {
  data: PortfolioData
}

const iconMap = {
  Globe,
  Briefcase,
  Award,
  Code2,
  Mail,
  Star
}

export function AntuxTemplate({ data }: AntuxTemplateProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [activeSkill, setActiveSkill] = useState<number | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const containerRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const heroY = useTransform(scrollYProgress, [0, 1], [0, -200])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.8])

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const faqs = [
    {
      question: 'May i see your work samples?',
      answer: 'New had happen unable uneasy. Drawings can followed improved out sociable not. Earnestly so do instantly pretended. See general few civilly amiable pleased account carried. Excellence projecting is devonshire dispatched remarkably on estimating. Side in so life past.'
    },
    {
      question: 'What are your rates?',
      answer: 'New had happen unable uneasy. Drawings can followed improved out sociable not. Earnestly so do instantly pretended. See general few civilly amiable pleased account carried. Excellence projecting is devonshire dispatched remarkably on estimating. Side in so life past.'
    },
    {
      question: 'How do you prefer to communicate?',
      answer: 'New had happen unable uneasy. Drawings can followed improved out sociable not. Earnestly so do instantly pretended. See general few civilly amiable pleased account carried. Excellence projecting is devonshire dispatched remarkably on estimating. Side in so life past.'
    }
  ]

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white overflow-hidden relative">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:50px_50px]" />
        </div>

        {/* Floating Geometric Shapes */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-32 h-32 border border-cyan-500/20 rounded-full"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            rotate: [0, -180, -360]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-3/4 right-1/4 w-24 h-24 border border-purple-500/20 rotate-45"
        />

        {/* Interactive Cursor Glow */}
        <motion.div
          className="absolute w-64 h-64 bg-gradient-radial from-cyan-500/3 to-transparent rounded-full blur-2xl"
          animate={{
            x: Math.max(0, Math.min(mousePosition.x - 128, window.innerWidth - 256)),
            y: Math.max(0, Math.min(mousePosition.y - 128, window.innerHeight - 256)),
          }}
          transition={{ type: "spring", damping: 25, stiffness: 150 }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
            >
              <span className="flex items-center gap-2">
                <Hexagon className="w-8 h-8 text-cyan-400" />
                {data.name.split(' ')[0]}
              </span>
            </motion.div>
            
            <div className="hidden lg:flex items-center gap-8">
              {[
                { href: "#home", label: "Home", icon: null },
                { href: "#services", label: "Services", icon: Target },
                { href: "#portfolio", label: "Portfolio", icon: Layers },
                { href: "#resume", label: "Resume", icon: Users },
                { href: "#pricing", label: "Pricing", icon: TrendingUp },
                { href: "#contact", label: "Contact", icon: Mail }
              ].map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-sm text-gray-400 hover:text-cyan-400 transition-all duration-300 flex items-center gap-2 group relative"
                >
                  {item.icon && <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />}
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 group-hover:w-full transition-all duration-300" />
                </motion.a>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(34, 211, 238, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="hidden lg:flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-xl font-semibold text-sm hover:shadow-lg transition-all duration-300 border border-white/10"
            >
              <Zap className="w-4 h-4" />
              Let's Talk
            </motion.button>

            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="lg:hidden p-3 text-white bg-white/5 rounded-xl backdrop-blur-sm border border-white/10"
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.div>
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
        {isMenuOpen && (
          <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-slate-950/95 backdrop-blur-xl border-t border-white/10 overflow-hidden"
            >
              <div className="p-6 space-y-4">
                {[
                  { href: "#home", label: "Home" },
                  { href: "#services", label: "Services" },
                  { href: "#portfolio", label: "Portfolio" },
                  { href: "#resume", label: "Resume" },
                  { href: "#pricing", label: "Pricing" },
                  { href: "#contact", label: "Contact" }
                ].map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-gray-400 hover:text-cyan-400 transition-colors py-2 border-b border-white/5 last:border-b-0"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </div>
          </motion.div>
        )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        id="home"
        className="min-h-screen flex items-center justify-center pt-20 px-6 lg:px-8 relative overflow-hidden"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        {/* Hero Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-blue-900/20 to-purple-900/20" />
          <motion.div
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: "radial-gradient(circle at 20% 50%, rgba(34, 211, 238, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(168, 85, 247, 0.1) 0%, transparent 50%), radial-gradient(circle at 40% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)",
            }}
          />
        </div>
        
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-3 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-sm font-medium backdrop-blur-sm"
              >
                <Sparkles className="w-4 h-4" />
                Hey! I'm {data.name.split(' ')[0]}
              </motion.div>
              
              <div className="space-y-4">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-6xl lg:text-8xl font-black leading-none"
                >
                  <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent">
                    I'm
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                    {data.name}
                  </span>
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-wrap gap-3"
                >
                  {[
                    { text: data.title, color: "from-cyan-400 to-blue-400" },
                    { text: "Full-Stack Developer", color: "from-blue-400 to-purple-400" },
                    { text: "UI/UX Designer", color: "from-purple-400 to-pink-400" }
                  ].map((role, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                      className={`px-4 py-2 bg-gradient-to-r ${role.color} bg-clip-text text-transparent border border-white/10 rounded-xl font-semibold text-lg backdrop-blur-sm bg-white/5`}
                    >
                      {role.text}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-xl text-gray-300 leading-relaxed max-w-xl"
              >
                {data.about}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="flex flex-wrap gap-4"
              >
              <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(34, 211, 238, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all duration-300 border border-white/20 flex items-center gap-3"
              >
                  <Rocket className="w-5 h-5" />
                Hire Me Now
              </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border border-white/20 rounded-2xl font-semibold text-lg hover:border-cyan-400/50 transition-all duration-300 backdrop-blur-sm flex items-center gap-3"
                >
                  <Play className="w-5 h-5" />
                  View Work
                </motion.button>
              </motion.div>
            </motion.div>

            {data.images.profile && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
                className="flex justify-center lg:justify-end relative"
              >
                <div className="relative">
                  {/* Profile Image Glow Effects */}
                  <motion.div
                    animate={{
                      boxShadow: [
                        "0 0 60px rgba(34, 211, 238, 0.3)",
                        "0 0 80px rgba(168, 85, 247, 0.3)",
                        "0 0 60px rgba(34, 211, 238, 0.3)"
                      ]
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 rounded-full blur-2xl"
                  />

                  {/* Geometric Border */}
                  <div className="absolute inset-0 rounded-full border-2 border-cyan-400/30 animate-pulse" />
                  <div className="absolute inset-2 rounded-full border border-purple-400/20 animate-pulse" style={{ animationDelay: '1s' }} />
                  <div className="absolute inset-4 rounded-full border border-blue-400/20 animate-pulse" style={{ animationDelay: '2s' }} />

                  <motion.img
                    src={data.images.profile}
                    alt={data.name}
                    className="relative w-80 h-80 lg:w-96 lg:h-96 object-cover rounded-full border-4 border-white/20 shadow-2xl"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />

                  {/* Floating Tech Icons */}
                  {[
                    { Icon: Code2, delay: 0, position: "top-4 -left-4" },
                    { Icon: Cpu, delay: 1, position: "top-8 -right-8" },
                    { Icon: Zap, delay: 2, position: "-bottom-4 -left-8" },
                    { Icon: Layers, delay: 3, position: "-bottom-8 -right-4" }
                  ].map(({ Icon, delay, position }, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.5 + delay * 0.2, type: "spring" }}
                      className={`absolute ${position} p-3 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 backdrop-blur-sm rounded-2xl border border-white/10`}
                    >
                      <Icon className="w-6 h-6 text-cyan-400" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Dynamic Stats */}
            <motion.div
            initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-24"
          >
            {[
              { value: "5+", label: "Years Experience", icon: Calendar, color: "from-cyan-400 to-blue-400" },
              { value: "50+", label: "Projects Done", icon: Layers, color: "from-blue-400 to-purple-400" },
              { value: "100%", label: "Client Satisfaction", icon: TrendingUp, color: "from-purple-400 to-pink-400" },
              { value: "24/7", label: "Support", icon: Zap, color: "from-pink-400 to-cyan-400" }
            ].map((stat, index) => (
            <motion.div
                key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-cyan-400/30 transition-all duration-300"
              >
                <stat.icon className={`w-8 h-8 mx-auto mb-4 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} />
                <div className={`text-4xl lg:text-5xl font-black mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
              </div>
                <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
              </motion.div>
            ))}
            </motion.div>
          </div>
      </motion.section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 lg:px-8 relative overflow-hidden">
        {/* Services Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-blue-950/50 to-indigo-950/50" />
        <div className="absolute inset-0 opacity-30">
          <motion.div
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{ duration: 30, repeat: Infinity, repeatType: "reverse" }}
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 30% 40%, rgba(34, 211, 238, 0.05) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(168, 85, 247, 0.05) 0%, transparent 50%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-sm font-medium mb-6 backdrop-blur-sm"
            >
              <Target className="w-4 h-4" />
              Services
            </motion.div>
            <h2 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent">
                What I
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Can Do
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              I offer comprehensive digital solutions to bring your ideas to life with cutting-edge technology and creative design.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {(data.services || [
              { title: 'Full-Stack Development', description: 'Building robust web applications with modern technologies and scalable architectures.', icon: 'Code2' },
              { title: 'UI/UX Design', description: 'Creating intuitive and beautiful user experiences that engage and convert visitors.', icon: 'Award' },
              { title: 'Cloud Solutions', description: 'Deploying and managing applications on cloud platforms for optimal performance.', icon: 'Globe' },
              { title: 'API Development', description: 'Designing and implementing RESTful APIs and microservices for seamless integration.', icon: 'Zap' }
            ]).map((service, index) => {
              const IconComponent = iconMap[service.icon as keyof typeof iconMap] || Code2
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30, rotateX: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
                  whileHover={{
                    y: -8,
                    rotateX: 5,
                    boxShadow: "0 25px 50px -12px rgba(34, 211, 238, 0.25)"
                  }}
                  className="group relative bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-cyan-400/30 transition-all duration-500 cursor-pointer overflow-hidden"
                >
                  {/* Card Background Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Animated Border */}
                  <div className="absolute inset-0 rounded-3xl border border-cyan-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    className="relative z-10"
                  >
                    <div className="p-4 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-2xl w-fit mb-6 group-hover:shadow-lg group-hover:shadow-cyan-500/20 transition-all duration-300">
                      <IconComponent className="w-8 h-8 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                    </div>
                  </motion.div>

                  <motion.h3
                    initial={{ opacity: 0.8 }}
                    whileHover={{ opacity: 1 }}
                    className="text-xl font-bold mb-4 group-hover:text-cyan-300 transition-colors relative z-10"
                  >
                    {service.title}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0.7 }}
                    whileHover={{ opacity: 1 }}
                    className="text-gray-400 text-sm leading-relaxed mb-6 relative z-10"
                  >
                    {service.description}
                  </motion.p>

                  <motion.button
                    whileHover={{ x: 5 }}
                    className="text-cyan-400 font-semibold text-sm flex items-center gap-2 group/btn relative z-10"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>

                  {/* Floating Particles */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <motion.div
                      animate={{
                        y: [0, -10, 0],
                        opacity: [0, 1, 0]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-2 h-2 bg-cyan-400 rounded-full"
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-32 px-6 lg:px-8 relative overflow-hidden">
        {/* Portfolio Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/50 via-slate-950 to-blue-950/50" />
        <div className="absolute inset-0 opacity-40">
          <motion.div
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{ duration: 40, repeat: Infinity, repeatType: "reverse" }}
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.08) 0%, transparent 50%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-6 backdrop-blur-sm"
            >
              <Layers className="w-4 h-4" />
              Portfolio
            </motion.div>
            <h2 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white via-blue-200 to-cyan-200 bg-clip-text text-transparent">
                Featured
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              A showcase of my recent work, featuring innovative solutions and creative designs that push the boundaries of digital experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
                whileHover={{
                  y: -12,
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.25)"
                }}
                className="group relative bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-blue-400/30 transition-all duration-500 cursor-pointer"
              >
                {/* Project Image/Placeholder */}
                <div className="aspect-video bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-cyan-600/20 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10" />
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="relative z-10"
                  >
                    <Layers className="w-16 h-16 text-blue-400/60" />
                  </motion.div>

                  {/* Hover Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end justify-center pb-6"
                  >
                    {project.link && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-3 bg-cyan-500/20 backdrop-blur-sm border border-cyan-400/30 rounded-xl text-cyan-300 font-medium flex items-center gap-2 hover:bg-cyan-500/30 transition-all duration-300"
                      >
                        <ExternalLink className="w-4 h-4" />
                        View Project
                      </motion.button>
                    )}
                  </motion.div>
                </div>

                <div className="p-8">
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: (index * 0.15) + (i * 0.1) }}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/20 text-cyan-300 rounded-xl text-xs font-semibold backdrop-blur-sm hover:border-cyan-400/40 transition-all duration-300"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  <motion.h3
                    initial={{ opacity: 0.8 }}
                    whileHover={{ opacity: 1, x: 5 }}
                    transition={{ duration: 0.3 }}
                    className="text-xl font-bold mb-3 group-hover:text-blue-300 transition-colors"
                  >
                    {project.name}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0.7 }}
                    whileHover={{ opacity: 1 }}
                    className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3"
                  >
                    {project.description}
                  </motion.p>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-blue-400 font-medium text-sm group/link"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </motion.div>
                </div>

                {/* Animated Corner */}
                <div className="absolute top-4 right-4 w-3 h-3 border-t-2 border-r-2 border-cyan-400/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 w-3 h-3 border-b-2 border-l-2 border-blue-400/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center mt-16"
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 30px rgba(59, 130, 246, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-xl border border-blue-400/30 text-blue-300 rounded-2xl font-semibold hover:border-blue-400/50 transition-all duration-300 flex items-center gap-3 mx-auto"
            >
              <Sparkles className="w-5 h-5" />
              Load More Projects
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-32 px-6 lg:px-8 relative overflow-hidden">
        {/* Skills Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/50 via-slate-950 to-purple-950/50" />
        <div className="absolute inset-0 opacity-30">
          <motion.div
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{ duration: 35, repeat: Infinity, repeatType: "reverse" }}
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 25% 75%, rgba(168, 85, 247, 0.06) 0%, transparent 50%), radial-gradient(circle at 75% 25%, rgba(34, 211, 238, 0.06) 0%, transparent 50%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-sm font-medium mb-6 backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4" />
              Expertise
            </motion.div>
            <h2 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                Technical
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Proficiency
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              A comprehensive overview of my technical skills and expertise, showcasing proficiency across various technologies and frameworks.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.skills.map((skill, index) => {
              const percentage = 75 + (index * 5) % 20 // More realistic percentages
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                  whileHover={{ scale: 1.05 }}
                  onMouseEnter={() => setActiveSkill(index)}
                  onMouseLeave={() => setActiveSkill(null)}
                  className="group relative bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-purple-400/30 transition-all duration-500 cursor-pointer overflow-hidden"
                >
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Skill Name */}
                  <div className="flex items-center justify-between mb-6 relative z-10">
                    <motion.span
                      className="text-xl font-bold group-hover:text-purple-300 transition-colors"
                      animate={{ scale: activeSkill === index ? 1.05 : 1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {skill}
                    </motion.span>
                    <motion.span
                      className="text-2xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                      animate={{ scale: activeSkill === index ? 1.1 : 1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {percentage}%
                    </motion.span>
                  </div>

                  {/* Progress Bar */}
                  <div className="relative mb-4">
                    <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${percentage}%` }}
                      viewport={{ once: true }}
                        transition={{
                          delay: index * 0.1 + 0.3,
                          duration: 1.5,
                          ease: "easeOut"
                        }}
                        className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full relative"
                      >
                        {/* Animated Shine */}
                        <motion.div
                          animate={{
                            x: ["-100%", "100%"],
                            opacity: [0, 1, 0]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatDelay: 3,
                            ease: "easeInOut"
                          }}
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        />
                      </motion.div>
                    </div>

                    {/* Glowing Effect */}
                    <motion.div
                      animate={{
                        boxShadow: activeSkill === index
                          ? "0 0 20px rgba(168, 85, 247, 0.5)"
                          : "0 0 0px rgba(168, 85, 247, 0)"
                      }}
                      className="absolute inset-0 h-3 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full blur-sm opacity-50"
                    />
                  </div>

                  {/* Skill Level Indicator */}
                  <div className="flex justify-between text-xs text-gray-500 relative z-10">
                    <span>Beginner</span>
                    <span>Intermediate</span>
                    <span>Expert</span>
                  </div>

                  {/* Floating Particles */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <motion.div
                      animate={{
                        y: [0, -15, 0],
                        opacity: [0, 1, 0]
                      }}
                      transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
                      className="w-2 h-2 bg-purple-400 rounded-full"
                    />
                    <motion.div
                      animate={{
                        y: [0, -20, 0],
                        opacity: [0, 1, 0]
                      }}
                      transition={{ duration: 4, repeat: Infinity, delay: index * 0.2 + 1 }}
                      className="w-1.5 h-1.5 bg-pink-400 rounded-full absolute top-2 right-2"
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Skills Summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-20 text-center"
          >
            <div className="inline-flex items-center gap-4 px-8 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-cyan-400 rounded-full animate-pulse" />
                <span className="text-green-400 font-semibold">Always Learning</span>
              </div>
              <div className="w-px h-6 bg-white/20" />
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse" />
                <span className="text-purple-400 font-semibold">Problem Solver</span>
              </div>
              <div className="w-px h-6 bg-white/20" />
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full animate-pulse" />
                <span className="text-blue-400 font-semibold">Tech Enthusiast</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience & Education Section */}
      <section id="resume" className="py-32 px-6 lg:px-8 relative overflow-hidden">
        {/* Resume Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950/50 via-slate-950 to-cyan-950/50" />
        <div className="absolute inset-0 opacity-20">
          <motion.div
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{ duration: 50, repeat: Infinity, repeatType: "reverse" }}
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 40% 60%, rgba(34, 211, 238, 0.05) 0%, transparent 50%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-sm font-medium mb-6 backdrop-blur-sm"
            >
              <Users className="w-4 h-4" />
              Journey
            </motion.div>
            <h2 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent">
                Professional
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Experience
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Experience */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-12"
              >
                <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl border border-cyan-400/30">
                  <Briefcase className="w-8 h-8 text-cyan-400" />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-white">Work Experience</h2>
                  <p className="text-cyan-400 font-medium">Professional Journey</p>
                </div>
              </motion.div>

              <div className="space-y-8">
                {data.experience.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
                    whileHover={{ x: 10 }}
                    className="group relative bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-cyan-400/30 transition-all duration-500"
                  >
                    {/* Timeline Line */}
                    <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-cyan-400 to-blue-400 opacity-50" />

                    {/* Timeline Dot */}
                    <div className="absolute left-6 top-8 w-4 h-4 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full border-4 border-slate-950 shadow-lg shadow-cyan-500/50" />

                    <div className="ml-12">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold mb-1 group-hover:text-cyan-300 transition-colors">{exp.role}</h3>
                          <p className="text-cyan-400 font-semibold mb-2">{exp.company}</p>
                        </div>
                        <div className="text-right">
                          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-300 text-sm font-medium">
                            <Calendar className="w-3 h-3" />
                            {exp.duration}
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">{exp.description}</p>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-12"
              >
                <div className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl border border-purple-400/30">
                  <Award className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-white">Education</h2>
                  <p className="text-purple-400 font-medium">Academic Foundation</p>
                </div>
              </motion.div>

              <div className="space-y-8">
                {data.education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
                    whileHover={{ x: -10 }}
                    className="group relative bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-purple-400/30 transition-all duration-500"
                  >
                    {/* Timeline Line */}
                    <div className="absolute right-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-purple-400 to-pink-400 opacity-50" />

                    {/* Timeline Dot */}
                    <div className="absolute right-6 top-8 w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full border-4 border-slate-950 shadow-lg shadow-purple-500/50" />

                    <div className="mr-12 text-right">
                      <div className="flex items-start justify-between mb-4">
                        <div className="text-left">
                          <h3 className="text-xl font-bold mb-1 group-hover:text-purple-300 transition-colors">{edu.degree}</h3>
                          <p className="text-purple-400 font-semibold mb-2">{edu.institution}</p>
                        </div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-300 text-sm font-medium">
                          <Calendar className="w-3 h-3" />
                          {edu.year}
                        </div>
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">Academic excellence and continuous learning commitment.</p>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-6 lg:px-8 relative overflow-hidden">
        {/* Testimonials Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/50 via-slate-950 to-purple-950/50" />
        <div className="absolute inset-0 opacity-30">
          <motion.div
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{ duration: 45, repeat: Infinity, repeatType: "reverse" }}
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 60% 30%, rgba(168, 85, 247, 0.06) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(34, 211, 238, 0.06) 0%, transparent 50%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-pink-500/10 border border-pink-500/20 rounded-full text-pink-400 text-sm font-medium mb-6 backdrop-blur-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Testimonials
            </motion.div>
            <h2 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white via-pink-200 to-purple-200 bg-clip-text text-transparent">
                What Clients
              </span>
              <br />
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Say About Me
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Don't just take my word for it. Here's what clients and colleagues have to say about working with me.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(data.testimonials || [
              {
                name: 'Brooklyn Simmons',
                role: 'UI/UX Designer',
                company: 'Design Studio',
                content: 'Thanks to your web agency team for their professional work. The website they created for my business exceeded my expectations, and my clients have given positive feedback about its design and user-friendliness.',
                rating: 5
              },
              {
                name: 'John Doe',
                role: 'CEO',
                company: 'Tech Corp',
                content: 'Outstanding work! The portfolio showcases incredible talent and attention to detail. Highly recommend for any creative project.',
                rating: 5
              },
              {
                name: 'Sarah Wilson',
                role: 'Product Manager',
                company: 'Innovation Labs',
                content: 'Professional, creative, and delivered exactly what was promised. The final result exceeded all expectations.',
                rating: 5
              }
            ]).map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
                whileHover={{
                  y: -10,
                  rotateX: 5,
                  boxShadow: "0 25px 50px -12px rgba(236, 72, 153, 0.25)"
                }}
                className="group relative bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-pink-400/30 transition-all duration-500"
              >
                {/* Quote Icon */}
                <div className="absolute -top-4 left-8">
                  <div className="p-3 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-2xl border border-pink-400/30">
                    <MessageCircle className="w-6 h-6 text-pink-400" />
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex text-yellow-400">
                    {Array.from({ length: testimonial.rating }, (_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15 + i * 0.1 }}
                      >
                        <Star className="w-5 h-5 fill-current" />
                      </motion.div>
                    ))}
                  </div>
                  <span className="text-2xl font-black bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                    {testimonial.rating}.0
                  </span>
                </div>

                {/* Content */}
                <motion.p
                  initial={{ opacity: 0.7 }}
                  whileHover={{ opacity: 1 }}
                  className="text-gray-400 text-sm leading-relaxed mb-8 italic group-hover:text-gray-300 transition-colors"
                >
                  "{testimonial.content}"
                </motion.p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-full flex items-center justify-center border border-pink-400/30">
                    <span className="text-pink-400 font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                <div>
                    <p className="font-bold text-white group-hover:text-pink-300 transition-colors">{testimonial.name}</p>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">{testimonial.role} • {testimonial.company}</p>
                  </div>
                </div>

                {/* Animated Border */}
                <div className="absolute inset-0 rounded-3xl border border-pink-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Floating Particles */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                      opacity: [0, 1, 0]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                    className="w-2 h-2 bg-pink-400 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-20 text-center"
          >
            <div className="inline-flex items-center gap-8 px-8 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl">
              <div className="text-center">
                <div className="text-2xl font-black text-cyan-400">50+</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">Projects</div>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div className="text-center">
                <div className="text-2xl font-black text-purple-400">100%</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">Satisfaction</div>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div className="text-center">
                <div className="text-2xl font-black text-pink-400">24/7</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">Support</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-6 lg:px-8 relative overflow-hidden">
        {/* Pricing Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950/50 via-slate-950 to-pink-950/50" />
        <div className="absolute inset-0 opacity-30">
          <motion.div
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{ duration: 55, repeat: Infinity, repeatType: "reverse" }}
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 70% 50%, rgba(236, 72, 153, 0.06) 0%, transparent 50%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-sm font-medium mb-6 backdrop-blur-sm"
            >
              <TrendingUp className="w-4 h-4" />
              Pricing
            </motion.div>
            <h2 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white via-green-200 to-cyan-200 bg-clip-text text-transparent">
                Choose Your
              </span>
              <br />
              <span className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Perfect Plan
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Transparent pricing with no hidden fees. Choose the plan that best fits your project needs and budget.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {(data.pricing || [
              {
                name: 'WordPress Development',
                price: '$48',
                description: 'Simple and flexible per - user pricing',
                features: ['1 Page with Elementor', 'Design Customization', 'Responsive Design', 'Content Upload', 'Design Customization', 'Responsive Design']
              },
              {
                name: 'Static Frontend Design',
                price: '$28',
                description: 'Clean and modern static websites',
                features: ['2 Page with Bootstrap5', 'Design implement', 'Responsive Design', 'Modern animations', 'SEO optimized', 'Fast loading']
              }
            ]).map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(34, 197, 94, 0.25)"
                }}
                className="group relative bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-green-400/30 transition-all duration-500"
              >
                {/* Popular Badge */}
                {index === 1 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="px-4 py-2 bg-gradient-to-r from-green-500 to-cyan-500 rounded-full text-white text-sm font-bold shadow-lg">
                      MOST POPULAR
                </div>
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-green-300 transition-colors">{plan.name}</h3>
                  <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="text-center mb-8">
                  <div className="text-6xl lg:text-7xl font-black mb-2">
                    <span className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                      {plan.price}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm">One-time payment</p>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 + i * 0.1 }}
                      className="flex items-center gap-3 text-sm text-gray-400 group-hover:text-gray-300 transition-colors"
                    >
                      <div className="w-5 h-5 rounded-full bg-gradient-to-r from-green-500/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0 border border-green-400/30">
                        <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      </div>
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 20px rgba(34, 197, 94, 0.4)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-4 bg-gradient-to-r from-green-500 via-cyan-500 to-blue-500 rounded-2xl font-bold text-white hover:shadow-2xl transition-all duration-300 border border-white/20"
                >
                  Get Started
                </motion.button>

                {/* Animated Border */}
                <div className="absolute inset-0 rounded-3xl border border-green-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </div>

          {/* Custom Quote Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-20 text-center"
          >
            <div className="bg-gradient-to-r from-green-500/10 via-cyan-500/10 to-blue-500/10 border border-green-400/20 rounded-3xl p-8 backdrop-blur-xl">
              <div className="max-w-2xl mx-auto">
                <MessageCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <p className="text-gray-400 mb-4">Need something custom or have a large project?</p>
                <p className="text-2xl font-bold mb-6 text-white">Let's discuss your requirements</p>
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 20px rgba(34, 197, 94, 0.3)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-green-500/20 to-cyan-500/20 backdrop-blur-xl border border-green-400/30 text-green-300 rounded-2xl font-semibold hover:border-green-400/50 transition-all duration-300 flex items-center gap-3 mx-auto"
                >
                  <MessageCircle className="w-5 h-5" />
                  Start a Conversation
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-6 lg:px-8 relative overflow-hidden">
        {/* FAQ Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-pink-950/50 via-slate-950 to-purple-950/50" />
        <div className="absolute inset-0 opacity-30">
          <motion.div
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{ duration: 60, repeat: Infinity, repeatType: "reverse" }}
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 40% 70%, rgba(236, 72, 153, 0.06) 0%, transparent 50%)",
            }}
          />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm font-medium mb-6 backdrop-blur-sm"
            >
              <MessageCircle className="w-4 h-4" />
              FAQ
            </motion.div>
            <h2 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white via-orange-200 to-pink-200 bg-clip-text text-transparent">
                Got Questions?
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                We Have Answers
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Find answers to commonly asked questions about our services, process, and pricing.
            </p>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-orange-400/30 transition-all duration-500"
              >
                <motion.button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                  className="w-full px-8 py-6 flex items-center justify-between text-left transition-colors"
                >
                  <span className="text-lg font-bold group-hover:text-orange-300 transition-colors">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="p-2 bg-orange-500/10 rounded-xl border border-orange-400/20"
                  >
                    <ChevronDown className="w-5 h-5 text-orange-400" />
                  </motion.div>
                </motion.button>

                <AnimatePresence>
                {expandedFaq === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-8 pb-6"
                  >
                      <div className="pt-2 border-t border-white/10">
                        <p className="text-gray-400 text-base leading-relaxed mt-4 group-hover:text-gray-300 transition-colors">{faq.answer}</p>
                      </div>
                  </motion.div>
                )}
                </AnimatePresence>

                {/* Animated Corner */}
                <div className="absolute top-4 right-4 w-3 h-3 border-t-2 border-r-2 border-orange-400/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 lg:px-8 relative overflow-hidden">
        {/* Contact Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950/50 via-slate-950 to-cyan-950/50" />
        <div className="absolute inset-0 opacity-30">
          <motion.div
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{ duration: 65, repeat: Infinity, repeatType: "reverse" }}
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 80% 30%, rgba(34, 211, 238, 0.06) 0%, transparent 50%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-sm font-medium mb-6 backdrop-blur-sm"
            >
              <Mail className="w-4 h-4" />
              Contact
            </motion.div>
            <h2 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent">
                Let's Work
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Together
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Ready to bring your ideas to life? Let's discuss your project and create something amazing together.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
              className="bg-white/5 backdrop-blur-xl p-12 rounded-3xl border border-white/10 text-center hover:border-cyan-400/30 transition-all duration-500"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                className="w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-cyan-400/30"
              >
                <Sparkles className="w-10 h-10 text-cyan-400" />
              </motion.div>

              <h3 className="text-3xl font-black mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Hello! I'm Available for Projects
              </h3>
              <p className="text-gray-400 mb-8 text-lg">
                For quick responses:
                <span className="text-cyan-400 font-semibold"> Drop me a message anytime</span>
              </p>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {data.contact.email && (
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center justify-center gap-4 p-4 bg-cyan-500/5 border border-cyan-400/20 rounded-2xl backdrop-blur-sm"
                  >
                    <div className="p-3 bg-cyan-500/10 rounded-xl border border-cyan-400/20">
                      <Mail className="w-6 h-6 text-cyan-400" />
                </div>
                    <div className="text-left">
                      <p className="text-xs text-gray-500 uppercase tracking-wider">Email</p>
                      <p className="text-white font-semibold">{data.contact.email}</p>
                    </div>
                  </motion.div>
                )}

                {data.contact.phone && (
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center justify-center gap-4 p-4 bg-purple-500/5 border border-purple-400/20 rounded-2xl backdrop-blur-sm"
                  >
                    <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-400/20">
                      <Phone className="w-6 h-6 text-purple-400" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs text-gray-500 uppercase tracking-wider">Phone</p>
                      <p className="text-white font-semibold">{data.contact.phone}</p>
                    </div>
            </motion.div>
                )}

                {data.contact.website && (
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center justify-center gap-4 p-4 bg-blue-500/5 border border-blue-400/20 rounded-2xl backdrop-blur-sm"
                  >
                    <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-400/20">
                      <Globe className="w-6 h-6 text-blue-400" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs text-gray-500 uppercase tracking-wider">Website</p>
                      <p className="text-white font-semibold">{data.contact.website}</p>
                    </div>
                  </motion.div>
                )}

                {data.contact.github && (
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center justify-center gap-4 p-4 bg-gray-500/5 border border-gray-400/20 rounded-2xl backdrop-blur-sm"
                  >
                    <div className="p-3 bg-gray-500/10 rounded-xl border border-gray-400/20">
                      <Github className="w-6 h-6 text-gray-400" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs text-gray-500 uppercase tracking-wider">GitHub</p>
                      <p className="text-white font-semibold">{data.contact.github}</p>
                    </div>
                  </motion.div>
                )}
              </div>

              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(34, 211, 238, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-2xl font-bold text-xl hover:shadow-2xl transition-all duration-300 border border-white/20 flex items-center gap-3 mx-auto"
              >
                <Rocket className="w-6 h-6" />
                Start a Project
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 lg:px-8 border-t border-white/10 bg-slate-950/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-xl border border-cyan-400/30">
                  <Hexagon className="w-6 h-6 text-cyan-400" />
            </div>
                <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  {data.name}
                </span>
              </div>
              <p className="text-gray-400 mb-4 max-w-md">
                Creating digital experiences that matter. Let's build something amazing together.
              </p>
              <div className="flex gap-4">
                {data.contact.linkedin && (
                  <motion.a
                    href={data.contact.linkedin}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="p-3 bg-white/5 rounded-xl border border-white/10 hover:border-cyan-400/30 transition-all duration-300"
                  >
                    <Linkedin className="w-5 h-5 text-cyan-400" />
                  </motion.a>
                )}
                {data.contact.github && (
                  <motion.a
                    href={data.contact.github}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="p-3 bg-white/5 rounded-xl border border-white/10 hover:border-purple-400/30 transition-all duration-300"
                  >
                    <Github className="w-5 h-5 text-purple-400" />
                  </motion.a>
                )}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
              <div className="space-y-3">
                {[
                  { href: "#home", label: "Home" },
                  { href: "#services", label: "Services" },
                  { href: "#portfolio", label: "Portfolio" },
                  { href: "#contact", label: "Contact" }
                ].map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="block text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-bold mb-4 text-white">Services</h4>
              <div className="space-y-3">
                {[
                  "Web Development",
                  "UI/UX Design",
                  "Mobile Apps",
                  "Consulting"
                ].map((service, index) => (
                  <motion.div
                    key={service}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-gray-400"
                  >
                    {service}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} {data.name}. All rights reserved.
              </p>
              <p className="text-gray-500 text-sm">
                Made with <span className="text-red-400">♥</span> using modern web technologies
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
