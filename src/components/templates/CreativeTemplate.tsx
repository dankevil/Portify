import { motion, useScroll, useTransform } from 'framer-motion'
import {Mail, Phone, Globe, Github, Linkedin, ExternalLink, Zap, Code2, Briefcase, Rocket, GraduationCap, ChevronRight, Sparkles, Cpu, Hexagon} from 'lucide-react'
import { useRef } from 'react'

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

interface CreativeTemplateProps {
  data: PortfolioData
}

export function CreativeTemplate({ data }: CreativeTemplateProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: containerRef })
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -100])

  const GeometricPattern = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated geometric shapes */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 border-2 border-[#00f5ff]/20"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
          background: "linear-gradient(45deg, transparent, #00f5ff/10, transparent)"
        }}
      />
      <motion.div
        className="absolute top-1/4 right-20 w-24 h-24 border border-[#00ff88]/30"
        animate={{
          rotate: [360, 0],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
          background: "linear-gradient(135deg, transparent, #00ff88/10, transparent)"
        }}
      />
      <motion.div
        className="absolute bottom-1/3 left-1/4 w-20 h-20 border border-[#bd00ff]/20"
        animate={{
          rotate: [0, 180, 360],
          scale: [1, 0.8, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
          background: "linear-gradient(225deg, transparent, #bd00ff/10, transparent)"
        }}
      />
      {/* Floating particles */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-[#00f5ff]/40 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  )

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0a0a0f] text-white overflow-x-hidden">
      {/* Dynamic geometric background */}
      <GeometricPattern />

      {/* Animated gradient orbs with cyberpunk colors */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-[#00f5ff] rounded-full filter blur-3xl opacity-10"
          animate={{
            x: [0, 150, 0],
            y: [0, 80, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-[#00ff88] rounded-full filter blur-3xl opacity-10"
          animate={{
            x: [0, -120, 0],
            y: [0, -60, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-80 h-80 bg-[#bd00ff] rounded-full filter blur-3xl opacity-8"
          animate={{
            x: [-100, 100, -100],
            y: [50, -50, 50],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Header */}
      <header className="relative min-h-screen flex items-center overflow-hidden">
        {/* Cyberpunk grid overlay */}
        <div className="absolute inset-0 opacity-20">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(0, 245, 255, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 245, 255, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px'
            }}
          />
        </div>

        {data.images.banner && (
          <motion.div
            className="absolute inset-0 opacity-20"
            style={{ y: parallaxY }}
          >
            <img
              src={data.images.banner}
              alt="Banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-transparent to-[#1a1a2e] opacity-80" />
          </motion.div>
        )}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-center lg:text-left"
            >
              {/* Cyberpunk badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0, rotate: -180 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, duration: 0.8, type: "spring", bounce: 0.4 }}
                className="inline-flex items-center gap-2 mb-8 px-6 py-3 bg-gradient-to-r from-[#00f5ff]/20 to-[#00ff88]/20 border border-[#00f5ff]/50 rounded-full backdrop-blur-sm"
              >
                <Zap className="w-5 h-5 text-[#00f5ff] animate-pulse" />
                <span className="text-sm font-bold tracking-wider text-[#00f5ff] uppercase">
                  Cyber Creative
                </span>
                <Sparkles className="w-4 h-4 text-[#00ff88]" />
              </motion.div>

              {/* Animated name */}
              <div className="mb-6">
                <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-none mb-4">
                  {data.name.split(' ').map((word, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, y: 50, rotateX: -90 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      transition={{
                        delay: 0.5 + index * 0.1,
                        duration: 0.8,
                        type: "spring",
                        stiffness: 100
                      }}
                      className={`inline-block mr-2 sm:mr-4 ${
                        index % 3 === 0 ? 'text-[#00f5ff]' :
                        index % 3 === 1 ? 'text-[#00ff88]' :
                        'text-[#bd00ff]'
                      }`}
                      style={{
                        textShadow: `0 0 20px currentColor`,
                        transformStyle: "preserve-3d"
                      }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </h1>
              </div>

              {/* Animated title with glitch effect */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="mb-8"
              >
                <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-[#00ff88] tracking-wide relative">
                  {data.title}
                  <motion.div
                    className="absolute inset-0 text-[#bd00ff] opacity-0"
                    animate={{
                      opacity: [0, 0.1, 0],
                      x: [0, 2, -2, 0]
                    }}
                    transition={{
                      duration: 0.1,
                      repeat: Infinity,
                      repeatDelay: 3
                    }}
                  >
                    {data.title}
                  </motion.div>
                </h2>
              </motion.div>

              {/* Interactive contact buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8"
              >
                {[
                  { href: data.contact.email ? `mailto:${data.contact.email}` : undefined, icon: Mail, label: 'Email', color: '#00f5ff' },
                  { href: data.contact.phone ? `tel:${data.contact.phone}` : undefined, icon: Phone, label: 'Phone', color: '#00ff88' },
                  { href: data.contact.website || undefined, icon: Globe, label: 'Website', color: '#bd00ff' },
                  { href: data.contact.github || undefined, icon: Github, label: 'GitHub', color: '#00f5ff' },
                  { href: data.contact.linkedin || undefined, icon: Linkedin, label: 'LinkedIn', color: '#00ff88' }
                ].filter(item => item.href).map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.href?.startsWith('http') ? '_blank' : undefined}
                    rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{
                      delay: 1.2 + index * 0.1,
                      duration: 0.5,
                      type: "spring",
                      bounce: 0.6
                    }}
                    whileHover={{
                      scale: 1.1,
                      rotate: 5,
                      boxShadow: `0 0 20px ${item.color}40`
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative p-4 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl hover:border-white/40 transition-all duration-300"
                  >
                    <item.icon className="w-6 h-6 text-white group-hover:text-current transition-colors" style={{ color: item.color }} />
                    <motion.div
                      className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{
                        background: `linear-gradient(45deg, ${item.color}20, transparent)`,
                        boxShadow: `inset 0 0 20px ${item.color}30`
                      }}
                    />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* Enhanced profile image with 3D effects */}
            {data.images.profile && (
              <motion.div
                initial={{ opacity: 0, scale: 0.3, rotateY: -90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{
                  delay: 1.5,
                  duration: 1,
                  type: "spring",
                  stiffness: 50
                }}
                className="flex justify-center lg:justify-end"
              >
                <div className="relative">
                  {/* 3D shadow layers */}
                  <motion.div
                    className="absolute inset-0 bg-[#00f5ff] rounded-2xl blur-2xl opacity-30"
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-[#00ff88] rounded-2xl blur-xl opacity-20"
                    animate={{
                      rotate: [360, 0],
                      scale: [1.1, 1, 1.1]
                    }}
                    transition={{
                      duration: 15,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />

                  {/* Main image container */}
                  <motion.div
                    whileHover={{
                      scale: 1.05,
                      rotateY: 10,
                      rotateX: 5
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="relative transform-gpu"
                    style={{
                      perspective: "1000px",
                      transformStyle: "preserve-3d"
                    }}
                  >
                    {/* Cyberpunk border effect */}
                    <div className="absolute inset-0 rounded-2xl p-1 bg-gradient-to-r from-[#00f5ff] via-[#00ff88] to-[#bd00ff] animate-pulse">
                      <div className="w-full h-full bg-[#1a1a2e] rounded-2xl" />
                    </div>

                    <img
                      src={data.images.profile}
                      alt={data.name}
                      className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 object-cover rounded-2xl border-2 border-white/20"
                      style={{
                        filter: 'drop-shadow(0 0 20px rgba(0, 245, 255, 0.3))'
                      }}
                    />

                    {/* Floating tech elements */}
                    <motion.div
                      className="absolute -top-4 -right-4 w-12 h-12 bg-[#00f5ff]/20 border border-[#00f5ff]/50 rounded-full flex items-center justify-center backdrop-blur-sm"
                      animate={{
                        y: [0, -10, 0],
                        rotate: [0, 180, 360]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <Cpu className="w-6 h-6 text-[#00f5ff]" />
                    </motion.div>

                    <motion.div
                      className="absolute -bottom-4 -left-4 w-10 h-10 bg-[#00ff88]/20 border border-[#00ff88]/50 rounded-lg flex items-center justify-center backdrop-blur-sm"
                      animate={{
                        y: [0, 10, 0],
                        rotate: [0, -180, -360]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                      }}
                    >
                      <Hexagon className="w-5 h-5 text-[#00ff88]" />
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </header>

      {/* About */}
      <section className="py-20 sm:py-32 bg-gradient-to-br from-[#1a1a2e] via-[#0a0a0f] to-[#1a1a2e] text-white relative overflow-hidden">
        {/* Cyberpunk circuit pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 border border-[#00f5ff]/30 rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 border border-[#00ff88]/30 rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 w-32 h-32 border border-[#bd00ff]/30 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
          {/* Circuit lines */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,50 Q25,25 50,50 T100,50" stroke="#00f5ff" strokeWidth="0.2" fill="none" opacity="0.3"/>
            <path d="M0,30 Q25,55 50,30 T100,30" stroke="#00ff88" strokeWidth="0.2" fill="none" opacity="0.3"/>
            <path d="M0,70 Q25,45 50,70 T100,70" stroke="#bd00ff" strokeWidth="0.2" fill="none" opacity="0.3"/>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="p-3 bg-[#00f5ff]/20 border border-[#00f5ff]/50 rounded-full"
              >
                <Code2 className="w-8 h-8 text-[#00f5ff]" />
              </motion.div>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black bg-gradient-to-r from-[#00f5ff] via-[#00ff88] to-[#bd00ff] bg-clip-text text-transparent">
                ABOUT
              </h2>
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1 w-32 bg-gradient-to-r from-[#00f5ff] via-[#00ff88] to-[#bd00ff] mx-auto mb-12 rounded-full"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative">
              {/* Glitch text effect background */}
              <motion.div
                className="absolute inset-0 text-[#00f5ff] opacity-0 blur-sm"
                animate={{
                  opacity: [0, 0.1, 0],
                  x: [0, 2, -2, 0]
                }}
                transition={{
                  duration: 0.2,
                  repeat: Infinity,
                  repeatDelay: 5
                }}
              >
                {data.about}
              </motion.div>

              <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-center font-light text-gray-300 relative z-10">
                {data.about}
              </p>

              {/* Animated border */}
              <motion.div
                className="absolute inset-0 border border-[#00f5ff]/20 rounded-lg"
                animate={{
                  borderColor: ['rgba(0, 245, 255, 0.2)', 'rgba(0, 255, 136, 0.2)', 'rgba(189, 0, 255, 0.2)', 'rgba(0, 245, 255, 0.2)']
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-20 sm:py-32 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0a0a0f] text-white relative overflow-hidden">
        {/* Animated matrix-style background */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 grid-rows-8 gap-4 h-full">
            {Array.from({ length: 96 }).map((_, i) => (
              <motion.div
                key={i}
                className="bg-[#00f5ff]/20 rounded-sm"
                animate={{
                  opacity: [0.1, 0.5, 0.1],
                  scale: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        </div>

        {/* Floating geometric shapes */}
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 border-2 border-[#00ff88]/30"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
            x: [0, 50, 0]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-24 h-24 border border-[#bd00ff]/40"
          animate={{
            rotate: [360, 0],
            scale: [1.2, 1, 1.2],
            y: [0, -30, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            clipPath: "polygon(20% 0%, 80% 0%, 100% 50%, 80% 100%, 20% 100%, 0% 50%)"
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <motion.div
                animate={{
                  rotate: [0, 180, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="p-3 bg-[#bd00ff]/20 border border-[#bd00ff]/50 rounded-full"
              >
                <Zap className="w-8 h-8 text-[#bd00ff]" />
              </motion.div>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black bg-gradient-to-r from-[#00ff88] via-[#00f5ff] to-[#bd00ff] bg-clip-text text-transparent">
                SKILLS
              </h2>
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1 w-32 bg-gradient-to-r from-[#00ff88] to-[#00f5ff] mx-auto rounded-full"
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.3, rotateX: -90 }}
                whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{
                  scale: 1.05,
                  y: -8,
                  rotateY: 5,
                  boxShadow: "0 20px 40px rgba(0, 245, 255, 0.3)"
                }}
                className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 text-white p-6 text-center font-bold text-lg rounded-xl transform transition-all duration-500 hover:border-[#00f5ff]/50"
              >
                {/* Animated background glow */}
                <motion.div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(45deg, ${['#00f5ff', '#00ff88', '#bd00ff'][index % 3]}20, transparent)`,
                    boxShadow: `inset 0 0 30px ${['#00f5ff', '#00ff88', '#bd00ff'][index % 3]}30`
                  }}
                />

                {/* Skill text with neon effect */}
                <span className="relative z-10 text-[#00f5ff] group-hover:text-white transition-colors duration-300"
                      style={{
                        textShadow: '0 0 10px currentColor',
                        filter: 'drop-shadow(0 0 5px currentColor)'
                      }}>
                  {skill}
                </span>

                {/* Floating particles */}
                <motion.div
                  className="absolute top-2 right-2 w-1 h-1 bg-[#00ff88] rounded-full opacity-0 group-hover:opacity-100"
                  animate={{
                    y: [0, -10, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2
                  }}
                />
                <motion.div
                  className="absolute bottom-2 left-2 w-1 h-1 bg-[#bd00ff] rounded-full opacity-0 group-hover:opacity-100"
                  animate={{
                    y: [0, 10, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: index * 0.2 + 0.5
                  }}
                />

                {/* Cyberpunk border animation */}
                <motion.div
                  className="absolute inset-0 rounded-xl border border-[#00f5ff]/0 group-hover:border-[#00f5ff]/50"
                  animate={{
                    borderColor: ['rgba(0, 245, 255, 0)', 'rgba(0, 245, 255, 0.5)', 'rgba(0, 245, 255, 0)']
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-20 sm:py-32 bg-gradient-to-br from-[#1a1a2e] via-[#0a0a0f] to-[#16213e] text-white relative overflow-hidden">
        {/* Digital circuit board pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="circuit" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.5" fill="#00f5ff" opacity="0.3"/>
                <circle cx="8" cy="8" r="0.5" fill="#00ff88" opacity="0.3"/>
                <line x1="2" y1="2" x2="8" y2="8" stroke="#bd00ff" strokeWidth="0.2" opacity="0.3"/>
                <line x1="8" y1="2" x2="2" y2="8" stroke="#00f5ff" strokeWidth="0.2" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#circuit)" />
          </svg>
        </div>

        {/* Animated data streams */}
        <motion.div
          className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00f5ff] to-transparent"
          animate={{
            x: [-100, 100],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00ff88] to-transparent"
          animate={{
            x: [100, -100],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <motion.div
                animate={{
                  rotate: [0, 45, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="p-3 bg-[#00f5ff]/20 border border-[#00f5ff]/50 rounded-full"
              >
                <Briefcase className="w-8 h-8 text-[#00f5ff]" />
              </motion.div>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black bg-gradient-to-r from-[#bd00ff] via-[#00f5ff] to-[#00ff88] bg-clip-text text-transparent">
                EXPERIENCE
              </h2>
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1 w-32 bg-gradient-to-r from-[#bd00ff] to-[#00ff88] mx-auto rounded-full"
            />
          </motion.div>

          <div className="space-y-16 sm:space-y-20">
            {data.experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100, rotateY: index % 2 === 0 ? -15 : 15 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.2,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 50
                }}
                className={`flex flex-col lg:flex-row gap-8 lg:gap-12 items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Timeline connector */}
                <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#00f5ff]/50 to-transparent" />

                {/* Experience card */}
                <motion.div
                  className="lg:w-5/12 relative"
                  whileHover={{
                    scale: 1.03,
                    rotateY: index % 2 === 0 ? 2 : -2
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 p-6 sm:p-8 rounded-2xl shadow-2xl transform-gpu">
                    {/* Animated border */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-[#00f5ff] via-[#00ff88] to-[#bd00ff] p-px"
                      animate={{
                        background: [
                          "linear-gradient(0deg, #00f5ff, #00ff88, #bd00ff)",
                          "linear-gradient(120deg, #00f5ff, #00ff88, #bd00ff)",
                          "linear-gradient(240deg, #00f5ff, #00ff88, #bd00ff)",
                          "linear-gradient(360deg, #00f5ff, #00ff88, #bd00ff)"
                        ]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    >
                      <div className="w-full h-full bg-[#1a1a2e] rounded-2xl" />
                    </motion.div>

                    {/* Content */}
                    <div className="relative z-10">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 + 0.3, type: "spring", bounce: 0.6 }}
                        className="w-12 h-12 bg-gradient-to-r from-[#00f5ff] to-[#00ff88] rounded-full flex items-center justify-center mb-4"
                      >
                        <span className="text-2xl font-bold text-white">{index + 1}</span>
                      </motion.div>

                      <motion.h3
                        className="text-2xl sm:text-3xl font-bold mb-3 text-[#00f5ff]"
                        style={{ textShadow: '0 0 15px currentColor' }}
                      >
                        {exp.role}
                      </motion.h3>

                      <motion.div
                        className="text-lg sm:text-xl mb-3 text-[#00ff88] font-medium"
                      >
                        {exp.company}
                      </motion.div>

                      <motion.div
                        className="text-sm sm:text-base text-[#bd00ff] font-mono bg-[#bd00ff]/10 px-3 py-1 rounded-full inline-block"
                      >
                        {exp.duration}
                      </motion.div>
                    </div>

                    {/* Floating tech elements */}
                    <motion.div
                      className="absolute -top-2 -right-2 w-6 h-6 bg-[#00f5ff]/30 border border-[#00f5ff]/50 rounded-full flex items-center justify-center"
                      animate={{
                        rotate: [0, 360],
                        scale: [1, 1.2, 1]
                      }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <ChevronRight className="w-3 h-3 text-[#00f5ff]" />
                    </motion.div>
                  </div>
                </motion.div>

                {/* Description */}
                <motion.div
                  className="lg:w-5/12"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.4, duration: 0.6 }}
                >
                  <div className="relative">
                    <motion.div
                      className="absolute -inset-4 bg-gradient-to-r from-[#00f5ff]/10 to-[#00ff88]/10 rounded-xl blur-xl"
                      animate={{
                        scale: [1, 1.05, 1],
                        opacity: [0.3, 0.6, 0.3]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <p className="relative text-base sm:text-lg leading-relaxed text-gray-300 bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-20 sm:py-32 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0a0a0f] text-white relative overflow-hidden">
        {/* Holographic grid overlay */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(0, 245, 255, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 245, 255, 0.1) 1px, transparent 1px),
                radial-gradient(circle at 25% 25%, rgba(0, 255, 136, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 75% 75%, rgba(189, 0, 255, 0.1) 0%, transparent 50%)
              `,
              backgroundSize: '40px 40px, 40px 40px, 100% 100%, 100% 100%'
            }}
          />
        </div>

        {/* Floating data nodes */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-[#00f5ff] rounded-full opacity-60"
            style={{
              top: `${20 + Math.random() * 60}%`,
              left: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.6, 1, 0.6],
              y: [0, -20, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="p-3 bg-[#00ff88]/20 border border-[#00ff88]/50 rounded-full"
              >
                <Rocket className="w-8 h-8 text-[#00ff88]" />
              </motion.div>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black bg-gradient-to-r from-[#00ff88] via-[#00f5ff] to-[#bd00ff] bg-clip-text text-transparent">
                PROJECTS
              </h2>
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1 w-32 bg-gradient-to-r from-[#00ff88] to-[#bd00ff] mx-auto rounded-full"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {data.projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.15,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{
                  scale: 1.02,
                  y: -10,
                  rotateY: 2,
                  boxShadow: "0 25px 50px rgba(0, 245, 255, 0.2)"
                }}
                className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 text-white p-6 sm:p-8 rounded-2xl transform transition-all duration-500 hover:border-[#00f5ff]/50"
              >
                {/* Animated background glow */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${['#00f5ff', '#00ff88', '#bd00ff'][index % 3]}15, transparent)`,
                    boxShadow: `inset 0 0 40px ${['#00f5ff', '#00ff88', '#bd00ff'][index % 3]}20`
                  }}
                />

                {/* Holographic border effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border border-[#00f5ff]/0 group-hover:border-[#00f5ff]/50"
                  animate={{
                    borderColor: ['rgba(0, 245, 255, 0)', 'rgba(0, 245, 255, 0.5)', 'rgba(0, 245, 255, 0)']
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5
                  }}
                />

                {/* Header with project name and link */}
                <div className="flex items-start justify-between mb-6 relative z-10">
                  <motion.h3
                    className="text-2xl sm:text-3xl font-bold text-[#00f5ff] group-hover:text-white transition-colors duration-300"
                    style={{ textShadow: '0 0 15px currentColor' }}
                  >
                    {project.name}
                  </motion.h3>
                  {project.link && (
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, rotate: 15 }}
                      whileTap={{ scale: 0.9 }}
                      className="text-white/70 hover:text-[#00f5ff] transition-colors p-2 rounded-full hover:bg-[#00f5ff]/10"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </motion.a>
                  )}
                </div>

                {/* Project description */}
                <motion.p
                  className="text-base sm:text-lg leading-relaxed mb-8 text-gray-300 group-hover:text-gray-200 transition-colors duration-300 relative z-10"
                >
                  {project.description}
                </motion.p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-3 relative z-10">
                  {project.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={techIndex}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: index * 0.15 + techIndex * 0.1,
                        type: "spring",
                        bounce: 0.6
                      }}
                      whileHover={{
                        scale: 1.1,
                        backgroundColor: ['#00f5ff', '#00ff88', '#bd00ff'][techIndex % 3]
                      }}
                      className={`bg-gradient-to-r from-[#00f5ff]/20 to-[#00ff88]/20 text-[#00f5ff] group-hover:text-white px-4 py-2 text-sm font-bold rounded-full border border-[#00f5ff]/30 transition-all duration-300 hover:shadow-lg hover:shadow-[#00f5ff]/20`}
                      style={{
                        textShadow: '0 0 5px currentColor'
                      }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Floating tech icons */}
                <motion.div
                  className="absolute top-4 right-4 w-8 h-8 bg-[#bd00ff]/20 border border-[#bd00ff]/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Code2 className="w-4 h-4 text-[#bd00ff]" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      {data.education.length > 0 && (
        <section className="py-20 sm:py-32 bg-gradient-to-br from-[#1a1a2e] via-[#0a0a0f] to-[#16213e] text-white relative overflow-hidden">
          {/* Neural network pattern */}
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="neural" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="5" cy="5" r="1" fill="#00f5ff" opacity="0.4"/>
                  <circle cx="15" cy="15" r="1" fill="#00ff88" opacity="0.4"/>
                  <circle cx="5" cy="15" r="0.5" fill="#bd00ff" opacity="0.4"/>
                  <circle cx="15" cy="5" r="0.5" fill="#00f5ff" opacity="0.4"/>
                  <line x1="5" y1="5" x2="15" y2="15" stroke="#00f5ff" strokeWidth="0.2" opacity="0.3"/>
                  <line x1="5" y1="15" x2="15" y2="5" stroke="#00ff88" strokeWidth="0.2" opacity="0.3"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#neural)" />
            </svg>
          </div>

          {/* Floating learning particles */}
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#bd00ff] rounded-full opacity-70"
              style={{
                top: `${30 + Math.random() * 40}%`,
                left: `${15 + Math.random() * 70}%`,
              }}
              animate={{
                scale: [1, 1.8, 1],
                opacity: [0.7, 1, 0.7],
                x: [0, 30, 0],
                y: [0, -20, 0]
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut"
              }}
            />
          ))}

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <div className="flex items-center justify-center gap-4 mb-8">
                <motion.div
                  animate={{
                    rotate: [0, -10, 10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="p-3 bg-[#bd00ff]/20 border border-[#bd00ff]/50 rounded-full"
                >
                  <GraduationCap className="w-8 h-8 text-[#bd00ff]" />
                </motion.div>
                <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black bg-gradient-to-r from-[#bd00ff] via-[#00f5ff] to-[#00ff88] bg-clip-text text-transparent">
                  EDUCATION
                </h2>
              </div>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="h-1 w-32 bg-gradient-to-r from-[#bd00ff] to-[#00f5ff] mx-auto rounded-full"
              />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, rotateX: -20 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.2,
                    duration: 0.8,
                    type: "spring",
                    stiffness: 80
                  }}
                  whileHover={{
                    scale: 1.05,
                    y: -8,
                    rotateY: 5,
                    boxShadow: "0 20px 40px rgba(189, 0, 255, 0.3)"
                  }}
                  className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 p-6 sm:p-8 rounded-2xl transform transition-all duration-500 hover:border-[#bd00ff]/50"
                >
                  {/* Animated background glow */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg, #bd00ff20, transparent)`,
                      boxShadow: `inset 0 0 30px #bd00ff30`
                    }}
                  />

                  {/* Data flow border */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl border border-[#bd00ff]/0 group-hover:border-[#bd00ff]/50"
                    animate={{
                      borderColor: ['rgba(189, 0, 255, 0)', 'rgba(189, 0, 255, 0.5)', 'rgba(189, 0, 255, 0)']
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.8
                    }}
                  />

                  {/* Content */}
                  <div className="relative z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: index * 0.2 + 0.3,
                        type: "spring",
                        bounce: 0.6
                      }}
                      className="w-10 h-10 bg-gradient-to-r from-[#bd00ff] to-[#00f5ff] rounded-full flex items-center justify-center mb-4"
                    >
                      <span className="text-lg font-bold text-white">{index + 1}</span>
                    </motion.div>

                    <motion.h3
                      className="text-xl sm:text-2xl font-bold mb-3 text-[#bd00ff] group-hover:text-white transition-colors duration-300"
                      style={{ textShadow: '0 0 10px currentColor' }}
                    >
                      {edu.degree}
                    </motion.h3>

                    <motion.div
                      className="text-base sm:text-lg text-[#00f5ff] group-hover:text-[#00ff88] transition-colors duration-300 font-medium mb-2"
                    >
                      {edu.institution}
                    </motion.div>

                    <motion.div
                      className="text-sm text-[#00ff88] font-mono bg-[#00ff88]/10 px-3 py-1 rounded-full inline-block"
                    >
                      {edu.year}
                    </motion.div>
                  </div>

                  {/* Floating graduation elements */}
                  <motion.div
                    className="absolute top-4 right-4 w-6 h-6 bg-[#00f5ff]/20 border border-[#00f5ff]/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <GraduationCap className="w-3 h-3 text-[#00f5ff]" />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-16 sm:py-20 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0a0a0f] text-white relative overflow-hidden border-t border-[#00f5ff]/20">
        {/* Final cyberpunk matrix effect */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-20 grid-rows-6 gap-2 h-full">
            {Array.from({ length: 120 }).map((_, i) => (
              <motion.div
                key={i}
                className="bg-[#00f5ff]/30 rounded-sm"
                animate={{
                  opacity: [0.1, 0.8, 0.1],
                  scale: [0.3, 1, 0.3]
                }}
                transition={{
                  duration: 3 + Math.random() * 3,
                  repeat: Infinity,
                  delay: Math.random() * 4,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        </div>

        {/* Animated data streams */}
        <motion.div
          className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#00f5ff] to-transparent"
          animate={{
            x: [-200, 200],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            {/* Cyberpunk logo/initial */}
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-[#00f5ff] via-[#00ff88] to-[#bd00ff] rounded-full flex items-center justify-center border-2 border-white/20"
            >
              <span className="text-2xl font-black text-white">
                {data.name.charAt(0).toUpperCase()}
              </span>
            </motion.div>

            {/* Copyright with cyberpunk styling */}
            <motion.p
              className="text-lg sm:text-xl font-bold bg-gradient-to-r from-[#00f5ff] via-[#00ff88] to-[#bd00ff] bg-clip-text text-transparent mb-4"
              style={{ textShadow: '0 0 20px rgba(0, 245, 255, 0.5)' }}
            >
              © {new Date().getFullYear()} {data.name}. All rights reserved.
            </motion.p>

            {/* Cyberpunk tagline */}
            <motion.p
              className="text-sm text-gray-400 font-mono tracking-wider"
              animate={{
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              BUILT WITH NEURAL NETWORKS • POWERED BY CREATIVITY
            </motion.p>
          </motion.div>

          {/* Final animated border */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-px bg-gradient-to-r from-transparent via-[#00f5ff] to-transparent max-w-md mx-auto"
          />
        </div>
      </footer>
    </div>
  )
}
