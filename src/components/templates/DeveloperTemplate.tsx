import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Play, ArrowUp, Eye, Link as LinkIcon, ChevronDown, Menu, X } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

interface PortfolioData {
  name: string
  title: string
  about: string
  skills: Array<{
    name: string
    percentage: number
    color?: string
  }>
  experience: Array<{
    role: string
    company: string
    duration: string
    description: string
  }>
  education: Array<{
    course: string
    institution: string
    duration: string
    description: string
  }>
  projects: Array<{
    name: string
    description: string
    image: string
    category: string
    technologies: string[]
    link?: string
  }>
  services: Array<{
    title: string
    description: string
    price: string
    icon: string
  }>
  team: Array<{
    name: string
    role: string
    image: string
  }>
  testimonials: Array<{
    name: string
    role: string
    company: string
    content: string
    image: string
    rating: number
  }>
  contact: {
    address: string
    phone: string
    email: string
    website: string
    linkedin: string
    github: string
    twitter: string
    facebook: string
    youtube: string
  }
  stats: {
    experience: number
    clients: number
    projects: number
  }
  images: {
    profile?: string
    about1?: string
    about2?: string
    banner?: string
  }
  template: string
  videoUrl?: string
}

interface DeveloperTemplateProps {
  data: PortfolioData
}

// Typing animation hook
const useTypingAnimation = (texts: string[], typeSpeed: number = 100, backSpeed: number = 20) => {
  const [currentText, setCurrentText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      const fullText = texts[currentIndex]

      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1))
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1))
        if (currentText === '') {
          setIsDeleting(false)
          setCurrentIndex((currentIndex + 1) % texts.length)
        }
      }
    }, isDeleting ? backSpeed : typeSpeed)

    return () => clearTimeout(timeout)
  }, [currentText, currentIndex, isDeleting, texts, typeSpeed, backSpeed])

  return currentText
}

// Counter animation hook
const useCounter = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      setCount(Math.floor(progress * end))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, end, duration])

  return { count, ref }
}

// Skill progress animation hook
const useSkillProgress = (percentage: number) => {
  const [width, setWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    const timer = setTimeout(() => {
      setWidth(percentage)
    }, 500)

    return () => clearTimeout(timer)
  }, [isInView, percentage])

  return { width, ref }
}

