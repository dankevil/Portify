import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion'
import { Mail, Phone, Globe, Github, Linkedin, ExternalLink, Briefcase, Award, Code, GraduationCap, Sparkles, Zap, ArrowUp, Menu, X } from 'lucide-react'
import { useRef, useState, useEffect } from 'react'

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
}

interface GlassmorphismTemplateProps {
  data: PortfolioData
}

export function GlassmorphismTemplate({ data }: GlassmorphismTemplateProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const smoothScrollProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  const backgroundY = useTransform(smoothScrollProgress, [0, 1], ['0%', '30%'])
  const backgroundScale = useTransform(smoothScrollProgress, [0, 0.5, 1], [1, 1.1, 1.2])
  const headerOpacity = useTransform(smoothScrollProgress, [0, 0.3], [1, 0])
  const navBackground = useTransform(smoothScrollProgress, [0, 0.1], ['rgba(0,0,0,0)', 'rgba(0,0,0,0.8)'])

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  // Enhanced glassmorphism styles with multiple layers
  const glassStyles = {
    subtle: {
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      boxShadow: '0 4px 16px 0 rgba(31, 38, 135, 0.2)'
    },
    medium: {
      background: 'rgba(255, 255, 255, 0.08)',
      backdropFilter: 'blur(15px)',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.3)'
    },
    strong: {
      background: 'rgba(255, 255, 255, 0.12)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      boxShadow: '0 12px 40px 0 rgba(31, 38, 135, 0.4)'
    },
    interactive: {
      background: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(25px)',
      border: '1px solid rgba(255, 255, 255, 0.25)',
      boxShadow: '0 16px 48px 0 rgba(31, 38, 135, 0.5)'
    }
  }

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' }
  ]

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
      {/* Advanced animated background with multiple layers */}
      <motion.div
        className="absolute inset-0"
        style={{ y: backgroundY, scale: backgroundScale }}
      >
        {/* Primary gradient orbs */}
        <motion.div
          className="absolute top-10 left-10 w-[400px] h-[400px] bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-full filter blur-2xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-20 right-20 w-[350px] h-[350px] bg-gradient-to-r from-purple-400/20 to-pink-500/20 rounded-full filter blur-2xl"
          animate={{
            x: [0, -25, 0],
            y: [0, 25, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        <motion.div
          className="absolute bottom-20 left-1/3 w-[450px] h-[450px] bg-gradient-to-r from-cyan-400/15 to-blue-500/15 rounded-full filter blur-2xl"
          animate={{
            x: [0, 20, 0],
            y: [0, -30, 0],
            scale: [1, 0.9, 1]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
        />

        {/* Secondary floating particles */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/5 rounded-full filter blur-xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-purple-300/10 rounded-full filter blur-lg"
          animate={{
            x: [0, -80, 0],
            y: [0, -40, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        {/* Mesh gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-purple-900/10 to-transparent"></div>
      </motion.div>

      {/* Navigation */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
        style={{ backgroundColor: navBackground }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              {data.name.split(' ')[0]}
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm text-gray-300 hover:text-white transition-colors relative group"
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  {item.label}
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-white"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait">
                {isMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-black/95 backdrop-blur-md border-t border-white/10 overflow-hidden"
            >
              <div className="px-6 py-4 space-y-4">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block w-full text-left text-gray-300 hover:text-white transition-colors py-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-40 p-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg"
            style={glassStyles.interactive}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 lg:px-8 pt-20 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-7xl w-full"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Hero Content */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 1 }}
                className="space-y-6"
              >
                {/* Animated greeting */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-3"
                >
                  <motion.div
                    animate={{ rotate: [0, 20, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                  >
                    <Sparkles className="w-6 h-6 text-yellow-400" />
                  </motion.div>
                  <span className="text-lg text-blue-300 font-medium">Hello, I'm</span>
                </motion.div>

                {/* Name with advanced typography */}
                <motion.h1
                  initial={{ opacity: 0, x: -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6, duration: 1 }}
                  className="text-5xl lg:text-7xl xl:text-8xl font-black leading-tight"
                >
                  <span className="bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
                    {data.name.split(' ')[0]}
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {data.name.split(' ').slice(1).join(' ')}
                  </span>
                </motion.h1>

                {/* Animated underline */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="h-1 w-24 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full"
                />
              </motion.div>

              {/* Title with glassmorphism card */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="p-6 rounded-2xl"
                style={glassStyles.medium}
              >
                <motion.p
                  className="text-xl lg:text-2xl font-light text-blue-100 leading-relaxed"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {data.title}
                </motion.p>
              </motion.div>

              {/* Enhanced social links */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="flex flex-wrap gap-4"
              >
                {data.contact.email && (
                  <motion.a
                    whileHover={{ scale: 1.15, rotate: 5, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    href={`mailto:${data.contact.email}`}
                    className="p-4 rounded-2xl transition-all duration-500 group"
                    style={glassStyles.interactive}
                  >
                    <Mail className="w-6 h-6 text-blue-300 group-hover:text-blue-200 transition-colors" />
                  </motion.a>
                )}
                {data.contact.phone && (
                  <motion.a
                    whileHover={{ scale: 1.15, rotate: -5, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    href={`tel:${data.contact.phone}`}
                    className="p-4 rounded-2xl transition-all duration-500 group"
                    style={glassStyles.interactive}
                  >
                    <Phone className="w-6 h-6 text-green-300 group-hover:text-green-200 transition-colors" />
                  </motion.a>
                )}
                {data.contact.website && (
                  <motion.a
                    whileHover={{ scale: 1.15, rotate: 3, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    href={data.contact.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl transition-all duration-500 group"
                    style={glassStyles.interactive}
                  >
                    <Globe className="w-6 h-6 text-purple-300 group-hover:text-purple-200 transition-colors" />
                  </motion.a>
                )}
                {data.contact.github && (
                  <motion.a
                    whileHover={{ scale: 1.15, rotate: -3, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    href={data.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl transition-all duration-500 group"
                    style={glassStyles.interactive}
                  >
                    <Github className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
                  </motion.a>
                )}
                {data.contact.linkedin && (
                  <motion.a
                    whileHover={{ scale: 1.15, rotate: 5, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    href={data.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl transition-all duration-500 group"
                    style={glassStyles.interactive}
                  >
                    <Linkedin className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors" />
                  </motion.a>
                )}
              </motion.div>
            </div>

            {/* Hero Image with advanced effects */}
            {data.images.profile && (
              <motion.div
                initial={{ opacity: 0, scale: 0.3, rotate: -30 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, duration: 1.2, type: "spring", bounce: 0.4 }}
                className="flex justify-center lg:justify-end relative"
              >
                <motion.div
                  className="relative group"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Multiple glow layers */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/30 to-purple-500/30 rounded-3xl blur-3xl scale-110 opacity-75 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-pink-500/20 rounded-3xl blur-2xl scale-105"></div>

                  {/* Main image with glassmorphism */}
                  <motion.img
                    src={data.images.profile}
                    alt={data.name}
                    className="relative w-80 h-80 lg:w-96 lg:h-96 object-cover rounded-3xl"
                    style={glassStyles.strong}
                    whileHover={{ rotate: 2 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Floating accent elements */}
                  <motion.div
                    className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg"
                    style={glassStyles.interactive}
                    animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Zap className="w-6 h-6 text-white" />
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg"
                    style={glassStyles.interactive}
                    animate={{ scale: [1, 1.1, 1], rotate: [0, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  >
                    <Sparkles className="w-8 h-8 text-white" />
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Enhanced scroll indicator */}
        <motion.div
          style={{ opacity: headerOpacity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            className="text-center cursor-pointer"
            onClick={() => scrollToSection('about')}
          >
            <div className="text-sm text-blue-300 mb-3 font-medium">Discover more</div>
            <div className="w-8 h-12 border-2 border-blue-300/50 rounded-full mx-auto flex justify-center backdrop-blur-sm bg-white/5">
              <motion.div
                animate={{ y: [0, 16, 0] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="w-1 h-3 bg-gradient-to-b from-blue-300 to-purple-300 rounded-full mt-2"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Section header with icon */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-6 mb-16"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="p-6 rounded-3xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10"
              >
                <Code className="w-10 h-10 text-blue-300" />
              </motion.div>
              <div>
                <h2 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                  About Me
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mt-2"></div>
              </div>
            </motion.div>

            {/* About content with enhanced glassmorphism */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="p-8 lg:p-12 rounded-3xl relative overflow-hidden group"
              style={glassStyles.strong}
            >
              {/* Animated background for about section */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

              <motion.p
                className="text-lg lg:text-xl leading-relaxed text-blue-100 relative z-10"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                {data.about}
              </motion.p>

              {/* Floating accent */}
              <motion.div
                className="absolute top-6 right-6 w-8 h-8 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-6 mb-16"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: -10 }}
                className="p-6 rounded-3xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-white/10"
              >
                <Award className="w-10 h-10 text-purple-300" />
              </motion.div>
              <div>
                <h2 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                  Skills & Expertise
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mt-2"></div>
              </div>
            </motion.div>

            {/* Skills grid with advanced animations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {data.skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.3, y: 80, rotate: -15 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.6,
                    type: "spring",
                    bounce: 0.4
                  }}
                  whileHover={{
                    scale: 1.05,
                    y: -8,
                    rotate: 2,
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative"
                >
                  {/* Skill card with enhanced glassmorphism */}
                  <div
                    className="p-6 lg:p-8 rounded-2xl text-center font-semibold text-lg relative overflow-hidden cursor-pointer"
                    style={glassStyles.medium}
                  >
                    {/* Animated background gradient on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

                    {/* Skill text */}
                    <span className="relative z-10 text-white group-hover:text-blue-100 transition-colors duration-300">
                      {skill}
                    </span>

                    {/* Floating particles */}
                    <motion.div
                      className="absolute top-2 right-2 w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-0 group-hover:opacity-100"
                      animate={{ scale: [0, 1, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    />
                    <motion.div
                      className="absolute bottom-2 left-2 w-1.5 h-1.5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-0 group-hover:opacity-100"
                      animate={{ scale: [0, 1, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.2 + 0.5 }}
                    />
                  </div>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-2xl blur-xl scale-95 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-6 mb-16"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 15 }}
                className="p-6 rounded-3xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-white/10"
              >
                <Briefcase className="w-10 h-10 text-blue-300" />
              </motion.div>
              <div>
                <h2 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                  Experience
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mt-2"></div>
              </div>
            </motion.div>

            {/* Experience timeline with advanced design */}
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 via-purple-400 to-cyan-400 opacity-30"></div>

              <div className="space-y-12">
                {data.experience.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80, y: 50 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.15,
                      duration: 0.8,
                      type: "spring",
                      bounce: 0.3
                    }}
                    whileHover={{ scale: 1.02, x: index % 2 === 0 ? 10 : -10 }}
                    className={`relative flex items-start gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    {/* Timeline dot */}
                    <motion.div
                      className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg"
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <div className="w-6 h-6 bg-white rounded-full"></div>
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 blur-md"></div>
                    </motion.div>

                    {/* Experience card */}
                    <motion.div
                      className="flex-1 p-8 lg:p-10 rounded-3xl relative overflow-hidden group cursor-pointer"
                      style={glassStyles.strong}
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Animated background */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                      <div className="relative z-10">
                        {/* Role and duration */}
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                          <div className="mb-4 lg:mb-0">
                            <h3 className="text-2xl lg:text-3xl font-bold mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent group-hover:from-blue-200 group-hover:to-purple-200 transition-all duration-300">
                              {exp.role}
                            </h3>
                            <div className="text-lg lg:text-xl text-blue-200 font-medium">
                              {exp.company}
                            </div>
                          </div>
                          <div className="text-base lg:text-lg text-cyan-300 font-semibold px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-white/10">
                            {exp.duration}
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-base lg:text-lg leading-relaxed text-blue-100 group-hover:text-white transition-colors duration-300">
                          {exp.description}
                        </p>

                        {/* Floating accent */}
                        <motion.div
                          className="absolute top-4 right-4 w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full opacity-0 group-hover:opacity-100"
                          animate={{ scale: [0, 1, 0] }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                        />
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-6 mb-16"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: -15 }}
                className="p-6 rounded-3xl bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10"
              >
                <Code className="w-10 h-10 text-pink-300" />
              </motion.div>
              <div>
                <h2 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
                  Featured Projects
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mt-2"></div>
              </div>
            </motion.div>

            {/* Projects grid with advanced animations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {data.projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 80, rotateX: -15, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.2,
                    duration: 0.8,
                    type: "spring",
                    bounce: 0.4
                  }}
                  whileHover={{
                    scale: 1.03,
                    y: -15,
                    rotateX: 5,
                    transition: { duration: 0.4 }
                  }}
                  className="group relative"
                >
                  {/* Project card with enhanced glassmorphism */}
                  <div
                    className="p-8 lg:p-10 rounded-3xl relative overflow-hidden cursor-pointer h-full"
                    style={glassStyles.strong}
                  >
                    {/* Animated gradient background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                    {/* Project content */}
                    <div className="relative z-10 h-full flex flex-col">
                      {/* Header with title and link */}
                      <div className="flex items-start justify-between mb-6">
                        <motion.h3
                          className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent group-hover:from-pink-200 group-hover:to-purple-200 transition-all duration-300"
                          whileHover={{ scale: 1.02 }}
                        >
                          {project.name}
                        </motion.h3>
                        {project.link && (
                          <motion.a
                            whileHover={{ scale: 1.3, rotate: 15 }}
                            whileTap={{ scale: 0.9 }}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 shadow-lg hover:shadow-pink-500/20 transition-all duration-300"
                          >
                            <ExternalLink className="w-5 h-5 text-white" />
                          </motion.a>
                        )}
                      </div>

                      {/* Description */}
                      <motion.p
                        className="text-blue-100 mb-8 leading-relaxed flex-grow group-hover:text-white transition-colors duration-300"
                        whileHover={{ scale: 1.01 }}
                      >
                        {project.description}
                      </motion.p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-3 mt-auto">
                        {project.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={techIndex}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: (index * 0.2) + (techIndex * 0.1) }}
                            whileHover={{ scale: 1.1, y: -2 }}
                            className="px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10 text-white hover:from-pink-500/30 hover:to-purple-500/30 transition-all duration-300 cursor-pointer"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>

                      {/* Floating accent elements */}
                      <motion.div
                        className="absolute top-4 right-4 w-4 h-4 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full opacity-0 group-hover:opacity-100"
                        animate={{ scale: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.4 }}
                      />
                      <motion.div
                        className="absolute bottom-4 left-4 w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-0 group-hover:opacity-100"
                        animate={{ scale: [0, 1, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.4 + 0.3 }}
                      />
                    </div>
                  </div>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 to-purple-400/20 rounded-3xl blur-2xl scale-105 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      {data.education.length > 0 && (
        <section id="education" className="py-32 px-6 lg:px-8 relative">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Section header */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex items-center gap-6 mb-16"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 20 }}
                  className="p-6 rounded-3xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm border border-white/10"
                >
                  <GraduationCap className="w-10 h-10 text-cyan-300" />
                </motion.div>
                <div>
                  <h2 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                    Education
                  </h2>
                  <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mt-2"></div>
                </div>
              </motion.div>

              {/* Education cards with staggered animation */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {data.education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50, rotateY: -15, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.15,
                      duration: 0.8,
                      type: "spring",
                      bounce: 0.3
                    }}
                    whileHover={{
                      scale: 1.05,
                      y: -10,
                      rotateY: 5,
                      transition: { duration: 0.4 }
                    }}
                    className="group relative"
                  >
                    {/* Education card */}
                    <div
                      className="p-8 rounded-3xl relative overflow-hidden cursor-pointer h-full"
                      style={glassStyles.medium}
                    >
                      {/* Animated background */}
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                      <div className="relative z-10">
                        {/* Degree */}
                        <motion.h3
                          className="text-2xl font-bold mb-4 bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent group-hover:from-cyan-200 group-hover:to-blue-200 transition-all duration-300"
                          whileHover={{ scale: 1.02 }}
                        >
                          {edu.degree}
                        </motion.h3>

                        {/* Institution and year */}
                        <div className="space-y-2">
                          <div className="text-lg text-blue-200 font-medium group-hover:text-blue-100 transition-colors duration-300">
                            {edu.institution}
                          </div>
                          <div className="text-base text-cyan-300 font-semibold px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm border border-white/10 inline-block">
                            {edu.year}
                          </div>
                        </div>

                        {/* Floating accent */}
                        <motion.div
                          className="absolute top-4 right-4 w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full opacity-0 group-hover:opacity-100"
                          animate={{ scale: [0, 1, 0] }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                        />
                      </div>
                    </div>

                    {/* Hover glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-3xl blur-xl scale-95 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="inline-flex p-6 rounded-3xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-white/10 mb-6"
              >
                <Mail className="w-10 h-10 text-purple-300" />
              </motion.div>
              <div>
                <h2 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-4">
                  Get In Touch
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mx-auto"></div>
              </div>
            </motion.div>

            {/* Contact grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {data.contact.email && (
                <motion.a
                  href={`mailto:${data.contact.email}`}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  whileTap={{ scale: 0.95 }}
                  className="group"
                >
                  <div className="p-8 rounded-3xl text-center relative overflow-hidden cursor-pointer h-full" style={glassStyles.interactive}>
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="relative z-10">
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ rotate: 10 }}
                      >
                        <Mail className="w-8 h-8 text-blue-300" />
                      </motion.div>
                      <h3 className="text-xl font-bold mb-2 text-white group-hover:text-blue-100 transition-colors duration-300">Email</h3>
                      <p className="text-blue-200 group-hover:text-blue-100 transition-colors duration-300 break-all">{data.contact.email}</p>
                    </div>
                  </div>
                </motion.a>
              )}

              {data.contact.phone && (
                <motion.a
                  href={`tel:${data.contact.phone}`}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  whileTap={{ scale: 0.95 }}
                  className="group"
                >
                  <div className="p-8 rounded-3xl text-center relative overflow-hidden cursor-pointer h-full" style={glassStyles.interactive}>
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="relative z-10">
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ rotate: -10 }}
                      >
                        <Phone className="w-8 h-8 text-green-300" />
                      </motion.div>
                      <h3 className="text-xl font-bold mb-2 text-white group-hover:text-green-100 transition-colors duration-300">Phone</h3>
                      <p className="text-blue-200 group-hover:text-green-100 transition-colors duration-300">{data.contact.phone}</p>
                    </div>
                  </div>
                </motion.a>
              )}

              {data.contact.website && (
                <motion.a
                  href={data.contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  whileTap={{ scale: 0.95 }}
                  className="group"
                >
                  <div className="p-8 rounded-3xl text-center relative overflow-hidden cursor-pointer h-full" style={glassStyles.interactive}>
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="relative z-10">
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ rotate: 15 }}
                      >
                        <Globe className="w-8 h-8 text-purple-300" />
                      </motion.div>
                      <h3 className="text-xl font-bold mb-2 text-white group-hover:text-purple-100 transition-colors duration-300">Website</h3>
                      <p className="text-blue-200 group-hover:text-purple-100 transition-colors duration-300 break-all">{data.contact.website}</p>
                    </div>
                  </div>
                </motion.a>
              )}

              {data.contact.linkedin && (
                <motion.a
                  href={data.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  whileTap={{ scale: 0.95 }}
                  className="group"
                >
                  <div className="p-8 rounded-3xl text-center relative overflow-hidden cursor-pointer h-full" style={glassStyles.interactive}>
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="relative z-10">
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ rotate: -15 }}
                      >
                        <Linkedin className="w-8 h-8 text-blue-400" />
                      </motion.div>
                      <h3 className="text-xl font-bold mb-2 text-white group-hover:text-blue-100 transition-colors duration-300">LinkedIn</h3>
                      <p className="text-blue-200 group-hover:text-blue-100 transition-colors duration-300 break-all">{data.contact.linkedin}</p>
                    </div>
                  </div>
                </motion.a>
              )}
            </div>

            {/* GitHub separate row if present */}
            {data.contact.github && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex justify-center mt-8"
              >
                <motion.a
                  href={data.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="group"
                >
                  <div className="p-6 rounded-3xl relative overflow-hidden cursor-pointer" style={glassStyles.interactive}>
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="relative z-10 flex items-center gap-4">
                      <motion.div
                        className="w-12 h-12 bg-gradient-to-r from-gray-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ rotate: 10 }}
                      >
                        <Github className="w-6 h-6 text-gray-300" />
                      </motion.div>
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-gray-100 transition-colors duration-300">GitHub</h3>
                        <p className="text-blue-200 group-hover:text-gray-100 transition-colors duration-300 break-all">{data.contact.github}</p>
                      </div>
                    </div>
                  </div>
                </motion.a>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Animated footer content */}
            <motion.div
              className="p-8 rounded-3xl relative overflow-hidden"
              style={glassStyles.medium}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-blue-500/5 to-pink-500/5 opacity-0 hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <motion.p
                  className="text-blue-200 text-lg font-medium"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  © {new Date().getFullYear()} {data.name}. Crafted with passion and creativity.
                </motion.p>
                <motion.div
                  className="mt-4 flex justify-center gap-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"
                  />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}

