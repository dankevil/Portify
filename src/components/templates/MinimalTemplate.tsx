import { motion, useMotionValue } from 'framer-motion'
import { Mail, Phone, Globe, Github, Linkedin, User, Code2, Briefcase, Rocket, GraduationCap, Sparkles, ChevronDown, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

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

interface MinimalTemplateProps {
  data: PortfolioData
}

// Subtle background pattern component
const BackgroundPattern = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Subtle geometric pattern */}
    <div className="absolute inset-0 opacity-[0.02]">
      <div
        className="w-full h-full"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, #3b82f6 2px, transparent 2px),
            radial-gradient(circle at 75% 75%, #8b5cf6 2px, transparent 2px),
            radial-gradient(circle at 75% 25%, #06b6d4 2px, transparent 2px),
            radial-gradient(circle at 25% 75%, #10b981 2px, transparent 2px)
          `,
          backgroundSize: '80px 80px'
        }}
      />
    </div>

    {/* Floating accent elements */}
    {Array.from({ length: 6 }).map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
        style={{
          top: `${20 + Math.random() * 60}%`,
          left: `${10 + Math.random() * 80}%`,
        }}
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 0.8, 0.3],
          scale: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 4 + Math.random() * 3,
          repeat: Infinity,
          delay: Math.random() * 2,
          ease: "easeInOut"
        }}
      />
    ))}
  </div>
)

// Scroll to top button component
const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: isVisible ? 1 : 0,
        scale: isVisible ? 1 : 0
      }}
      transition={{ duration: 0.3 }}
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-50 p-4 bg-white/80 backdrop-blur-lg border border-gray-200 rounded-full shadow-lg hover:shadow-xl transition-all group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <ChevronDown className="w-5 h-5 text-gray-600 group-hover:text-gray-900 transition-colors transform rotate-[-90deg]" />
    </motion.button>
  )
}

export function MinimalTemplate({ data }: MinimalTemplateProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 text-gray-900 relative overflow-x-hidden">
      <BackgroundPattern />
      <ScrollToTopButton />
      {/* Header */}
      <header className="relative py-24 px-8 md:py-32 overflow-hidden">
        {/* Subtle animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-40 blur-3xl"
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full opacity-30 blur-2xl"
            animate={{
              x: [0, -25, 0],
              y: [0, 15, 0],
              scale: [1, 0.9, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {data.images.profile && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
                className="relative group"
              >
                {/* Enhanced glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-400 to-cyan-400 rounded-full blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-300 to-purple-300 rounded-full blur-lg opacity-10 animate-pulse"></div>

                <div className="relative">
                  <img
                    src={data.images.profile}
                    alt={data.name}
                    className="w-48 h-48 md:w-56 md:h-56 object-cover rounded-full border-4 border-white shadow-2xl group-hover:shadow-3xl transition-shadow duration-500"
                  />
                  {/* Subtle inner glow */}
                  <div className="absolute inset-2 rounded-full bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </motion.div>
            )}

            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-6"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 rounded-full mb-4">
                  <Sparkles className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-medium text-blue-700">Welcome to my portfolio</span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent leading-tight"
              >
                {data.name}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-600 mb-8 font-medium leading-relaxed"
              >
                {data.title}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex justify-center lg:justify-start gap-4"
              >
                {data.contact.email && (
                  <motion.a
                    href={`mailto:${data.contact.email}`}
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-4 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl group"
                  >
                    <Mail className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors" />
                  </motion.a>
                )}
                {data.contact.phone && (
                  <motion.a
                    href={`tel:${data.contact.phone}`}
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-4 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all shadow-lg hover:shadow-xl group"
                  >
                    <Phone className="w-5 h-5 text-gray-600 group-hover:text-green-600 transition-colors" />
                  </motion.a>
                )}
                {data.contact.website && (
                  <motion.a
                    href={data.contact.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-4 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 transition-all shadow-lg hover:shadow-xl group"
                  >
                    <Globe className="w-5 h-5 text-gray-600 group-hover:text-purple-600 transition-colors" />
                  </motion.a>
                )}
                {data.contact.github && (
                  <motion.a
                    href={data.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-4 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl group"
                  >
                    <Github className="w-5 h-5 text-gray-600 group-hover:text-gray-800 transition-colors" />
                  </motion.a>
                )}
                {data.contact.linkedin && (
                  <motion.a
                    href={data.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-4 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl group"
                  >
                    <Linkedin className="w-5 h-5 text-gray-600 group-hover:text-blue-700 transition-colors" />
                  </motion.a>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </header>

      {/* About */}
      <section className="py-20 md:py-32 px-8 relative">
        {/* Section background with subtle pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 via-transparent to-purple-50/50"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/60 backdrop-blur-sm border border-gray-200 rounded-full mb-8 shadow-sm">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full">
                <User className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-semibold tracking-wide text-gray-700">ABOUT ME</h2>
            </div>
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-blue-300 to-transparent mx-auto"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white/70 backdrop-blur-sm border border-gray-200 rounded-2xl p-8 md:p-12 shadow-xl"
          >
            <div className="flex items-start gap-6">
              <div className="hidden md:block w-1 bg-gradient-to-b from-blue-400 via-purple-400 to-cyan-400 rounded-full flex-shrink-0"></div>
              <div className="flex-1">
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="text-lg md:text-xl leading-relaxed text-gray-700 font-medium"
                >
                  {data.about}
                </motion.p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-20 md:py-32 px-8 bg-gradient-to-br from-white via-gray-50 to-blue-50/30 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/60 backdrop-blur-sm border border-gray-200 rounded-full mb-8 shadow-sm">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-semibold tracking-wide text-gray-700">SKILLS & EXPERTISE</h2>
            </div>
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-purple-300 to-transparent mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {data.skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                  type: "spring",
                  stiffness: 100,
                  damping: 15
                }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  transition: { type: "spring", stiffness: 400, damping: 25 }
                }}
                className="group relative"
              >
                <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 md:p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-purple-200">
                  {/* Gradient accent line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 rounded-t-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="text-center">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mx-auto mb-3 opacity-60 group-hover:opacity-100 transition-opacity"></div>
                    <span className="text-sm md:text-base font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                      {skill}
                    </span>
                  </div>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Decorative elements */}
          <div className="absolute top-20 right-10 w-20 h-20 border border-purple-200 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 left-10 w-16 h-16 border border-blue-200 rounded-full opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-20 md:py-32 px-8 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-50/30 to-transparent"></div>

        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/60 backdrop-blur-sm border border-gray-200 rounded-full mb-8 shadow-sm">
              <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-semibold tracking-wide text-gray-700">PROFESSIONAL EXPERIENCE</h2>
            </div>
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-cyan-300 to-transparent mx-auto"></div>
          </motion.div>

          {/* Timeline container */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-purple-200 to-cyan-200 hidden md:block"></div>

            <div className="space-y-12 md:space-y-16">
              {data.experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.15,
                    type: "spring",
                    stiffness: 100,
                    damping: 20
                  }}
                  className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 md:left-8 top-8 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full border-4 border-white shadow-lg hidden md:block"></div>

                  {/* Content */}
                  <div className={`flex-1 ${index % 2 === 1 ? 'md:pl-12' : 'md:pl-12'}`}>
                    <motion.div
                      whileHover={{
                        scale: 1.02,
                        transition: { type: "spring", stiffness: 300, damping: 25 }
                      }}
                      className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 group"
                    >
                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                            {exp.role}
                          </h3>
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-gray-600">
                            <span className="font-medium text-purple-600">{exp.company}</span>
                            <span className="hidden sm:block text-gray-400">•</span>
                            <span className="text-sm bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                              {exp.duration}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="relative">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <p className="text-gray-700 leading-relaxed pl-6 text-base md:text-lg font-medium">
                          {exp.description}
                        </p>
                      </div>

                      {/* Hover effect overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-20 md:py-32 px-8 bg-gradient-to-br from-white via-purple-50/30 to-blue-50/50 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/60 backdrop-blur-sm border border-gray-200 rounded-full mb-8 shadow-sm">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-semibold tracking-wide text-gray-700">FEATURED PROJECTS</h2>
            </div>
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-pink-300 to-transparent mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100,
                  damping: 20
                }}
                whileHover={{
                  y: -8,
                  transition: { type: "spring", stiffness: 300, damping: 25 }
                }}
                className="group relative"
              >
                <div className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors leading-tight">
                        {project.name}
                      </h3>
                      {project.link && (
                        <motion.a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1, x: 2 }}
                          whileTap={{ scale: 0.95 }}
                          className="inline-flex items-center gap-2 text-sm text-purple-600 hover:text-purple-700 font-medium transition-colors"
                        >
                          <span>View Project</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </motion.a>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-700 leading-relaxed mb-6 flex-1 text-base font-medium">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <motion.span
                        key={techIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: (index * 0.1) + (techIndex * 0.05) }}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1.5 text-sm font-medium text-purple-700 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-full hover:border-purple-300 transition-all"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Hover effect overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-50/30 to-pink-50/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

                  {/* Gradient accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Decorative elements */}
          <div className="absolute top-10 right-10 w-24 h-24 border border-pink-200 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute bottom-10 left-10 w-32 h-32 border border-purple-200 rounded-full opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
      </section>

      {/* Education */}
      {data.education.length > 0 && (
        <section className="py-20 md:py-32 px-8 bg-gradient-to-br from-cyan-50/50 via-white to-purple-50/30 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-50/20 to-transparent"></div>

          <div className="max-w-5xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/60 backdrop-blur-sm border border-gray-200 rounded-full mb-8 shadow-sm">
                <div className="p-2 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-semibold tracking-wide text-gray-700">EDUCATION</h2>
              </div>
              <div className="h-px w-32 bg-gradient-to-r from-transparent via-teal-300 to-transparent mx-auto"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100,
                    damping: 20
                  }}
                  whileHover={{
                    scale: 1.02,
                    transition: { type: "spring", stiffness: 300, damping: 25 }
                  }}
                  className="group relative"
                >
                  <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
                    {/* Degree */}
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-cyan-600 transition-colors">
                      {edu.degree}
                    </h3>

                    {/* Institution and Year */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <span className="font-medium text-teal-600 text-lg">{edu.institution}</span>
                      <span className="text-sm bg-cyan-50 px-4 py-2 rounded-full border border-cyan-100 font-medium text-cyan-700">
                        {edu.year}
                      </span>
                    </div>

                    {/* Hover effect overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/50 to-teal-50/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

                    {/* Gradient accent */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-400 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-16 md:py-20 px-8 bg-gradient-to-r from-slate-50 via-white to-blue-50/30 border-t border-gray-200/50 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                radial-gradient(circle at 50% 50%, #3b82f6 1px, transparent 1px),
                radial-gradient(circle at 20% 80%, #8b5cf6 1px, transparent 1px),
                radial-gradient(circle at 80% 20%, #06b6d4 1px, transparent 1px)
              `,
              backgroundSize: '100px 100px'
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            {/* Main content */}
            <div className="mb-8">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-full mb-6 shadow-lg"
              >
                <Sparkles className="w-8 h-8 text-white" />
              </motion.div>

              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Let's Build Something Amazing Together
              </h3>

              <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                I'm always excited to work on innovative projects and collaborate with like-minded professionals.
                Let's connect and create something extraordinary.
              </p>
            </div>

            {/* Contact links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex justify-center gap-6 mb-8"
            >
              {data.contact.email && (
                <motion.a
                  href={`mailto:${data.contact.email}`}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl group"
                >
                  <Mail className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors" />
                </motion.a>
              )}
              {data.contact.website && (
                <motion.a
                  href={data.contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 transition-all shadow-lg hover:shadow-xl group"
                >
                  <Globe className="w-5 h-5 text-gray-600 group-hover:text-purple-600 transition-colors" />
                </motion.a>
              )}
              {data.contact.github && (
                <motion.a
                  href={data.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl group"
                >
                  <Github className="w-5 h-5 text-gray-600 group-hover:text-gray-800 transition-colors" />
                </motion.a>
              )}
              {data.contact.linkedin && (
                <motion.a
                  href={data.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl group"
                >
                  <Linkedin className="w-5 h-5 text-gray-600 group-hover:text-blue-700 transition-colors" />
                </motion.a>
              )}
            </motion.div>

            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="pt-8 border-t border-gray-200/50"
            >
              <p className="text-gray-500 text-sm font-medium">
                © {new Date().getFullYear()} {data.name}. Crafted with passion and precision.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}

