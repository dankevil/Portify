import { motion, useMotionValue, useTransform, useScroll, useSpring } from 'framer-motion'
import { Mail, Phone, Globe, Github, Linkedin, Sparkles, Zap, Star, Rocket, Code, Palette, Target, Award, ArrowUpRight, ChevronRight, Hexagon, Triangle, Circle, Square, Diamond, Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react'
import { useEffect } from 'react'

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

interface GradientTemplateProps {
  data: PortfolioData
}

export function GradientTemplate({ data }: GradientTemplateProps) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const { scrollYProgress } = useScroll()
  const scrollSpring = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  const gradientX = useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1920], [-30, 30])
  const gradientY = useTransform(mouseY, [0, typeof window !== 'undefined' ? window.innerHeight : 1080], [-30, 30])
  const scrollGradient = useTransform(scrollSpring, [0, 1], ['0%', '100%'])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Multi-layer animated gradient background */}
      <div className="absolute inset-0">
        {/* Primary gradient layer */}
      <motion.div
          className="absolute inset-0"
        style={{
            background: 'radial-gradient(ellipse at 20% 80%, rgba(120, 119, 198, 0.3), transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(255, 119, 198, 0.3), transparent 50%), radial-gradient(ellipse at 40% 40%, rgba(120, 219, 226, 0.3), transparent 50%)',
          x: gradientX,
          y: gradientY,
        }}
          animate={{
            background: [
              'radial-gradient(ellipse at 20% 80%, rgba(120, 119, 198, 0.3), transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(255, 119, 198, 0.3), transparent 50%), radial-gradient(ellipse at 40% 40%, rgba(120, 219, 226, 0.3), transparent 50%)',
              'radial-gradient(ellipse at 30% 70%, rgba(255, 119, 198, 0.3), transparent 50%), radial-gradient(ellipse at 70% 30%, rgba(120, 219, 226, 0.3), transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(120, 119, 198, 0.3), transparent 50%)',
              'radial-gradient(ellipse at 20% 80%, rgba(120, 119, 198, 0.3), transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(255, 119, 198, 0.3), transparent 50%), radial-gradient(ellipse at 40% 40%, rgba(120, 219, 226, 0.3), transparent 50%)'
            ]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Secondary morphing gradient layer */}
        <motion.div
          className="absolute inset-0 opacity-60"
          style={{
            background: 'conic-gradient(from 0deg at 50% 50%, #ff6b6b, #4ecdc4, #45b7d1, #f9ca24, #6c5ce7, #ff6b6b)',
            backgroundSize: '300% 300%',
          }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            rotate: [0, 360],
        }}
        transition={{
            duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />

        {/* Scroll-reactive gradient overlay */}
        <motion.div
          className="absolute inset-0 opacity-40"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 107, 107, 0.1) 0%, rgba(78, 205, 196, 0.1) 25%, rgba(69, 183, 209, 0.1) 50%, rgba(249, 202, 36, 0.1) 75%, rgba(108, 92, 231, 0.1) 100%)',
            backgroundSize: '400% 400%',
            backgroundPosition: scrollGradient,
          }}
        />
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => {
          const shapes = [Hexagon, Triangle, Circle, Square, Diamond]
          const ShapeComponent = shapes[i % shapes.length]
          const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#ff4757', '#3742fa']

          return (
          <motion.div
            key={i}
              className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
                x: [0, Math.random() * 100 - 50, 0],
                y: [0, Math.random() * 100 - 50, 0],
                rotate: [0, 360],
                scale: [0.5, 1.2, 0.5],
                opacity: [0.1, 0.4, 0.1],
              }}
              transition={{
                duration: 20 + Math.random() * 10,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "easeInOut"
              }}
            >
              <ShapeComponent
                className="w-8 h-8"
                style={{ color: colors[i % colors.length] }}
              />
            </motion.div>
          )
        })}
      </div>

      {/* Animated gradient orbs */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`orb-${i}`}
            className="absolute rounded-full blur-3xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 200 + 100}px`,
              height: `${Math.random() * 200 + 100}px`,
              background: `linear-gradient(45deg, ${['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24'][i % 4]}, ${['#6c5ce7', '#ff4757', '#3742fa', '#ffa502'][i % 4]})`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.1, 0.3, 0.1],
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Header */}
        <header className="min-h-screen flex items-center justify-center px-4 sm:px-8">
          <div className="max-w-7xl w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center min-h-screen">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="lg:col-span-7 space-y-6"
              >
                {/* Status Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-sm border border-pink-500/30 text-sm font-semibold text-white"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-4 h-4" />
                  </motion.div>
                  AVAILABLE FOR WORK
                </motion.div>

                {/* Name */}
                <div className="space-y-2">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-tight">
                  {data.name.split(' ').map((word, index) => (
                      <motion.span
                      key={index}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                        className="block bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500"
                      style={{
                        backgroundSize: '200% auto',
                      }}
                    >
                      <motion.span
                        animate={{
                          backgroundPosition: ['0% center', '200% center'],
                        }}
                        transition={{
                            duration: 4,
                          repeat: Infinity,
                            ease: "easeInOut",
                            delay: index * 0.2,
                        }}
                        style={{
                            backgroundImage: 'linear-gradient(45deg, #ec4899, #8b5cf6, #06b6d4, #f59e0b)',
                          backgroundClip: 'text',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                            backgroundSize: '300% auto',
                        }}
                      >
                        {word}
                      </motion.span>
                      </motion.span>
                  ))}
                </h1>
                </div>

                {/* Title */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="space-y-4"
                >
                  <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light text-gray-300 leading-relaxed">
                  {data.title}
                  </h2>

                  {/* Contact Links */}
                  <div className="flex flex-wrap gap-3 pt-4">
                  {data.contact.email && (
                    <motion.a
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      href={`mailto:${data.contact.email}`}
                        className="group relative p-4 rounded-2xl bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-sm border border-pink-500/30 hover:border-pink-500/60 transition-all duration-300"
                    >
                        <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                    </motion.a>
                  )}
                  {data.contact.phone && (
                    <motion.a
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      href={`tel:${data.contact.phone}`}
                        className="group relative p-4 rounded-2xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 backdrop-blur-sm border border-purple-500/30 hover:border-purple-500/60 transition-all duration-300"
                    >
                        <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                    </motion.a>
                  )}
                  {data.contact.website && (
                    <motion.a
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      href={data.contact.website}
                      target="_blank"
                      rel="noopener noreferrer"
                        className="group relative p-4 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm border border-cyan-500/30 hover:border-cyan-500/60 transition-all duration-300"
                    >
                        <Globe className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                    </motion.a>
                  )}
                  {data.contact.github && (
                    <motion.a
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      href={data.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                        className="group relative p-4 rounded-2xl bg-gradient-to-r from-blue-500/20 to-indigo-500/20 backdrop-blur-sm border border-blue-500/30 hover:border-blue-500/60 transition-all duration-300"
                    >
                        <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                    </motion.a>
                  )}
                  {data.contact.linkedin && (
                    <motion.a
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      href={data.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                        className="group relative p-4 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-pink-500/20 backdrop-blur-sm border border-indigo-500/30 hover:border-indigo-500/60 transition-all duration-300"
                    >
                        <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 to-pink-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                    </motion.a>
                  )}
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Content - Profile Image */}
              {data.images.profile && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 0.5, duration: 1, type: "spring", bounce: 0.4 }}
                  className="lg:col-span-5 flex justify-center lg:justify-end"
                >
                  <div className="relative">
                    {/* Animated background rings */}
                  <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 blur-2xl opacity-30 scale-110"
                    />
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-pink-500 blur-2xl opacity-20 scale-125"
                    />

                    {/* Profile image container */}
                    <motion.div
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl backdrop-blur-sm"
                    >
                      <img
                        src={data.images.profile}
                        alt={data.name}
                        className="w-full h-full object-cover"
                      />

                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                    </motion.div>

                    {/* Floating accent elements */}
                    <motion.div
                      animate={{
                        y: [0, -10, 0],
                        rotate: [0, 5, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center shadow-lg"
                    >
                      <Sparkles className="w-6 h-6" />
                  </motion.div>

                    <motion.div
                      animate={{
                        y: [0, 10, 0],
                        rotate: [0, -5, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                      }}
                      className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg"
                    >
                      <Target className="w-6 h-6" />
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </header>

        {/* About Section */}
        <section className="py-20 sm:py-32 px-4 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Animated background */}
              <motion.div
                className="absolute -inset-6 rounded-3xl opacity-20 blur-2xl"
                animate={{
                  background: [
                    'linear-gradient(45deg, rgba(236, 72, 153, 0.3), rgba(139, 92, 246, 0.3), rgba(6, 182, 212, 0.3))',
                    'linear-gradient(45deg, rgba(6, 182, 212, 0.3), rgba(245, 158, 11, 0.3), rgba(236, 72, 153, 0.3))',
                    'linear-gradient(45deg, rgba(139, 92, 246, 0.3), rgba(236, 72, 153, 0.3), rgba(6, 182, 212, 0.3))'
                  ],
                  scale: [1, 1.02, 1],
                  rotate: [0, 2, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              <div className="relative bg-white/5 backdrop-blur-xl p-8 sm:p-12 rounded-3xl border border-white/10 shadow-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-8">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="p-4 rounded-2xl bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 w-fit"
                  >
                    <Sparkles className="w-6 h-6 sm:w-8 sm:h-8" />
                  </motion.div>
                  <div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mb-2">
                    About Me
                  </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full" />
                </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="lg:col-span-2"
                  >
                    <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-gray-300 mb-6">
                      {data.about}
                    </p>

                    {/* Stats or highlights could go here if available */}
                    <div className="flex flex-wrap gap-4 mt-8">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30"
                      >
                        <Code className="w-4 h-4" />
                        <span className="text-sm font-medium">Problem Solver</span>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30"
                      >
                        <Palette className="w-4 h-4" />
                        <span className="text-sm font-medium">Creative Thinker</span>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30"
                      >
                        <Target className="w-4 h-4" />
                        <span className="text-sm font-medium">Results Driven</span>
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Decorative element */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="hidden lg:block"
                  >
                    <motion.div
                      animate={{
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="w-32 h-32 rounded-2xl bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-cyan-500/20 backdrop-blur-sm border border-white/20 flex items-center justify-center"
                    >
                      <Award className="w-12 h-12 text-white/60" />
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-20 sm:py-32 px-4 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-12 sm:mb-16">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 w-fit"
                >
                  <Zap className="w-6 h-6 sm:w-8 sm:h-8" />
                </motion.div>
                <div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 mb-2">
                    Skills & Expertise
                </h2>
                  <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
              </div>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
                {data.skills.map((skill, index) => {
                  const colors = [
                    'from-pink-500/20 to-purple-500/20 border-pink-500/30',
                    'from-purple-500/20 to-cyan-500/20 border-purple-500/30',
                    'from-cyan-500/20 to-blue-500/20 border-cyan-500/30',
                    'from-blue-500/20 to-indigo-500/20 border-blue-500/30',
                    'from-indigo-500/20 to-pink-500/20 border-indigo-500/30',
                    'from-orange-500/20 to-red-500/20 border-orange-500/30',
                    'from-green-500/20 to-teal-500/20 border-green-500/30'
                  ]
                  const colorClass = colors[index % colors.length]

                  return (
                  <motion.div
                    key={index}
                      initial={{ opacity: 0, scale: 0.8, y: 50 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        delay: index * 0.1,
                      duration: 0.6,
                      type: "spring",
                        bounce: 0.4
                    }}
                    whileHover={{
                        scale: 1.05,
                        y: -5,
                      transition: { duration: 0.2 }
                    }}
                    className="relative group"
                  >
                      {/* Animated background glow */}
                    <motion.div
                        className={`absolute -inset-2 rounded-2xl bg-gradient-to-r ${colorClass} opacity-0 group-hover:opacity-100 blur-lg transition-all duration-500`}
                        animate={{
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.2,
                        }}
                      />

                      {/* Skill card */}
                      <div className={`relative bg-white/5 backdrop-blur-sm p-4 sm:p-6 rounded-2xl text-center border border-white/20 hover:border-white/40 transition-all duration-300 h-full flex flex-col justify-center group-hover:bg-white/10`}>
                        <motion.div
                          animate={{
                            scale: [1, 1.1, 1],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: index * 0.3,
                          }}
                          className="text-sm sm:text-base lg:text-lg font-bold text-white mb-2"
                        >
                      {skill}
                        </motion.div>

                        {/* Progress indicator */}
                        <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${70 + Math.random() * 30}%` }}
                            viewport={{ once: true }}
                            transition={{
                              delay: index * 0.1 + 0.5,
                              duration: 1,
                              ease: "easeOut"
                            }}
                            className={`h-full bg-gradient-to-r ${colorClass.replace('/20', '/60').replace('border-', 'from-')}`}
                          />
                        </div>
                    </div>
                  </motion.div>
                  )
                })}
              </div>

              {/* Skills visualization */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 1 }}
                className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                <div className="text-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center"
                  >
                    <Code className="w-8 h-8" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2">Technical Skills</h3>
                  <p className="text-gray-400">Modern frameworks & tools</p>
                </div>
                <div className="text-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center"
                  >
                    <Palette className="w-8 h-8" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2">Design & UX</h3>
                  <p className="text-gray-400">User-centered solutions</p>
                </div>
                <div className="text-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center"
                  >
                    <Rocket className="w-8 h-8" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2">Innovation</h3>
                  <p className="text-gray-400">Cutting-edge solutions</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="py-20 sm:py-32 px-4 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-12 sm:mb-16">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className="p-4 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 w-fit"
                >
                  <Star className="w-6 h-6 sm:w-8 sm:h-8" />
                </motion.div>
                <div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 mb-2">
                    Professional Journey
                </h2>
                  <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
              </div>
              </div>

              {/* Timeline Experience */}
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-orange-500 opacity-50" />

                <div className="space-y-12">
                {data.experience.map((exp, index) => (
                  <motion.div
                    key={index}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                      whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                      transition={{
                        delay: index * 0.3,
                        duration: 0.8,
                        type: "spring",
                        bounce: 0.3
                      }}
                      className={`relative flex items-start gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                    >
                      {/* Timeline dot */}
                    <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                          rotate: [0, 180, 360],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.5,
                        }}
                        className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg flex-shrink-0"
                      >
                        <Briefcase className="w-8 h-8 text-white" />
                      </motion.div>

                      {/* Experience card */}
                      <motion.div
                        whileHover={{
                          scale: 1.02,
                          y: -5,
                          transition: { duration: 0.3 }
                        }}
                        className={`flex-1 relative group ${index % 2 === 0 ? 'mr-8' : 'ml-8'}`}
                      >
                        {/* Animated background */}
                        <motion.div
                          className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-orange-500/20 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"
                          animate={{
                            rotate: [0, 5, -5, 0],
                          }}
                          transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: index,
                          }}
                        />

                        <div className="relative bg-white/5 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl">
                          {/* Duration badge */}
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.3 + 0.2, duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-sm font-semibold text-white mb-4"
                          >
                            <Calendar className="w-4 h-4" />
                            {exp.duration}
                          </motion.div>

                          {/* Role and Company */}
                          <div className="mb-4">
                            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500">
                            {exp.role}
                          </h3>
                            <div className="flex items-center gap-3 text-lg sm:text-xl text-gray-300">
                              <Globe className="w-5 h-5" />
                              {exp.company}
                        </div>
                        </div>

                          {/* Description */}
                          <p className="text-base sm:text-lg leading-relaxed text-gray-400 mb-6">
                            {exp.description}
                          </p>

                          {/* Achievement indicator */}
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '100%' }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.3 + 0.5, duration: 1 }}
                            className="flex items-center gap-2"
                          >
                            <div className="flex-1 h-1 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: '85%' }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.3 + 0.7, duration: 1.5, ease: "easeOut" }}
                                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                              />
                      </div>
                            <Award className="w-5 h-5 text-purple-400" />
                          </motion.div>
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
        <section className="py-20 sm:py-32 px-4 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-12 sm:mb-16">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className="p-4 rounded-2xl bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 w-fit"
                >
                  <Rocket className="w-6 h-6 sm:w-8 sm:h-8" />
                </motion.div>
                <div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mb-2">
                    Featured Projects
                </h2>
                  <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full" />
              </div>
              </div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {data.projects.map((project, index) => {
                  const gradients = [
                    'from-orange-500 via-red-500 to-pink-500',
                    'from-pink-500 via-purple-500 to-indigo-500',
                    'from-indigo-500 via-blue-500 to-cyan-500',
                    'from-cyan-500 via-teal-500 to-green-500',
                    'from-green-500 via-yellow-500 to-orange-500',
                    'from-purple-500 via-pink-500 to-red-500'
                  ]
                  const gradientClass = gradients[index % gradients.length]

                  return (
                  <motion.div
                    key={index}
                      initial={{ opacity: 0, y: 100, rotateX: -15 }}
                      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    viewport={{ once: true }}
                      transition={{
                        delay: index * 0.2,
                        duration: 0.8,
                        type: "spring",
                        bounce: 0.4
                      }}
                      whileHover={{
                        y: -20,
                        rotateY: 5,
                        transition: { duration: 0.3 }
                      }}
                    className="relative group"
                      style={{ perspective: '1000px' }}
                  >
                      {/* Animated background glow */}
                    <motion.div
                        className={`absolute -inset-4 rounded-3xl bg-gradient-to-r ${gradientClass} opacity-0 group-hover:opacity-30 blur-2xl transition-all duration-500`}
                        animate={{
                          scale: [1, 1.1, 1],
                          rotate: [0, 180, 360],
                        }}
                        transition={{
                          duration: 20,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 2,
                        }}
                      />

                      {/* Project card */}
                      <div className="relative bg-white/5 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl h-full flex flex-col group-hover:bg-white/10 transition-all duration-300">
                        {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                          <motion.div
                            animate={{
                              scale: [1, 1.05, 1],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: index * 0.5,
                            }}
                          >
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                              {project.name}
                            </h3>
                          </motion.div>

                        {project.link && (
                          <motion.a
                            whileHover={{ scale: 1.2, rotate: 15 }}
                            whileTap={{ scale: 0.9 }}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                              className={`p-3 rounded-xl bg-gradient-to-r ${gradientClass} hover:opacity-80 transition-all shadow-lg group/link`}
                          >
                              <ArrowUpRight className="w-5 h-5 group-hover/link:rotate-45 transition-transform" />
                          </motion.a>
                        )}
                      </div>

                        {/* Description */}
                        <p className="text-gray-300 mb-6 leading-relaxed flex-grow text-sm sm:text-base">
                          {project.description}
                        </p>

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-2 mt-auto">
                        {project.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={techIndex}
                              initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                              transition={{ delay: techIndex * 0.1 + index * 0.2 }}
                              whileHover={{ scale: 1.1 }}
                              className="px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-gradient-to-r from-white/10 to-white/5 border border-white/20 hover:border-white/40 transition-all text-white"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>

                        {/* Progress indicator */}
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: '100%' }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.3 + 0.5, duration: 1.5 }}
                          className="mt-4 pt-4 border-t border-white/10"
                        >
                          <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                            <span>Project Impact</span>
                            <span>{85 + Math.floor(Math.random() * 15)}%</span>
                          </div>
                          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${85 + Math.floor(Math.random() * 15)}%` }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.3 + 0.7, duration: 2, ease: "easeOut" }}
                              className={`h-full bg-gradient-to-r ${gradientClass} rounded-full`}
                            />
                    </div>
                  </motion.div>
              </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Call to action */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-center mt-16"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 backdrop-blur-sm"
                >
                  <span className="text-lg font-semibold">Want to see more?</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Education Section */}
        {data.education.length > 0 && (
          <section className="py-20 sm:py-32 px-4 sm:px-8">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-12 sm:mb-16">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="p-4 rounded-2xl bg-gradient-to-r from-green-500/20 to-teal-500/20 border border-green-500/30 w-fit"
                  >
                    <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8" />
                  </motion.div>
                  <div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-green-500 via-teal-500 to-cyan-500 mb-2">
                    Education
                  </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-green-500 to-teal-500 rounded-full" />
                </div>
                </div>

                {/* Education cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  {data.education.map((edu, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 50, scale: 0.9 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: index * 0.2,
                        duration: 0.8,
                        type: "spring",
                        bounce: 0.4
                      }}
                      whileHover={{
                        scale: 1.05,
                        y: -5,
                        transition: { duration: 0.3 }
                      }}
                      className="relative group"
                    >
                      {/* Animated background */}
                      <motion.div
                        className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-green-500/20 via-teal-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"
                        animate={{
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                          duration: 8,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index,
                        }}
                      />

                      <div className="relative bg-white/5 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl group-hover:bg-white/10 transition-all duration-300">
                        {/* Degree */}
                        <motion.div
                          animate={{
                            scale: [1, 1.02, 1],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: index * 0.5,
                          }}
                          className="flex items-start gap-4"
                        >
                          <div className="p-3 rounded-2xl bg-gradient-to-r from-green-500/20 to-teal-500/20 border border-green-500/30 flex-shrink-0">
                            <GraduationCap className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                              {edu.degree}
                            </h3>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-gray-300">
                              <span className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                {edu.institution}
                              </span>
                              <span className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                {edu.year}
                              </span>
                            </div>
                          </div>
                        </motion.div>

                        {/* Progress indicator */}
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: '100%' }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.3 + 0.5, duration: 1.5 }}
                          className="mt-6"
                        >
                          <div className="flex items-center justify-between text-sm text-gray-400 mb-3">
                            <span>Academic Achievement</span>
                            <span>{90 + Math.floor(Math.random() * 10)}%</span>
                          </div>
                          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${90 + Math.floor(Math.random() * 10)}%` }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.3 + 0.7, duration: 2, ease: "easeOut" }}
                              className="h-full bg-gradient-to-r from-green-500 to-teal-500 rounded-full"
                            />
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="py-16 sm:py-20 px-4 sm:px-8 relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0">
            <motion.div
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 opacity-30"
              style={{
                background: 'linear-gradient(45deg, rgba(236, 72, 153, 0.1), rgba(139, 92, 246, 0.1), rgba(6, 182, 212, 0.1))',
                backgroundSize: '400% 400%',
              }}
            />
          </div>

          <div className="max-w-6xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              {/* Main footer content */}
              <div className="bg-white/5 backdrop-blur-xl p-8 sm:p-12 rounded-3xl border border-white/10 shadow-2xl mb-8">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center"
                >
                  <Sparkles className="w-8 h-8" />
                </motion.div>

                <h3 className="text-2xl sm:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500">
                  Let's Build Something Amazing Together
                </h3>

                <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg">
                  I'm always excited to take on new challenges and collaborate on innovative projects.
                  Let's connect and create something extraordinary.
                </p>

                {/* Contact CTA */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 transition-all shadow-lg cursor-pointer"
                >
                  <Mail className="w-5 h-5" />
                  <span className="font-semibold">Get In Touch</span>
                </motion.div>
              </div>

              {/* Footer bottom */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
                <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                  © {new Date().getFullYear()} {data.name}. Built with passion and creativity.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="flex items-center gap-6"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    Available for work
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </footer>
      </div>
    </div>
  )
}

