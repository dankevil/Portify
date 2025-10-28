import { motion, useTransform, useMotionValue } from 'framer-motion'
import { Mail, Phone, Globe, Github, Linkedin, ExternalLink, Code2, Briefcase, Rocket, GraduationCap, User, Zap, Cpu, Wifi, Activity, ChevronRight, Sparkles, Hexagon, Triangle, Circle, Square, Diamond } from 'lucide-react'
import { useEffect, useState } from 'react'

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

interface ModernTemplateProps {
  data: PortfolioData
}

export function ModernTemplate({ data }: ModernTemplateProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  const parallaxX = useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1920], [-20, 20])
  const parallaxY = useTransform(mouseY, [0, typeof window !== 'undefined' ? window.innerHeight : 1080], [-20, 20])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-gray-900 to-black text-white relative overflow-hidden">
      {/* Matrix-style animated grid background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ff88_1px,transparent_1px),linear-gradient(to_bottom,#0088ff_1px,transparent_1px)] bg-[size:60px_60px]" />
        <motion.div
          className="absolute inset-0 bg-[linear-gradient(to_right,#ff0080_1px,transparent_1px),linear-gradient(to_bottom,#8000ff_1px,transparent_1px)] bg-[size:60px_60px]"
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Floating neon particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `linear-gradient(45deg, ${['#00ff88', '#0088ff', '#ff0080', '#8000ff'][i % 4]}, transparent)`
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Interactive mouse glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle 300px at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 255, 136, 0.03), rgba(0, 136, 255, 0.02), transparent 70%)`
        }}
      />

      {/* Cyberpunk Hero Header */}
      <header className="relative overflow-hidden min-h-screen flex items-center">
        {/* Neon circuit patterns */}
        <div className="absolute inset-0 opacity-30">
          <motion.div
            className="absolute top-20 left-10 w-96 h-96 border border-cyan-400 rounded-full"
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              background: 'conic-gradient(from 0deg, transparent, #00ff88, transparent)',
              x: parallaxX,
              y: parallaxY
            }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-80 h-80 border border-purple-400 rounded-full"
            animate={{
              rotate: [360, 0],
              scale: [1.2, 1, 1.2]
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              background: 'conic-gradient(from 180deg, transparent, #8000ff, transparent)',
              x: parallaxX,
              y: parallaxY
            }}
          />
        </div>

        {/* Floating geometric shapes */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => {
            const shapes = [Hexagon, Triangle, Circle, Square, Diamond]
            const ShapeComponent = shapes[i % shapes.length]
            const colors = ['#00ff88', '#0088ff', '#ff0080', '#8000ff', '#ffaa00']

            return (
              <motion.div
                key={`shape-${i}`}
                className="absolute"
                style={{
                  left: `${15 + (i * 10)}%`,
                  top: `${20 + (i * 8)}%`,
                }}
                animate={{
                  rotate: [0, 360],
                  scale: [0.8, 1.2, 0.8],
                  opacity: [0.3, 0.7, 0.3]
                }}
                transition={{
                  duration: 15 + i * 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <ShapeComponent
                  className="w-12 h-12"
                  style={{
                    color: colors[i % colors.length],
                    filter: 'drop-shadow(0 0 10px currentColor)'
                  }}
                />
              </motion.div>
            )
          })}
        </div>

        {data.images.banner && (
          <div className="absolute inset-0 opacity-10">
            <img
              src={data.images.banner}
              alt="Banner"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center min-h-screen">
            {/* Left Content */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="space-y-6"
              >
                {/* Status Badge with Neon Glow */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/50 rounded-full text-sm font-semibold text-cyan-300 shadow-lg backdrop-blur-sm"
                  style={{
                    boxShadow: '0 0 20px rgba(0, 255, 136, 0.3), inset 0 0 20px rgba(0, 255, 136, 0.1)'
                  }}
                >
                  <Activity className="w-4 h-4 animate-pulse" />
                  <span className="tracking-wider">SYSTEM ONLINE</span>
                  <Sparkles className="w-4 h-4" />
                </motion.div>

                {/* Main Heading with Neon Glow */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="space-y-4"
                >
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-tight">
                    <span
                      className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
                      style={{
                        textShadow: '0 0 30px rgba(0, 255, 136, 0.5), 0 0 60px rgba(0, 255, 136, 0.3)'
                      }}
                    >
                      {data.name}
                    </span>
                  </h1>
                  <div className="h-1 w-32 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto lg:mx-0 rounded-full"
                       style={{ boxShadow: '0 0 10px rgba(0, 255, 136, 0.5)' }} />
                </motion.div>

                {/* Title with Tech Effect */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="space-y-2"
                >
                  <p className="text-xl sm:text-2xl lg:text-3xl text-gray-300 font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                    {data.title}
                  </p>
                  <div className="flex items-center justify-center lg:justify-start gap-2 text-cyan-400">
                    <ChevronRight className="w-5 h-5" />
                    <span className="text-sm font-mono tracking-wider">FULL_STACK_DEVELOPER</span>
                  </div>
                </motion.div>

                {/* Social Links with Neon Effects */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="flex flex-wrap justify-center lg:justify-start gap-4"
                >
                  {[
                    { href: `mailto:${data.contact.email}`, icon: Mail, color: 'hover:text-cyan-400 hover:border-cyan-400', glow: 'hover:shadow-cyan-400/50' },
                    { href: `tel:${data.contact.phone}`, icon: Phone, color: 'hover:text-blue-400 hover:border-blue-400', glow: 'hover:shadow-blue-400/50' },
                    { href: data.contact.website, icon: Globe, color: 'hover:text-purple-400 hover:border-purple-400', glow: 'hover:shadow-purple-400/50' },
                    { href: data.contact.github, icon: Github, color: 'hover:text-green-400 hover:border-green-400', glow: 'hover:shadow-green-400/50' },
                    { href: data.contact.linkedin, icon: Linkedin, color: 'hover:text-pink-400 hover:border-pink-400', glow: 'hover:shadow-pink-400/50' }
                  ].filter(item => item.href).map((item, index) => (
                    <motion.a
                      key={index}
                      href={item.href}
                      target={item.icon !== Mail && item.icon !== Phone ? "_blank" : undefined}
                      rel={item.icon !== Mail && item.icon !== Phone ? "noopener noreferrer" : undefined}
                      whileHover={{
                        scale: 1.2,
                        y: -5,
                        boxShadow: `0 0 25px currentColor`
                      }}
                      whileTap={{ scale: 0.9 }}
                      className={`p-4 bg-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-sm transition-all duration-300 group ${item.color} ${item.glow}`}
                      style={{
                        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)'
                      }}
                    >
                      <item.icon className="w-6 h-6 text-gray-400 group-hover:scale-110 transition-transform" />
                    </motion.a>
                  ))}
                </motion.div>

                {/* CTA Button with Neon Effect */}
                <motion.button
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 40px rgba(0, 255, 136, 0.5), 0 0 80px rgba(0, 255, 136, 0.3)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white font-bold rounded-xl shadow-2xl border border-cyan-400/50 hover:border-cyan-300 transition-all duration-300 relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    INITIATE CONTACT
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                </motion.button>
              </motion.div>
            </div>

            {/* Right Content - Profile Image */}
            {data.images.profile && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="lg:col-span-5 flex justify-center lg:justify-end"
              >
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  className="relative group cursor-pointer"
                >
                  {/* Neon Border Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-blue-400 to-purple-400 rounded-3xl blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />

                  {/* Animated Border */}
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-3xl border-2 border-gradient-to-r from-cyan-400 to-purple-400"
                    style={{
                      background: 'conic-gradient(from 0deg, #00ff88, #0088ff, #8000ff, #00ff88)',
                      padding: '2px'
                    }}
                  >
                    <div className="w-full h-full bg-gray-900 rounded-3xl" />
                  </motion.div>

                  {/* Profile Image */}
                  <motion.div
                    animate={{ rotate: [0, 3, -3, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="relative"
                  >
                    <img
                      src={data.images.profile}
                      alt={data.name}
                      className="relative w-72 sm:w-80 lg:w-96 h-72 sm:h-80 lg:h-96 object-cover rounded-3xl border-2 border-cyan-400/50 shadow-2xl"
                      style={{
                        boxShadow: '0 0 30px rgba(0, 255, 136, 0.2), inset 0 0 30px rgba(0, 0, 0, 0.5)'
                      }}
                    />
                  </motion.div>

                  {/* Floating Tech Icons */}
                  <motion.div
                    className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-xl border border-cyan-300/50"
                    animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    style={{ boxShadow: '0 0 20px rgba(0, 255, 136, 0.5)' }}
                  >
                    <Cpu className="w-6 h-6 text-white" />
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-6 -left-6 w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center shadow-xl border border-purple-300/50"
                    animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    style={{ boxShadow: '0 0 20px rgba(128, 0, 255, 0.5)' }}
                  >
                    <Wifi className="w-6 h-6 text-white" />
                  </motion.div>

                  <motion.div
                    className="absolute top-1/2 -right-8 w-8 h-8 bg-gradient-to-br from-green-400 to-cyan-500 rounded-full flex items-center justify-center shadow-lg"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    style={{ boxShadow: '0 0 15px rgba(0, 255, 136, 0.6)' }}
                  >
                    <Activity className="w-4 h-4 text-white" />
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </header>

      {/* About Section - Glassmorphism Card */}
      <section className="py-32 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 left-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1.5, 1, 1.5],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/50 rounded-xl backdrop-blur-sm"
                style={{ boxShadow: '0 0 20px rgba(0, 255, 136, 0.3)' }}
              >
                <User className="w-8 h-8 text-cyan-400" />
              </motion.div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                About Me
              </h2>
            </div>
            <motion.div
              className="h-1 w-32 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              style={{ boxShadow: '0 0 10px rgba(0, 255, 136, 0.5)' }}
            />
          </motion.div>

          {/* Glassmorphism Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            whileHover={{ scale: 1.02 }}
            className="relative mx-auto max-w-4xl"
          >
            {/* Glass Background */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-gray-900/40 via-gray-800/30 to-gray-900/40 backdrop-blur-xl border border-cyan-400/20 rounded-3xl"
              style={{
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 0 40px rgba(0, 255, 136, 0.1)'
              }}
            />

            {/* Animated Border */}
            <motion.div
              className="absolute inset-0 rounded-3xl"
              style={{
                background: 'conic-gradient(from 0deg, transparent, rgba(0, 255, 136, 0.3), transparent, rgba(128, 0, 255, 0.3), transparent)',
                padding: '1px'
              }}
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-full h-full bg-transparent rounded-3xl" />
            </motion.div>

            {/* Content */}
            <div className="relative p-8 sm:p-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="text-center"
              >
                <div className="flex items-center justify-center mb-6">
                  <div className="px-4 py-2 bg-cyan-500/10 border border-cyan-400/30 rounded-full">
                    <span className="text-cyan-400 text-sm font-mono tracking-wider">BIO :: CORE</span>
                  </div>
                </div>

                <motion.p
                  className="text-lg sm:text-xl leading-relaxed text-gray-300 max-w-3xl mx-auto"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 }}
                >
                  {data.about}
                </motion.p>

                {/* Decorative Elements */}
                <div className="flex items-center justify-center gap-4 mt-8">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="w-2 h-2 bg-cyan-400 rounded-full"
                    style={{ boxShadow: '0 0 10px rgba(0, 255, 136, 0.8)' }}
                  />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="w-3 h-3 bg-purple-400 rounded-full"
                    style={{ boxShadow: '0 0 15px rgba(128, 0, 255, 0.8)' }}
                  />
                  <motion.div
                    animate={{ rotate: [0, -360] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="w-2 h-2 bg-blue-400 rounded-full"
                    style={{ boxShadow: '0 0 10px rgba(0, 136, 255, 0.8)' }}
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section - 3D Cards */}
      <section className="py-32 relative overflow-hidden bg-gradient-to-b from-gray-900 via-slate-900 to-gray-900">
        {/* Animated background particles */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={`bg-particle-${i}`}
              className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.8, 0.3]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/50 rounded-2xl backdrop-blur-sm"
                style={{ boxShadow: '0 0 25px rgba(0, 255, 136, 0.4)' }}
              >
                <Code2 className="w-10 h-10 text-cyan-400" />
              </motion.div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Tech Stack
              </h2>
            </div>
            <motion.div
              className="h-1 w-32 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              style={{ boxShadow: '0 0 10px rgba(0, 255, 136, 0.5)' }}
            />
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="flex items-center justify-center gap-4 text-cyan-400"
            >
              <span className="text-sm font-mono tracking-wider">CORE COMPETENCIES</span>
              <div className="flex gap-1">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 bg-cyan-400 rounded-full"
                  style={{ boxShadow: '0 0 10px rgba(0, 255, 136, 0.8)' }}
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  className="w-2 h-2 bg-blue-400 rounded-full"
                  style={{ boxShadow: '0 0 10px rgba(0, 136, 255, 0.8)' }}
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  className="w-2 h-2 bg-purple-400 rounded-full"
                  style={{ boxShadow: '0 0 10px rgba(128, 0, 255, 0.8)' }}
                />
              </div>
            </motion.div>
          </motion.div>

          {/* 3D Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {data.skills.map((skill, index) => {
              const colors = [
                { bg: 'from-cyan-500/20 to-blue-500/20', border: 'border-cyan-400/50', text: 'text-cyan-300', glow: 'rgba(0, 255, 136, 0.4)' },
                { bg: 'from-blue-500/20 to-purple-500/20', border: 'border-blue-400/50', text: 'text-blue-300', glow: 'rgba(0, 136, 255, 0.4)' },
                { bg: 'from-purple-500/20 to-pink-500/20', border: 'border-purple-400/50', text: 'text-purple-300', glow: 'rgba(128, 0, 255, 0.4)' },
                { bg: 'from-pink-500/20 to-red-500/20', border: 'border-pink-400/50', text: 'text-pink-300', glow: 'rgba(255, 0, 128, 0.4)' },
                { bg: 'from-green-500/20 to-cyan-500/20', border: 'border-green-400/50', text: 'text-green-300', glow: 'rgba(0, 255, 136, 0.4)' }
              ]
              const colorScheme = colors[index % colors.length]

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5, rotateX: -15 }}
                  whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100,
                    damping: 15
                  }}
                  whileHover={{
                    scale: 1.1,
                    rotateY: 5,
                    rotateX: -5,
                    z: 50,
                    boxShadow: `0 25px 50px -12px ${colorScheme.glow}`
                  }}
                  className={`group relative bg-gradient-to-br ${colorScheme.bg} border ${colorScheme.border} p-6 text-center font-bold rounded-2xl backdrop-blur-sm cursor-pointer overflow-hidden`}
                  style={{
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                    transformStyle: 'preserve-3d'
                  }}
                >
                  {/* Animated Background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />

                  {/* Neon Border Animation */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background: `conic-gradient(from 0deg, transparent, ${colorScheme.glow}, transparent)`,
                      padding: '1px'
                    }}
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="w-full h-full bg-transparent rounded-2xl" />
                  </motion.div>

                  {/* Skill Text */}
                  <span className={`relative z-10 ${colorScheme.text} text-lg font-mono tracking-wider`}>
                    {skill}
                  </span>

                  {/* Floating Particles */}
                  <motion.div
                    className="absolute top-3 right-3 w-2 h-2 bg-current rounded-full opacity-0 group-hover:opacity-100"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ boxShadow: `0 0 8px currentColor` }}
                  />
                  <motion.div
                    className="absolute bottom-3 left-3 w-1.5 h-1.5 bg-current rounded-full opacity-0 group-hover:opacity-100"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                    style={{ boxShadow: `0 0 6px currentColor` }}
                  />

                  {/* Tech Icon */}
                  <motion.div
                    className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="w-4 h-4 border border-current rounded-full flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-current rounded-full" />
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>

          {/* Status Footer */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
            className="mt-16 text-center"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-gray-800/50 to-gray-700/50 border border-cyan-400/30 rounded-full backdrop-blur-sm">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-3 h-3 bg-cyan-400 rounded-full"
                style={{ boxShadow: '0 0 15px rgba(0, 255, 136, 0.8)' }}
              />
              <span className="text-cyan-300 text-sm font-mono tracking-wider">CONSTANTLY EVOLVING</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="w-3 h-3 bg-purple-400 rounded-full"
                style={{ boxShadow: '0 0 15px rgba(128, 0, 255, 0.8)' }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section - Timeline */}
      <section className="py-32 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-10 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1.3, 1, 1.3],
              opacity: [0.1, 0.15, 0.1]
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 3
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/50 rounded-2xl backdrop-blur-sm"
                style={{ boxShadow: '0 0 25px rgba(0, 255, 136, 0.4)' }}
              >
                <Briefcase className="w-10 h-10 text-cyan-400" />
              </motion.div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Career Path
              </h2>
            </div>
            <motion.div
              className="h-1 w-32 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              style={{ boxShadow: '0 0 10px rgba(0, 255, 136, 0.5)' }}
            />
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="text-cyan-400"
            >
              <span className="text-sm font-mono tracking-wider">PROFESSIONAL JOURNEY</span>
            </motion.div>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-400 to-purple-400"
                 style={{ boxShadow: '0 0 20px rgba(0, 255, 136, 0.5)' }} />

            <div className="space-y-12">
              {data.experience.map((exp, index) => {
                const colors = [
                  { accent: 'cyan', bg: 'from-cyan-500/10 to-blue-500/10', border: 'border-cyan-400/50', glow: 'rgba(0, 255, 136, 0.3)' },
                  { accent: 'blue', bg: 'from-blue-500/10 to-purple-500/10', border: 'border-blue-400/50', glow: 'rgba(0, 136, 255, 0.3)' },
                  { accent: 'purple', bg: 'from-purple-500/10 to-pink-500/10', border: 'border-purple-400/50', glow: 'rgba(128, 0, 255, 0.3)' }
                ]
                const colorScheme = colors[index % colors.length]

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    className="relative flex items-start gap-8"
                  >
                    {/* Timeline Node */}
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className={`relative z-10 w-16 h-16 bg-gradient-to-br ${colorScheme.bg} border ${colorScheme.border} rounded-2xl flex items-center justify-center backdrop-blur-sm`}
                      style={{
                        boxShadow: `0 0 30px ${colorScheme.glow}, inset 0 1px 0 rgba(255, 255, 255, 0.1)`
                      }}
                    >
                      <Briefcase className={`w-8 h-8 text-${colorScheme.accent}-400`} />
                      <motion.div
                        className="absolute inset-0 rounded-2xl border border-current opacity-50"
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      />
                    </motion.div>

                    {/* Content Card */}
                    <motion.div
                      whileHover={{ scale: 1.02, x: 10 }}
                      className={`flex-1 bg-gradient-to-br ${colorScheme.bg} border ${colorScheme.border} p-8 rounded-3xl backdrop-blur-sm relative overflow-hidden`}
                      style={{
                        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      {/* Animated Background */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"
                        animate={{
                          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                      />

                      {/* Animated Border */}
                      <motion.div
                        className="absolute inset-0 rounded-3xl"
                        style={{
                          background: `conic-gradient(from 0deg, transparent, ${colorScheme.glow}, transparent)`,
                          padding: '1px'
                        }}
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      >
                        <div className="w-full h-full bg-transparent rounded-3xl" />
                      </motion.div>

                      {/* Content */}
                      <div className="relative z-10">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className={`text-2xl font-bold text-${colorScheme.accent}-300 mb-2`}>
                              {exp.role}
                            </h3>
                            <div className="flex items-center gap-2 text-gray-300 font-mono text-sm">
                              <span>{exp.company}</span>
                              <span className="text-cyan-400">•</span>
                              <span>{exp.duration}</span>
                            </div>
                          </div>
                          <motion.div
                            whileHover={{ rotate: 15, scale: 1.1 }}
                            className={`p-2 bg-${colorScheme.accent}-500/20 border border-${colorScheme.accent}-400/50 rounded-xl`}
                          >
                            <ChevronRight className={`w-5 h-5 text-${colorScheme.accent}-400`} />
                          </motion.div>
                        </div>
                        <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                      </div>

                      {/* Floating Elements */}
                      <motion.div
                        className="absolute top-4 right-4 w-3 h-3 bg-current rounded-full opacity-30"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />
                      <motion.div
                        className="absolute bottom-4 left-4 w-2 h-2 bg-current rounded-full opacity-20"
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      />
                    </motion.div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section - Grid Cards */}
      <section className="py-32 relative overflow-hidden bg-gradient-to-b from-slate-900 via-gray-900 to-slate-900">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 right-20 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.05, 0.1, 0.05]
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 left-20 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"
            animate={{
              scale: [1.4, 1, 1.4],
              opacity: [0.05, 0.08, 0.05]
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/50 rounded-2xl backdrop-blur-sm"
                style={{ boxShadow: '0 0 25px rgba(0, 255, 136, 0.4)' }}
              >
                <Rocket className="w-10 h-10 text-cyan-400" />
              </motion.div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Innovation Hub
              </h2>
            </div>
            <motion.div
              className="h-1 w-32 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              style={{ boxShadow: '0 0 10px rgba(0, 255, 136, 0.5)' }}
            />
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="text-cyan-400"
            >
              <span className="text-sm font-mono tracking-wider">DIGITAL CREATIONS</span>
            </motion.div>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.projects.map((project, index) => {
              const colors = [
                { accent: 'cyan', bg: 'from-cyan-500/10 to-blue-500/10', border: 'border-cyan-400/50', glow: 'rgba(0, 255, 136, 0.3)', text: 'text-cyan-300' },
                { accent: 'blue', bg: 'from-blue-500/10 to-purple-500/10', border: 'border-blue-400/50', glow: 'rgba(0, 136, 255, 0.3)', text: 'text-blue-300' },
                { accent: 'purple', bg: 'from-purple-500/10 to-pink-500/10', border: 'border-purple-400/50', glow: 'rgba(128, 0, 255, 0.3)', text: 'text-purple-300' },
                { accent: 'green', bg: 'from-green-500/10 to-cyan-500/10', border: 'border-green-400/50', glow: 'rgba(0, 255, 136, 0.3)', text: 'text-green-300' }
              ]
              const colorScheme = colors[index % colors.length]

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className={`group relative bg-gradient-to-br ${colorScheme.bg} border ${colorScheme.border} p-8 rounded-3xl backdrop-blur-sm overflow-hidden`}
                  style={{
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                >
                  {/* Animated Background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />

                  {/* Animated Border */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl"
                    style={{
                      background: `conic-gradient(from 0deg, transparent, ${colorScheme.glow}, transparent)`,
                      padding: '1px'
                    }}
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="w-full h-full bg-transparent rounded-3xl" />
                  </motion.div>

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <h3 className={`text-2xl font-bold ${colorScheme.text} group-hover:scale-105 transition-transform`}>
                        {project.name}
                      </h3>
                      {project.link && (
                        <motion.a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.3, rotate: 15 }}
                          whileTap={{ scale: 0.9 }}
                          className={`p-2 bg-${colorScheme.accent}-500/20 border border-${colorScheme.accent}-400/50 rounded-xl hover:bg-${colorScheme.accent}-500/30 transition-all`}
                          style={{ boxShadow: `0 0 15px ${colorScheme.glow}` }}
                        >
                          <ExternalLink className={`w-5 h-5 text-${colorScheme.accent}-400`} />
                        </motion.a>
                      )}
                    </div>

                    <p className="text-gray-300 mb-6 leading-relaxed group-hover:text-white transition-colors">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-3">
                      {project.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: (index * 0.2) + (techIndex * 0.1) }}
                          whileHover={{ scale: 1.1 }}
                          className={`bg-${colorScheme.accent}-500/10 border border-${colorScheme.accent}-400/30 text-${colorScheme.accent}-300 px-4 py-2 text-sm font-mono rounded-xl hover:bg-${colorScheme.accent}-500/20 transition-all`}
                          style={{ boxShadow: `0 0 8px ${colorScheme.glow.replace('0.3', '0.2')}` }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Floating Elements */}
                  <motion.div
                    className="absolute top-4 right-4 w-3 h-3 bg-current rounded-full opacity-20"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.5, 0.2] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                  <motion.div
                    className="absolute bottom-4 left-4 w-2 h-2 bg-current rounded-full opacity-15"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  />

                  {/* Tech Icon */}
                  <motion.div
                    className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="w-6 h-6 border border-current rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-current rounded-full" />
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Education Section */}
      {data.education.length > 0 && (
        <section className="py-32 relative overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0">
            <motion.div
              className="absolute top-20 left-20 w-80 h-80 bg-green-500/5 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.03, 0.08, 0.03]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <div className="flex items-center justify-center gap-4 mb-6">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="p-4 bg-gradient-to-br from-green-500/20 to-cyan-500/20 border border-green-400/50 rounded-2xl backdrop-blur-sm"
                  style={{ boxShadow: '0 0 25px rgba(0, 255, 136, 0.4)' }}
                >
                  <GraduationCap className="w-10 h-10 text-green-400" />
                </motion.div>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Education
                </h2>
              </div>
              <motion.div
                className="h-1 w-32 bg-gradient-to-r from-green-400 to-cyan-400 mx-auto rounded-full mb-8"
                initial={{ width: 0 }}
                whileInView={{ width: 128 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
                style={{ boxShadow: '0 0 10px rgba(0, 255, 136, 0.5)' }}
              />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.education.map((edu, index) => {
                const colors = [
                  { accent: 'green', bg: 'from-green-500/10 to-cyan-500/10', border: 'border-green-400/50', glow: 'rgba(0, 255, 136, 0.3)', text: 'text-green-300' },
                  { accent: 'cyan', bg: 'from-cyan-500/10 to-blue-500/10', border: 'border-cyan-400/50', glow: 'rgba(0, 255, 136, 0.3)', text: 'text-cyan-300' },
                  { accent: 'blue', bg: 'from-blue-500/10 to-purple-500/10', border: 'border-blue-400/50', glow: 'rgba(0, 136, 255, 0.3)', text: 'text-blue-300' }
                ]
                const colorScheme = colors[index % colors.length]

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8, rotateX: -10 }}
                    whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    whileHover={{ scale: 1.05, rotateY: 5 }}
                    className={`group relative bg-gradient-to-br ${colorScheme.bg} border ${colorScheme.border} p-8 rounded-3xl backdrop-blur-sm overflow-hidden`}
                    style={{
                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                    }}
                  >
                    {/* Animated Background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      animate={{
                        backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />

                    {/* Animated Border */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl"
                      style={{
                        background: `conic-gradient(from 0deg, transparent, ${colorScheme.glow}, transparent)`,
                        padding: '1px'
                      }}
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    >
                      <div className="w-full h-full bg-transparent rounded-3xl" />
                    </motion.div>

                    {/* Content */}
                    <div className="relative z-10 text-center">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-current to-current/50 rounded-2xl mb-6 mx-auto"
                        style={{ boxShadow: `0 0 20px ${colorScheme.glow}` }}
                      >
                        <GraduationCap className={`w-8 h-8 text-${colorScheme.accent}-300`} />
                      </motion.div>

                      <h3 className={`text-2xl font-bold mb-4 ${colorScheme.text}`}>
                        {edu.degree}
                      </h3>
                      <div className="space-y-2 text-gray-300 font-mono">
                        <div className={`text-${colorScheme.accent}-400 font-semibold`}>
                          {edu.institution}
                        </div>
                        <div className="flex items-center justify-center gap-2">
                          <span className="text-sm">{edu.year}</span>
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className={`w-2 h-2 bg-${colorScheme.accent}-400 rounded-full`}
                            style={{ boxShadow: `0 0 8px ${colorScheme.glow}` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Floating Elements */}
                    <motion.div
                      className="absolute top-4 right-4 w-3 h-3 bg-current rounded-full opacity-20"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.5, 0.2] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    />
                    <motion.div
                      className="absolute bottom-4 left-4 w-2 h-2 bg-current rounded-full opacity-15"
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    />
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Cyberpunk Footer */}
      <footer className="py-32 relative overflow-hidden bg-gradient-to-br from-slate-950 via-gray-900 to-black">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ff88_1px,transparent_1px),linear-gradient(to_bottom,#0088ff_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        {/* Floating Orbs */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`footer-orb-${i}`}
              className="absolute w-32 h-32 rounded-full blur-3xl"
              style={{
                left: `${15 + (i * 15)}%`,
                top: `${20 + (i * 12)}%`,
                background: `linear-gradient(45deg, ${['#00ff88', '#0088ff', '#ff0080', '#8000ff', '#ffaa00'][i % 5]}, transparent)`
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.05, 0.15, 0.05],
                x: [0, Math.random() * 100 - 50, 0],
                y: [0, Math.random() * 100 - 50, 0]
              }}
              transition={{
                duration: 15 + i * 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 2
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            {/* Call to Action */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-20"
            >
              <div className="flex items-center justify-center gap-4 mb-8">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="p-4 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-400/50 rounded-2xl backdrop-blur-sm"
                  style={{ boxShadow: '0 0 25px rgba(0, 255, 136, 0.4)' }}
                >
                  <Sparkles className="w-10 h-10 text-cyan-400" />
                </motion.div>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Ready to Innovate?
                </h3>
              </div>

              <motion.div
                className="h-1 w-32 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mb-12"
                initial={{ width: 0 }}
                whileInView={{ width: 128 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
                style={{ boxShadow: '0 0 10px rgba(0, 255, 136, 0.5)' }}
              />

              <motion.p
                className="text-lg sm:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
              >
                Let's push the boundaries of technology together. Whether it's crafting cutting-edge solutions
                or exploring new possibilities, I'm ready to bring your vision to life.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 }}
              >
                {data.contact.email && (
                  <motion.a
                    href={`mailto:${data.contact.email}`}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 0 40px rgba(0, 255, 136, 0.5), 0 0 80px rgba(0, 255, 136, 0.3)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white font-bold rounded-xl shadow-2xl border border-cyan-400/50 hover:border-cyan-300 transition-all duration-300 relative overflow-hidden group"
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      <Mail className="w-5 h-5" />
                      INITIATE CONTACT
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                  </motion.a>
                )}
                {data.contact.linkedin && (
                  <motion.a
                    href={data.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 0 40px rgba(0, 136, 255, 0.5), 0 0 80px rgba(0, 136, 255, 0.3)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-transparent border-2 border-blue-400/50 text-blue-300 font-bold rounded-xl hover:bg-blue-500/10 transition-all duration-300 relative overflow-hidden group"
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      <Linkedin className="w-5 h-5" />
                      CONNECT
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                  </motion.a>
                )}
              </motion.div>
            </motion.div>

            {/* Social Links Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.1 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 mb-16 max-w-2xl mx-auto"
            >
              {[
                { href: data.contact.email, icon: Mail, color: 'hover:text-cyan-400', glow: 'hover:shadow-cyan-400/50' },
                { href: data.contact.phone, icon: Phone, color: 'hover:text-blue-400', glow: 'hover:shadow-blue-400/50' },
                { href: data.contact.website, icon: Globe, color: 'hover:text-purple-400', glow: 'hover:shadow-purple-400/50' },
                { href: data.contact.github, icon: Github, color: 'hover:text-green-400', glow: 'hover:shadow-green-400/50' },
                { href: data.contact.linkedin, icon: Linkedin, color: 'hover:text-pink-400', glow: 'hover:shadow-pink-400/50' }
              ].filter(item => item.href).map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  target={item.icon !== Mail && item.icon !== Phone ? "_blank" : undefined}
                  rel={item.icon !== Mail && item.icon !== Phone ? "noopener noreferrer" : undefined}
                  whileHover={{
                    scale: 1.2,
                    y: -5,
                    boxShadow: `0 0 25px currentColor`
                  }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-6 bg-gradient-to-br from-gray-900/50 to-gray-800/50 border border-gray-700/50 rounded-2xl backdrop-blur-sm transition-all duration-300 group ${item.color} ${item.glow}`}
                  style={{
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  <item.icon className="w-8 h-8 text-gray-400 group-hover:scale-110 transition-transform mx-auto" />
                </motion.a>
              ))}
            </motion.div>

            {/* Copyright & Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.3 }}
              className="border-t border-gray-800/50 pt-12"
            >
              <div className="flex items-center justify-center gap-4 mb-6">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-8 border border-cyan-400/50 rounded-full flex items-center justify-center"
                >
                  <div className="w-3 h-3 bg-cyan-400 rounded-full" style={{ boxShadow: '0 0 10px rgba(0, 255, 136, 0.8)' }} />
                </motion.div>
                <span className="text-cyan-400 font-mono text-sm tracking-wider">
                  © {new Date().getFullYear()} {data.name}
                </span>
                <motion.div
                  animate={{ rotate: [360, 0] }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-8 border border-purple-400/50 rounded-full flex items-center justify-center"
                >
                  <div className="w-3 h-3 bg-purple-400 rounded-full" style={{ boxShadow: '0 0 10px rgba(128, 0, 255, 0.8)' }} />
                </motion.div>
              </div>

              <motion.div
                className="flex items-center justify-center gap-2 text-xs text-gray-500 font-mono"
                whileHover={{ scale: 1.05 }}
              >
                <span>Powered by</span>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex items-center gap-1"
                >
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" style={{ boxShadow: '0 0 8px rgba(0, 255, 136, 0.8)' }} />
                  <span className="text-cyan-400">AI</span>
                </motion.div>
                <span>&</span>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  className="flex items-center gap-1"
                >
                  <div className="w-2 h-2 bg-purple-400 rounded-full" style={{ boxShadow: '0 0 8px rgba(128, 0, 255, 0.8)' }} />
                  <span className="text-purple-400">Creativity</span>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </footer>
    </div>
  )
}