const DeveloperTemplate: React.FC<DeveloperTemplateProps> = ({ data }) => {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience')
  const [activeFilter, setActiveFilter] = useState('*')
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [isNavbarVisible, setIsNavbarVisible] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const typedTexts = data.title.split(', ')
  const currentTypedText = useTypingAnimation(typedTexts)

  const experienceCounter = useCounter(data.stats?.experience || 15)
  const clientsCounter = useCounter(data.stats?.clients || 1234)
  const projectsCounter = useCounter(data.stats?.projects || 1234)

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      setShowBackToTop(scrollTop > 300)
      setIsNavbarVisible(scrollTop > 300)

      // Update active section
      const sections = ['home', 'about', 'skill', 'service', 'project', 'team', 'testimonial', 'contact']
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Filter projects
  const filteredProjects = activeFilter === '*'
    ? data.projects
    : data.projects.filter(project => project.category === activeFilter)

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % data.testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [data.testimonials.length])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setIsMobileMenuOpen(false)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="font-sans text-gray-900 bg-white">
      {/* Spinner */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="fixed inset-0 z-[99999] bg-white flex items-center justify-center"
      >
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </motion.div>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: isNavbarVisible ? 0 : -100 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 bg-white shadow-lg ${isNavbarVisible ? 'flex' : 'hidden'}`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <h1 className="text-primary font-bold text-xl">ProMan</h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              <div className="flex space-x-6">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About' },
                  { id: 'skill', label: 'Skills' },
                  { id: 'service', label: 'Services' },
                  { id: 'project', label: 'Projects' },
                  { id: 'team', label: 'Team' },
                  { id: 'testimonial', label: 'Testimonial' },
                  { id: 'contact', label: 'Contact' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-3 py-2 font-semibold transition-colors ${
                      activeSection === item.id ? 'text-primary' : 'text-gray-700 hover:text-primary'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="bg-secondary px-4 py-2 rounded">
                <h1 className="text-primary font-bold m-0">ProMan</h1>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden border-t"
              >
                <div className="py-4 space-y-2">
                  {[
                    { id: 'home', label: 'Home' },
                    { id: 'about', label: 'About' },
                    { id: 'skill', label: 'Skills' },
                    { id: 'service', label: 'Services' },
                    { id: 'project', label: 'Projects' },
                    { id: 'team', label: 'Team' },
                    { id: 'testimonial', label: 'Testimonial' },
                    { id: 'contact', label: 'Contact' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`block w-full text-left px-4 py-2 font-semibold transition-colors ${
                        activeSection === item.id ? 'text-primary' : 'text-gray-700 hover:text-primary'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Header */}
      <section id="home" className="bg-light py-16 mt-0">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="py-6"
            >
              <h3 className="text-primary mb-3 text-lg font-medium">I'm</h3>
              <h1 className="text-5xl lg:text-6xl font-bold mb-3 text-gray-900">{data.name}</h1>
              <div className="flex items-center mb-8">
                <span className="text-xl mr-1">{currentTypedText}</span>
                <span className="animate-pulse">|</span>
              </div>
              <div className="flex items-center space-x-4">
                <a href="#" className="bg-primary text-white px-6 py-3 rounded font-medium hover:bg-opacity-90 transition-colors">
                  Download CV
                </a>
                {data.videoUrl && (
                  <button
                    onClick={() => setIsVideoModalOpen(true)}
                    className="flex items-center space-x-2 text-gray-700 hover:text-primary transition-colors"
                  >
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <Play size={20} className="text-white ml-1" />
                    </div>
                    <span className="font-medium">Play Video</span>
                  </button>
                )}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center"
            >
              <img
                src={data.images.profile || '/placeholder-profile.jpg'}
                alt={data.name}
                className="max-w-full h-auto rounded-lg shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
            onClick={() => setIsVideoModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-lg overflow-hidden max-w-4xl w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center p-4 border-b">
                <h3 className="text-lg font-semibold">Youtube Video</h3>
                <button
                  onClick={() => setIsVideoModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="aspect-video">
                <iframe
                  src={`${data.videoUrl}?autoplay=1&modestbranding=1&showinfo=0`}
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* About */}
      <section id="about" className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex items-start space-x-4 mb-5"
            >
              <div className="text-center flex-shrink-0">
                <div className="text-6xl font-bold text-primary mb-2" ref={experienceCounter.ref}>
                  {experienceCounter.count}
                </div>
                <h5 className="text-gray-600">Years</h5>
              </div>
              <h3 className="text-xl font-medium leading-relaxed">
                of working experience as a web designer & developer
              </h3>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="mb-4 text-gray-700">{data.about}</p>
              <div className="space-y-3 mb-6">
                <p className="flex items-center text-gray-700">
                  <span className="text-primary mr-3">✓</span>
                  Affordable Prices
                </p>
                <p className="flex items-center text-gray-700">
                  <span className="text-primary mr-3">✓</span>
                  High Quality Product
                </p>
                <p className="flex items-center text-gray-700">
                  <span className="text-primary mr-3">✓</span>
                  On Time Project Delivery
                </p>
              </div>
              <a href="#" className="bg-primary text-white px-6 py-3 rounded font-medium hover:bg-opacity-90 transition-colors inline-block">
                Read More
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 gap-4 mb-4"
            >
              <img
                src={data.images.about1 || '/placeholder-about1.jpg'}
                alt="About 1"
                className="rounded-lg shadow-md"
              />
              <img
                src={data.images.about2 || '/placeholder-about2.jpg'}
                alt="About 2"
                className="rounded-lg shadow-md"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <h5 className="border-r-2 border-gray-300 pr-3 mr-3 mb-0">Happy Clients</h5>
                <h2 className="text-primary font-bold text-2xl mb-0" ref={clientsCounter.ref}>
                  {clientsCounter.count}
                </h2>
              </div>
              <p className="text-gray-700">
                Stet no et lorem dolor et diam, amet duo ut dolore vero eos. No stet est diam amet diam ipsum clita labore dolor duo clita.
              </p>
              <div className="flex items-center justify-between">
                <h5 className="border-r-2 border-gray-300 pr-3 mr-3 mb-0">Projects Completed</h5>
                <h2 className="text-primary font-bold text-2xl mb-0" ref={projectsCounter.ref}>
                  {projectsCounter.count}
                </h2>
              </div>
              <p className="text-gray-700">
                Stet no et lorem dolor et diam, amet duo ut dolore vero eos. No stet est diam amet diam ipsum clita labore dolor duo clita.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skill" className="py-16 pb-5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl font-bold mb-5">Skills & Experience</h1>
              <p className="mb-4 text-gray-700">
                Stet no et lorem dolor et diam, amet duo ut dolore vero eos. No stet est diam rebum amet diam ipsum clita dolor duo clita sit.
              </p>
              <h3 className="mb-4 text-2xl font-semibold">My Skills</h3>
              <div className="space-y-4">
                {data.skills.map((skill, index) => {
                  const { width, ref } = useSkillProgress(skill.percentage)
                  return (
                    <div key={index} className="space-y-2" ref={ref}>
                      <div className="flex justify-between">
                        <h6 className="font-semibold text-gray-800">{skill.name}</h6>
                        <h6 className="font-semibold text-gray-800">{skill.percentage}%</h6>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${width}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className={`h-2 rounded-full ${
                            skill.color === 'primary' ? 'bg-primary' :
                            skill.color === 'warning' ? 'bg-yellow-400' :
                            skill.color === 'danger' ? 'bg-red-500' :
                            skill.color === 'dark' ? 'bg-gray-800' :
                            skill.color === 'info' ? 'bg-blue-400' :
                            'bg-primary'
                          }`}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="border-2 border-primary rounded-lg p-1 mb-5">
                <div className="flex">
                  <button
                    onClick={() => setActiveTab('experience')}
                    className={`flex-1 py-3 px-4 text-lg font-medium rounded transition-colors ${
                      activeTab === 'experience'
                        ? 'bg-primary text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Experience
                  </button>
                  <button
                    onClick={() => setActiveTab('education')}
                    className={`flex-1 py-3 px-4 text-lg font-medium rounded transition-colors ${
                      activeTab === 'education'
                        ? 'bg-primary text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Education
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {activeTab === 'experience' ? (
                  <motion.div
                    key="experience"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    {data.experience.map((exp, index) => (
                      <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h5 className="font-semibold text-gray-800">{exp.role}</h5>
                          <hr className="text-primary my-2 border-primary" />
                          <p className="text-primary mb-1">{exp.duration}</p>
                          <h6 className="font-medium text-gray-600">{exp.company}</h6>
                        </div>
                        <div>
                          <p className="text-gray-700">{exp.description}</p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="education"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    {data.education.map((edu, index) => (
                      <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h5 className="font-semibold text-gray-800">{edu.course}</h5>
                          <hr className="text-primary my-2 border-primary" />
                          <p className="text-primary mb-1">{edu.duration}</p>
                          <h6 className="font-medium text-gray-600">{edu.institution}</h6>
                        </div>
                        <div>
                          <p className="text-gray-700">{edu.description}</p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="service" className="bg-light py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-5">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-4 lg:mb-0"
            >
              <h1 className="text-4xl font-bold mb-0">My Services</h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <a href="#" className="bg-primary text-white px-6 py-3 rounded font-medium hover:bg-opacity-90 transition-colors">
                Hire Me
              </a>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            {data.services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-md p-6 lg:p-8 flex flex-col sm:flex-row h-full"
              >
                <div className="bg-gray-100 rounded-lg p-4 flex-shrink-0 mb-4 sm:mb-0 sm:mr-4 flex items-center justify-center">
                  <i className={`fas fa-${service.icon} text-2xl text-gray-700`}></i>
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold mb-3">{service.title}</h4>
                  <h6 className="text-lg font-medium mb-3">
                    Start from <span className="text-primary">{service.price}</span>
                  </h6>
                  <p className="text-gray-700">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="project" className="py-6 pt-5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-5">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl font-bold mb-0">My Projects</h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap gap-2 mt-4 lg:mt-0"
            >
              {[
                { key: '*', label: 'All Projects' },
                { key: 'ui-ux', label: 'UI/UX Design' },
                { key: 'graphic', label: 'Graphic Design' }
              ].map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-4 py-2 rounded font-medium transition-colors ${
                    activeFilter === filter.key
                      ? 'bg-primary text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid lg:grid-cols-3 md:grid-cols-2 gap-4"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-lg group"
              >
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-64 object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                  <button className="w-12 h-12 bg-white bg-opacity-20 rounded border-2 border-white flex items-center justify-center text-white hover:bg-white hover:text-gray-800 transition-colors">
                    <Eye size={20} />
                  </button>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-white bg-opacity-20 rounded border-2 border-white flex items-center justify-center text-white hover:bg-white hover:text-gray-800 transition-colors"
                    >
                      <LinkIcon size={20} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-6 pb-5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-5">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl font-bold mb-0">Team Members</h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <a href="#" className="bg-primary text-white px-6 py-3 rounded font-medium hover:bg-opacity-90 transition-colors">
                Contact Us
              </a>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-3 gap-4">
            {data.team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="relative group"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full rounded-lg shadow-md transition-opacity group-hover:opacity-70"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white rounded-lg p-4 shadow-md transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-semibold text-gray-800">{member.name}</h5>
                      <span className="text-gray-600">{member.role}</span>
                    </div>
                    <ChevronDown className="text-primary w-6 h-6" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonial" className="bg-light py-5 my-5">
        <div className="container-fluid py-5">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-center mb-5"
          >
            Testimonial
          </motion.h1>

          <div className="container-fluid py-5">
            <div className="grid lg:grid-cols-4 gap-8 items-center">
              {/* Side Images */}
              <div className="hidden lg:block space-y-4">
                <motion.img
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  src={data.testimonials[(currentTestimonial + 1) % data.testimonials.length]?.image}
                  alt="Testimonial"
                  className="w-full rounded-lg shadow-md"
                />
                <motion.img
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  src={data.testimonials[(currentTestimonial + 2) % data.testimonials.length]?.image}
                  alt="Testimonial"
                  className="w-full rounded-lg shadow-md"
                />
                <motion.img
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  src={data.testimonials[(currentTestimonial + 3) % data.testimonials.length]?.image}
                  alt="Testimonial"
                  className="w-full rounded-lg shadow-md"
                />
              </div>

              {/* Main Testimonial */}
              <div className="lg:col-span-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTestimonial}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5 }}
                    className="text-center"
                  >
                    <div className="relative mb-5">
                      <img
                        src={data.testimonials[currentTestimonial]?.image}
                        alt={data.testimonials[currentTestimonial]?.name}
                        className="w-24 h-24 rounded-full border-4 border-secondary mx-auto mb-4 object-cover"
                      />
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-white text-xl">"</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-lg font-medium text-gray-700 mb-4 max-w-2xl mx-auto">
                      {data.testimonials[currentTestimonial]?.content}
                    </p>
                    <hr className="w-16 mx-auto mb-4 border-primary" />
                    <h5 className="font-semibold text-gray-800 mb-1">
                      {data.testimonials[currentTestimonial]?.name}
                    </h5>
                    <span className="text-gray-600">
                      {data.testimonials[currentTestimonial]?.role}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Images */}
              <div className="hidden lg:block space-y-4">
                <motion.img
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  src={data.testimonials[(currentTestimonial + 1) % data.testimonials.length]?.image}
                  alt="Testimonial"
                  className="w-full rounded-lg shadow-md"
                />
                <motion.img
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  src={data.testimonials[(currentTestimonial + 2) % data.testimonials.length]?.image}
                  alt="Testimonial"
                  className="w-full rounded-lg shadow-md"
                />
                <motion.img
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  src={data.testimonials[(currentTestimonial + 3) % data.testimonials.length]?.image}
                  alt="Testimonial"
                  className="w-full rounded-lg shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="pb-5">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-5">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl font-bold mb-0">Let's Work Together</h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <a href="#" className="bg-primary text-white px-6 py-3 rounded font-medium hover:bg-opacity-90 transition-colors">
                Say Hello
              </a>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-1"
            >
              <p className="mb-2 text-gray-700">My office:</p>
              <h3 className="font-bold text-xl mb-4 text-gray-900">{data.contact.address}</h3>
              <hr className="w-full border-gray-300 my-4" />

              <p className="mb-2 text-gray-700">Call me:</p>
              <h3 className="font-bold text-xl mb-4 text-gray-900">{data.contact.phone}</h3>
              <hr className="w-full border-gray-300 my-4" />

              <p className="mb-2 text-gray-700">Mail me:</p>
              <h3 className="font-bold text-xl mb-4 text-gray-900">{data.contact.email}</h3>
              <hr className="w-full border-gray-300 my-4" />

              <p className="mb-2 text-gray-700">Follow me:</p>
              <div className="flex space-x-2 mt-4">
                <a href={data.contact.twitter} className="w-12 h-12 bg-primary rounded flex items-center justify-center text-white hover:bg-opacity-90 transition-colors">
                  <span className="fab fa-twitter"></span>
                </a>
                <a href={data.contact.facebook} className="w-12 h-12 bg-primary rounded flex items-center justify-center text-white hover:bg-opacity-90 transition-colors">
                  <span className="fab fa-facebook-f"></span>
                </a>
                <a href={data.contact.youtube} className="w-12 h-12 bg-primary rounded flex items-center justify-center text-white hover:bg-opacity-90 transition-colors">
                  <span className="fab fa-youtube"></span>
                </a>
                <a href={data.contact.linkedin} className="w-12 h-12 bg-primary rounded flex items-center justify-center text-white hover:bg-opacity-90 transition-colors">
                  <span className="fab fa-linkedin-in"></span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <p className="mb-4 text-gray-700">
                The contact form is currently inactive. Get a functional and working contact form with Ajax & PHP in a few minutes. Just copy and paste the files, add a little code and you're done.{' '}
                <a href="https://htmlcodex.com/contact-form" className="text-primary hover:underline">
                  Download Now
                </a>.
              </p>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Your Name"
                    />
                  </div>
                  <div className="relative">
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Your Email"
                    />
                  </div>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Subject"
                  />
                </div>
                <div className="relative">
                  <textarea
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent h-32 resize-none"
                    placeholder="Leave a message here"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-gray-900 pt-5 px-0"
      >
        <div className="container-fluid pt-5 px-0">
          <div className="bg-gray-900">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1sen!2sbd!4v1603794290143!5m2!1sen!2sbd"
              className="w-full h-96 border-0"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-3 md:mb-0 text-center md:text-left">
              © <a className="text-secondary hover:text-primary transition-colors" href="#">Your Site Name</a>, All Right Reserved.
            </div>
            <div className="text-center md:text-right">
              Designed By <a className="text-secondary hover:text-primary transition-colors" href="https://htmlcodex.com">HTML Codex</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg hover:bg-opacity-90 transition-colors z-50"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

export default DeveloperTemplate
