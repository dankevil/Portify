import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { Mail, Phone, Globe, Github, Linkedin, ExternalLink, User, Briefcase, Code2, GraduationCap, Sparkles, ArrowUp, Heart, Star, Zap, Award, Calendar, TrendingUp, Rocket, Layers } from 'lucide-react'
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

interface NeumorphismTemplateProps {
  data: PortfolioData
}

export function NeumorphismTemplate({ data }: NeumorphismTemplateProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const [isScrolled, setIsScrolled] = useState(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const heroY = useTransform(scrollYProgress, [0, 1], [0, -150])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.9])

  const springConfig = { damping: 25, stiffness: 120 }
  const heroYSpring = useSpring(heroY, springConfig)
  const heroOpacitySpring = useSpring(heroOpacity, springConfig)

  // Enhanced neumorphism shadow styles with better depth
  const neuOuterShadow = '25px 25px 50px rgba(209, 209, 209, 0.8), -25px -25px 50px rgba(255, 255, 255, 0.9)'
  const neuInnerShadow = 'inset 25px 25px 50px rgba(209, 209, 209, 0.6), inset -25px -25px 50px rgba(255, 255, 255, 0.8)'
  const neuHoverShadow = '30px 30px 60px rgba(209, 209, 209, 0.9), -30px -30px 60px rgba(255, 255, 255, 0.95)'

  // Scroll tracking for interactive elements
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Floating elements animation
  const FloatingElements = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-indigo-200/20 to-purple-200/20 blur-sm"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 40 - 20, 0],
            scale: [0.8, 1.2, 0.8],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  )

  // Scroll to top functionality
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50 text-gray-800 relative overflow-x-hidden">
      {/* Floating Elements */}
      <FloatingElements />

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: isScrolled ? 1 : 0, scale: isScrolled ? 1 : 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 p-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-xl"
        style={{ boxShadow: neuOuterShadow }}
      >
        <ArrowUp className="w-6 h-6" />
      </motion.button>

      {/* Hero Section */}
      <motion.header
        ref={heroRef}
        className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 relative"
        style={{ y: heroYSpring, opacity: heroOpacitySpring }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                radial-gradient(circle at 25% 25%, rgba(99, 102, 241, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 75% 75%, rgba(168, 85, 247, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 50% 50%, rgba(34, 211, 238, 0.1) 0%, transparent 50%)
              `,
              backgroundSize: '400px 400px'
            }}
          />
        </div>

        <div className="max-w-7xl w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="grid grid-cols-1 xl:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            <div className="space-y-10">
              {/* Welcome Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100"
                style={{ boxShadow: neuOuterShadow }}
              >
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <span className="text-sm font-semibold text-indigo-700">Welcome to my portfolio</span>
                <motion.div
                  animate={{ rotate: [0, 14, -14, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Heart className="w-4 h-4 text-pink-500" />
                </motion.div>
              </motion.div>

              {/* Name Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 1, type: "spring" }}
                className="relative"
              >
                <div
                  className="p-8 lg:p-12 rounded-3xl bg-gradient-to-br from-white via-gray-50 to-slate-50 relative overflow-hidden"
                style={{ boxShadow: neuOuterShadow }}
              >
                  {/* Subtle inner glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-3xl" />

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black mb-6 leading-tight"
                  >
                    <span className="block">
                      <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                        {data.name.split(' ')[0]}
                      </span>
                    </span>
                    {data.name.split(' ').slice(1).length > 0 && (
                      <span className="block text-gray-600 text-4xl lg:text-5xl xl:text-6xl font-bold mt-2">
                        {data.name.split(' ').slice(1).join(' ')}
                      </span>
                    )}
                </motion.h1>

                  {/* Animated divider */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.9, duration: 1, ease: "easeOut" }}
                    className="h-1 w-32 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full mb-8 origin-left"
                  />

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 0.8 }}
                    className="space-y-4"
                  >
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-700 leading-tight">
                  {data.title}
                    </h2>
                    <div className="flex items-center gap-2 text-indigo-600">
                      <Star className="w-5 h-5" />
                      <span className="text-sm font-medium">Passionate about creating amazing experiences</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Enhanced Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.8 }}
                className="flex flex-wrap gap-4"
              >
                {[
                  { icon: Mail, href: data.contact.email ? `mailto:${data.contact.email}` : null, color: 'hover:text-blue-600', bgColor: 'from-blue-50 to-blue-100', iconColor: 'text-blue-600' },
                  { icon: Phone, href: data.contact.phone ? `tel:${data.contact.phone}` : null, color: 'hover:text-green-600', bgColor: 'from-green-50 to-green-100', iconColor: 'text-green-600' },
                  { icon: Globe, href: data.contact.website, color: 'hover:text-cyan-600', bgColor: 'from-cyan-50 to-cyan-100', iconColor: 'text-cyan-600' },
                  { icon: Github, href: data.contact.github, color: 'hover:text-gray-800', bgColor: 'from-gray-50 to-gray-100', iconColor: 'text-gray-800' },
                  { icon: Linkedin, href: data.contact.linkedin, color: 'hover:text-blue-700', bgColor: 'from-blue-50 to-blue-100', iconColor: 'text-blue-700' }
                ].filter(item => item.href).map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href!}
                    target={item.href?.startsWith('http') ? '_blank' : undefined}
                    rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                    whileHover={{ scale: 1.15, y: -8, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    className={`group relative p-6 rounded-2xl bg-gradient-to-br ${item.bgColor} transition-all duration-500 overflow-hidden`}
                    style={{ boxShadow: neuOuterShadow }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = neuHoverShadow
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = neuOuterShadow
                    }}
                  >
                    {/* Hover effect background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={false}
                    />

                    <item.icon className={`w-7 h-7 ${item.iconColor} relative z-10 transition-transform duration-300 group-hover:scale-110`} />

                    {/* Subtle glow effect */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: `linear-gradient(135deg, ${item.iconColor.replace('text-', '')}20, transparent)`,
                        filter: 'blur(8px)'
                      }}
                    />
                  </motion.a>
                ))}
              </motion.div>

              {/* Call to action */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                    style={{ boxShadow: neuOuterShadow }}
                >
                  <span className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    View My Work
                  </span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 bg-white text-gray-700 font-bold rounded-2xl border-2 border-gray-200 hover:border-indigo-300 transition-all duration-300"
                    style={{ boxShadow: neuOuterShadow }}
                >
                  Get In Touch
                </motion.button>
              </motion.div>
            </div>

            {/* Enhanced Profile Image */}
            {data.images.profile && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.8, duration: 1.2, type: "spring", stiffness: 100 }}
                className="flex justify-center xl:justify-end relative"
              >
                <motion.div
                  whileHover={{ scale: 1.08, rotate: 3 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative"
                >
                  {/* Outer glow ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-400/30 to-purple-400/30 blur-xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />

                  {/* Main image container */}
                  <div
                    className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden bg-gradient-to-br from-white via-gray-50 to-slate-100 p-3"
                    style={{ boxShadow: neuOuterShadow }}
                  >
                    {/* Inner decorative ring */}
                    <div className="absolute inset-3 rounded-full border-4 border-gradient-to-br from-indigo-200 to-purple-200 opacity-50" />

                    <div className="w-full h-full rounded-full overflow-hidden relative">
                      <motion.img
                        src={data.images.profile}
                        alt={data.name}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                      />

                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>

                  {/* Floating accent elements */}
                  <motion.div
                    className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center shadow-lg"
                    animate={{
                      y: [0, -10, 0],
                      rotate: [0, 180, 360]
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    style={{ boxShadow: neuOuterShadow }}
                  >
                    <Sparkles className="w-6 h-6 text-white" />
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-4 -left-4 w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg"
                    animate={{
                      y: [0, 8, 0],
                      x: [0, -5, 0]
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1
                    }}
                    style={{ boxShadow: neuOuterShadow }}
                  >
                    <Award className="w-5 h-5 text-white" />
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </motion.header>

      {/* About Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 relative">
        {/* Section background with subtle pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `radial-gradient(circle at 30% 70%, rgba(99, 102, 241, 0.3) 0%, transparent 50%)`,
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 mb-6"
                   style={{ boxShadow: neuOuterShadow }}>
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <User className="w-6 h-6 text-indigo-600" />
                </motion.div>
                <span className="text-sm font-bold text-indigo-700 tracking-wide uppercase">About Me</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent mb-6">
                Get to Know Me
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto"></div>
            </motion.div>

            {/* About Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative"
            >
              <div
                className="p-8 lg:p-12 xl:p-16 rounded-3xl bg-gradient-to-br from-white via-gray-50/80 to-slate-50/80 backdrop-blur-sm relative overflow-hidden"
                style={{ boxShadow: neuOuterShadow }}
              >
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100/50 to-purple-100/50 rounded-full blur-2xl -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-pink-100/50 to-rose-100/50 rounded-full blur-2xl translate-y-12 -translate-x-12"></div>

                <div className="relative z-10">
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="prose prose-lg max-w-none"
                  >
                    <p className="text-xl sm:text-2xl lg:text-3xl leading-relaxed text-gray-700 font-medium mb-8 first-letter:text-5xl first-letter:font-black first-letter:text-indigo-600 first-letter:mr-2 first-letter:float-left">
                      {data.about}
                    </p>
                  </motion.div>

                  {/* Stats or highlights */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12"
                  >
                    {[
                      { number: data.experience.length, label: 'Years Experience', icon: Briefcase },
                      { number: data.projects.length, label: 'Projects Completed', icon: Code2 },
                      { number: data.skills.length, label: 'Skills Mastered', icon: Zap }
                    ].map((stat, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.05, y: -5 }}
                        className="text-center p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50"
                style={{ boxShadow: neuInnerShadow }}
              >
                        <stat.icon className="w-8 h-8 text-indigo-600 mx-auto mb-3" />
                        <div className="text-3xl font-black text-gray-800 mb-1">{stat.number}</div>
                        <div className="text-sm font-semibold text-gray-600 uppercase tracking-wide">{stat.label}</div>
                      </motion.div>
                    ))}
                  </motion.div>
              </div>
            </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-100 mb-6"
                   style={{ boxShadow: neuOuterShadow }}>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Code2 className="w-6 h-6 text-cyan-600" />
                </motion.div>
                <span className="text-sm font-bold text-cyan-700 tracking-wide uppercase">My Expertise</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent mb-6">
                Skills & Technologies
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mx-auto"></div>
            </motion.div>

            {/* Skills Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6"
            >
              {data.skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.08,
                    duration: 0.6,
                    type: "spring",
                    stiffness: 200,
                    damping: 20
                  }}
                  whileHover={{
                    scale: 1.1,
                    y: -8,
                    rotate: [0, -2, 2, 0]
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative"
                >
                  <div
                    className="p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-white via-gray-50 to-slate-50 text-center font-bold text-gray-700 relative overflow-hidden cursor-pointer transition-all duration-300"
                  style={{ boxShadow: neuOuterShadow }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = neuHoverShadow
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = neuOuterShadow
                    }}
                  >
                    {/* Hover background effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-cyan-50/0 to-blue-50/0 group-hover:from-cyan-50/50 group-hover:to-blue-50/50 transition-all duration-300"
                      initial={false}
                    />

                    {/* Skill text with gradient on hover */}
                    <span className="relative z-10 text-sm sm:text-base lg:text-lg group-hover:bg-gradient-to-r group-hover:from-cyan-600 group-hover:to-blue-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                  {skill}
                    </span>

                    {/* Subtle glow effect */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: 'linear-gradient(135deg, rgba(34, 211, 238, 0.1), rgba(59, 130, 246, 0.1))',
                        filter: 'blur(8px)'
                      }}
                    />

                    {/* Floating particles on hover */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={false}
                    >
                      {Array.from({ length: 3 }).map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-cyan-400/60 rounded-full"
                          style={{
                            top: `${20 + Math.random() * 60}%`,
                            left: `${20 + Math.random() * 60}%`,
                          }}
                          animate={{
                            y: [0, -10, 0],
                            opacity: [0, 1, 0],
                            scale: [0, 1, 0],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: "easeInOut"
                          }}
                        />
                      ))}
                    </motion.div>
                  </div>

                  {/* Skill level indicator (subtle) */}
                  <motion.div
                    className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full group-hover:w-8 transition-all duration-300"
                    initial={false}
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* Skills summary */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-center mt-16"
            >
              <div
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-slate-50 to-gray-50 border border-gray-200"
                style={{ boxShadow: neuInnerShadow }}
              >
                <Award className="w-5 h-5 text-indigo-600" />
                <span className="text-gray-700 font-medium">
                  {data.skills.length} technologies mastered • Always learning more
                </span>
            </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
              className="text-center mb-20"
            >
              <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 mb-6"
                   style={{ boxShadow: neuOuterShadow }}>
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Briefcase className="w-6 h-6 text-emerald-600" />
                </motion.div>
                <span className="text-sm font-bold text-emerald-700 tracking-wide uppercase">Professional Journey</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent mb-6">
                Work Experience
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mx-auto"></div>
            </motion.div>

            {/* Timeline */}
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-400 via-teal-400 to-cyan-400 opacity-50"></div>

              <div className="space-y-12">
              {data.experience.map((exp, index) => (
                <motion.div
                  key={index}
                    initial={{ opacity: 0, x: -100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                    transition={{
                      delay: index * 0.3,
                      duration: 0.8,
                      type: "spring",
                      stiffness: 100,
                      damping: 20
                    }}
                    className="relative"
                  >
                    {/* Timeline dot */}
                    <motion.div
                      className="absolute left-6 top-8 w-4 h-4 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full border-4 border-white shadow-lg"
                  style={{ boxShadow: neuOuterShadow }}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.3 + 0.5, duration: 0.5, type: "spring" }}
                    />

                    {/* Experience card */}
                    <motion.div
                      whileHover={{ scale: 1.02, x: 10 }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      className="ml-20 relative"
                    >
                      <div
                        className="p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-white via-gray-50 to-slate-50 relative overflow-hidden group"
                        style={{ boxShadow: neuOuterShadow }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.boxShadow = neuHoverShadow
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.boxShadow = neuOuterShadow
                        }}
                      >
                        {/* Decorative gradient */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-100/50 to-teal-100/50 rounded-full blur-2xl -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700"></div>

                        <div className="relative z-10">
                          {/* Header */}
                          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                            <div className="flex-1">
                              <motion.h3
                                className="text-2xl sm:text-3xl lg:text-4xl font-black mb-3 bg-gradient-to-r from-gray-800 to-gray-700 bg-clip-text text-transparent"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.3 + 0.7, duration: 0.6 }}
                              >
                                {exp.role}
                              </motion.h3>
                              <div className="flex items-center gap-3 mb-4">
                                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                                <span className="text-lg sm:text-xl font-bold text-emerald-700">{exp.company}</span>
                              </div>
                            </div>

                            {/* Duration badge */}
                            <motion.div
                              className="lg:ml-8 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 font-bold text-emerald-700 text-sm lg:text-base whitespace-nowrap"
                      style={{ boxShadow: neuInnerShadow }}
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.3 + 0.9, duration: 0.5, type: "spring" }}
                    >
                              <Calendar className="w-4 h-4 inline mr-2" />
                      {exp.duration}
                            </motion.div>
                    </div>

                          {/* Description */}
                          <motion.p
                            className="text-lg sm:text-xl leading-relaxed text-gray-700 font-medium"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.3 + 1.1, duration: 0.8 }}
                          >
                            {exp.description}
                          </motion.p>

                          {/* Achievement indicator */}
                          <motion.div
                            className="flex items-center gap-2 mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            initial={false}
                          >
                            <Award className="w-5 h-5 text-emerald-600" />
                            <span className="text-sm font-semibold text-emerald-700">Key Achievement</span>
                          </motion.div>
                  </div>
                  </div>
                    </motion.div>
                </motion.div>
              ))}
            </div>
            </div>

            {/* Experience summary */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-center mt-20"
            >
              <div
                className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-slate-50 to-gray-50 border border-gray-200"
                style={{ boxShadow: neuInnerShadow }}
              >
                <TrendingUp className="w-6 h-6 text-indigo-600" />
                <span className="text-gray-700 font-bold">
                  {data.experience.length} years of professional experience • {data.experience.length} key roles
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
              className="text-center mb-20"
            >
              <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100 mb-6"
                   style={{ boxShadow: neuOuterShadow }}>
                <motion.div
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Rocket className="w-6 h-6 text-purple-600" />
                </motion.div>
                <span className="text-sm font-bold text-purple-700 tracking-wide uppercase">Featured Work</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent mb-6">
                My Projects
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto"></div>
            </motion.div>

            {/* Projects Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10"
            >
              {data.projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 80, scale: 0.8 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.2,
                    duration: 0.8,
                    type: "spring",
                    stiffness: 100,
                    damping: 20
                  }}
                  whileHover={{ y: -15, scale: 1.02 }}
                  className="group relative"
                >
                  <div
                    className="h-full p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-white via-gray-50 to-slate-50 relative overflow-hidden"
                  style={{ boxShadow: neuOuterShadow }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = neuHoverShadow
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = neuOuterShadow
                    }}
                  >
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-100/60 to-pink-100/60 rounded-full blur-xl -translate-y-12 translate-x-12 group-hover:scale-150 transition-transform duration-700"></div>
                    <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-br from-indigo-100/40 to-cyan-100/40 rounded-full blur-lg translate-y-8 -translate-x-8 group-hover:scale-125 transition-transform duration-500"></div>

                    {/* Project link button */}
                    {project.link && (
                      <motion.div
                        className="absolute top-6 right-6 z-20"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                          className="p-4 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100 group/link"
                        style={{ boxShadow: neuOuterShadow }}
                      >
                          <ExternalLink className="w-5 h-5 text-purple-600 group-hover/link:text-pink-600 transition-colors" />
                        </a>
                      </motion.div>
                    )}

                    <div className="relative z-10">
                      {/* Project title */}
                      <motion.h3
                        className="text-2xl sm:text-3xl lg:text-4xl font-black mb-4 bg-gradient-to-r from-gray-800 to-gray-700 bg-clip-text text-transparent leading-tight"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 + 0.3, duration: 0.6 }}
                      >
                        {project.name}
                      </motion.h3>

                      {/* Project description */}
                      <motion.p
                        className="text-lg leading-relaxed text-gray-700 font-medium mb-8 line-clamp-3"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 + 0.5, duration: 0.6 }}
                      >
                        {project.description}
                      </motion.p>

                      {/* Technologies */}
                      <motion.div
                        className="flex flex-wrap gap-3"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 + 0.7, duration: 0.6 }}
                      >
                    {project.technologies.map((tech, techIndex) => (
                          <motion.span
                        key={techIndex}
                            whileHover={{ scale: 1.05 }}
                            className="px-4 py-2 rounded-xl text-sm font-bold text-gray-700 bg-gradient-to-br from-slate-50 to-gray-50 border border-gray-200"
                        style={{ boxShadow: neuInnerShadow }}
                      >
                        {tech}
                          </motion.span>
                        ))}
                      </motion.div>

                      {/* Project type indicator */}
                      <motion.div
                        className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={false}
                      >
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold">
                          <Code2 className="w-3 h-3" />
                          PROJECT
                  </div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Hover glow effect */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                    initial={false}
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* Projects summary */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-center mt-20"
            >
              <div
                className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-slate-50 to-gray-50 border border-gray-200"
                style={{ boxShadow: neuInnerShadow }}
              >
                <Layers className="w-6 h-6 text-purple-600" />
                <span className="text-gray-700 font-bold">
                  {data.projects.length} innovative projects • Built with modern technologies
                </span>
            </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      {data.education.length > 0 && (
        <section className="py-32 px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-6xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              {/* Section Header */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
                className="text-center mb-16"
              >
                <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-100 mb-6"
                     style={{ boxShadow: neuOuterShadow }}>
                  <motion.div
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <GraduationCap className="w-6 h-6 text-cyan-600" />
                  </motion.div>
                  <span className="text-sm font-bold text-cyan-700 tracking-wide uppercase">Academic Background</span>
                </div>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent mb-6">
                  Education
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mx-auto"></div>
              </motion.div>

              {/* Education Timeline */}
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-400 to-indigo-400 opacity-50"></div>

                <div className="space-y-8">
                {data.education.map((edu, index) => (
                  <motion.div
                    key={index}
                      initial={{ opacity: 0, x: -80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                      transition={{
                        delay: index * 0.25,
                        duration: 0.8,
                        type: "spring",
                        stiffness: 100,
                        damping: 20
                      }}
                      className="relative"
                    >
                      {/* Timeline dot */}
                      <motion.div
                        className="absolute left-6 top-8 w-4 h-4 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full border-4 border-white shadow-lg"
                    style={{ boxShadow: neuOuterShadow }}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.25 + 0.3, duration: 0.5, type: "spring" }}
                      />

                      {/* Education card */}
                      <motion.div
                        whileHover={{ scale: 1.02, x: 15 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="ml-20"
                      >
                        <div
                          className="p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-white via-gray-50 to-slate-50 relative overflow-hidden group"
                    style={{ boxShadow: neuOuterShadow }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = neuHoverShadow
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = neuOuterShadow
                          }}
                        >
                          {/* Decorative gradient */}
                          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-100/50 to-blue-100/50 rounded-full blur-2xl -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700"></div>

                          <div className="relative z-10">
                            {/* Degree */}
                            <motion.h3
                              className="text-2xl sm:text-3xl lg:text-4xl font-black mb-4 bg-gradient-to-r from-gray-800 to-gray-700 bg-clip-text text-transparent"
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.25 + 0.5, duration: 0.6 }}
                            >
                              {edu.degree}
                            </motion.h3>

                            {/* Institution and Year */}
                            <motion.div
                              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.25 + 0.7, duration: 0.6 }}
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
                                <span className="text-lg sm:text-xl font-bold text-cyan-700">{edu.institution}</span>
                              </div>

                              {/* Year badge */}
                              <div
                                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-100 font-bold text-cyan-700 text-sm sm:text-base whitespace-nowrap"
                                style={{ boxShadow: neuInnerShadow }}
                              >
                                <Award className="w-4 h-4 inline mr-2" />
                                {edu.year}
                              </div>
                            </motion.div>

                            {/* Achievement indicator */}
                            <motion.div
                              className="flex items-center gap-2 mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                              initial={false}
                            >
                              <Award className="w-5 h-5 text-cyan-600" />
                              <span className="text-sm font-semibold text-cyan-700">Academic Achievement</span>
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                  </motion.div>
                ))}
              </div>
              </div>

              {/* Education summary */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1, duration: 0.8 }}
                className="text-center mt-20"
              >
                <div
                  className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-slate-50 to-gray-50 border border-gray-200"
                  style={{ boxShadow: neuInnerShadow }}
                >
                  <Award className="w-6 h-6 text-cyan-600" />
                  <span className="text-gray-700 font-bold">
                    {data.education.length} academic achievements • Foundation for excellence
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                radial-gradient(circle at 20% 80%, rgba(99, 102, 241, 0.4) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(168, 85, 247, 0.4) 0%, transparent 50%),
                radial-gradient(circle at 50% 50%, rgba(34, 211, 238, 0.3) 0%, transparent 50%)
              `,
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center"
          >
            {/* Main footer content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
              className="relative mb-16"
            >
              <div
                className="p-12 lg:p-16 rounded-3xl bg-gradient-to-br from-white via-gray-50/80 to-slate-50/80 backdrop-blur-sm relative overflow-hidden"
                style={{ boxShadow: neuOuterShadow }}
              >
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-indigo-100/40 to-purple-100/40 rounded-full blur-3xl -translate-x-20 -translate-y-20"></div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-100/40 to-rose-100/40 rounded-full blur-2xl translate-x-16 translate-y-16"></div>

                <div className="relative z-10">
                  {/* Thank you message */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="mb-8"
                  >
                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent">
                      Thank You for Visiting
                    </h3>
                    <p className="text-lg sm:text-xl text-gray-600 font-medium max-w-2xl mx-auto leading-relaxed">
                      I appreciate you taking the time to explore my portfolio. Let's connect and create something amazing together!
                    </p>
                  </motion.div>

                  {/* Call to action */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
                  >
                    <motion.a
                      href={data.contact.email ? `mailto:${data.contact.email}` : '#'}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2"
                      style={{ boxShadow: neuOuterShadow }}
                    >
                      <Mail className="w-5 h-5" />
                      Get In Touch
                    </motion.a>
                    <motion.a
                      href="#home"
                      onClick={(e) => {
                        e.preventDefault()
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-4 bg-white text-gray-700 font-bold rounded-2xl border-2 border-gray-200 hover:border-indigo-300 transition-all duration-300 inline-flex items-center gap-2"
                      style={{ boxShadow: neuOuterShadow }}
                    >
                      <ArrowUp className="w-5 h-5" />
                      Back to Top
                    </motion.a>
                  </motion.div>

                  {/* Social links in footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
                    transition={{ delay: 0.9, duration: 0.8 }}
                    className="flex justify-center gap-6 mb-8"
                  >
                    {[
                      { icon: Github, href: data.contact.github, color: 'hover:text-gray-800' },
                      { icon: Linkedin, href: data.contact.linkedin, color: 'hover:text-blue-700' },
                      { icon: Globe, href: data.contact.website, color: 'hover:text-cyan-600' },
                      { icon: Mail, href: data.contact.email ? `mailto:${data.contact.email}` : null, color: 'hover:text-blue-600' }
                    ].filter(item => item.href).map((item, index) => (
                      <motion.a
                        key={index}
                        href={item.href!}
                        target={item.href?.startsWith('http') ? '_blank' : undefined}
                        rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                        whileHover={{ scale: 1.2, y: -5 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-4 rounded-2xl bg-gradient-to-br from-gray-50 to-slate-50 border border-gray-200 ${item.color} transition-all duration-300`}
                        style={{ boxShadow: neuOuterShadow }}
                      >
                        <item.icon className="w-6 h-6 text-gray-600" />
                      </motion.a>
                    ))}
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Copyright and additional info */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="space-y-6"
            >
              {/* Copyright */}
              <div
                className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-slate-50 to-gray-50 border border-gray-200"
            style={{ boxShadow: neuInnerShadow }}
          >
                <Heart className="w-5 h-5 text-pink-500 animate-pulse" />
                <span className="text-gray-700 font-medium">
                  © {new Date().getFullYear()} {data.name}. Crafted with passion and precision.
                </span>
                <Heart className="w-5 h-5 text-pink-500 animate-pulse" />
              </div>

              {/* Additional footer text */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.3, duration: 0.8 }}
                className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed"
              >
                Built with modern web technologies and a focus on exceptional user experience.
                This portfolio showcases my journey and expertise in creating digital solutions.
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}

