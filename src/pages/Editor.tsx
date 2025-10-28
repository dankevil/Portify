import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link, useSearchParams } from 'react-router-dom'
import {Eye, Palette, Sparkles, Edit3, Image as ImageIcon, Globe, ArrowLeft, Loader2} from 'lucide-react'
import { ModernTemplate } from '../components/templates/ModernTemplate'
import { MinimalTemplate } from '../components/templates/MinimalTemplate'
import { CreativeTemplate } from '../components/templates/CreativeTemplate'
import { GlassmorphismTemplate } from '../components/templates/GlassmorphismTemplate'
import { GradientTemplate } from '../components/templates/GradientTemplate'
import { NeumorphismTemplate } from '../components/templates/NeumorphismTemplate'
import { AntuxTemplate } from '../components/templates/AntuxTemplate'
import DeveloperTemplate from '../components/templates/DeveloperTemplate'
import { FileUpload } from '../components/FileUpload'
import { lumi } from '../lib/lumi'
import { AIRewriteService } from '../utils/aiRewriteService'
import { enforceConstraints } from '../utils/contentConstraints'
import toast from 'react-hot-toast'

// Preview Renderer Component
function PreviewRenderer({ data }: { data: PortfolioData }) {
  const templates = {
    modern: ModernTemplate,
    minimal: MinimalTemplate,
    creative: CreativeTemplate,
    glassmorphism: GlassmorphismTemplate,
    gradient: GradientTemplate,
    neumorphism: NeumorphismTemplate,
    antux: AntuxTemplate,
    developer: DeveloperTemplate
  }

  const TemplateComponent = templates[data.template as keyof typeof templates] || ModernTemplate

  // Enforce constraints before rendering to prevent overflow
  const constrainedData = enforceConstraints(data, data.template || 'modern')

  return <TemplateComponent data={constrainedData} />
}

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

export function Editor() {
  const [searchParams] = useSearchParams()
  const portfolioId = searchParams.get('id')
  
  const [activeSection, setActiveSection] = useState('about')
  const [isPublishing, setIsPublishing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [aiRewriting, setAiRewriting] = useState<string | null>(null)
  const [aiService] = useState(() => new AIRewriteService(process.env.REACT_APP_GEMINI_API_KEY))
  const [portfolioData, setPortfolioData] = useState<PortfolioData>({
    name: '',
    title: '',
    about: '',
    skills: [],
    experience: [],
    projects: [],
    education: [],
    contact: {
      email: '',
      phone: '',
      website: '',
      linkedin: '',
      github: ''
    },
    images: {},
    template: 'modern'
  })

  useEffect(() => {
    loadPortfolio()
  }, [portfolioId])

  // Update sessionStorage whenever portfolio data changes for live preview
  // Also enforce constraints to prevent overflow
  useEffect(() => {
    if (portfolioData && !loading) {
      // Enforce constraints before saving/displaying
      const constrainedData = enforceConstraints(portfolioData, portfolioData.template || 'modern')
      sessionStorage.setItem('previewData', JSON.stringify(constrainedData))
    }
  }, [portfolioData, loading])

  const loadPortfolio = async () => {
    try {
      setLoading(true)

      if (portfolioId) {
        // Load from backend
        const portfolio = await lumi.api.portfolios.getById(portfolioId)

        if (portfolio.content) {
          const data = {
            name: portfolio.content.name || '',
            title: portfolio.content.title || '',
            about: portfolio.content.about || '',
            skills: portfolio.content.skills || [],
            experience: portfolio.content.experience || [],
            projects: portfolio.content.projects || [],
            education: portfolio.content.education || [],
            contact: portfolio.content.contact || {
              email: '',
              phone: '',
              website: '',
              linkedin: '',
              github: ''
            },
            images: portfolio.content.images || {},
            template: portfolio.template || 'modern',
            services: portfolio.content.services,
            testimonials: portfolio.content.testimonials,
            pricing: portfolio.content.pricing
          }
          setPortfolioData(data)
          // Save to sessionStorage for preview
          sessionStorage.setItem('previewData', JSON.stringify(data))
        }
      } else {
        // Try to load from localStorage for new portfolios
        const savedData = localStorage.getItem('portfolioData')
        if (savedData) {
          try {
            const parsed = JSON.parse(savedData)
            const data = { ...portfolioData, ...parsed }
            setPortfolioData(data)
            sessionStorage.setItem('previewData', JSON.stringify(data))
            localStorage.removeItem('portfolioData') // Clean up
          } catch (error) {
            console.error('Failed to parse saved portfolio data:', error)
          }
        }
      }
    } catch (error) {
      console.error('Load portfolio error:', error)
      toast.error('Failed to load portfolio')
    } finally {
      setLoading(false)
    }
  }

  const getAvailableSections = () => {
    const baseSections = [
      { id: 'about', label: 'ABOUT', icon: Edit3 },
      { id: 'skills', label: 'SKILLS', icon: Sparkles },
      { id: 'experience', label: 'EXPERIENCE', icon: Edit3 },
      { id: 'projects', label: 'PROJECTS', icon: Edit3 },
      { id: 'education', label: 'EDUCATION', icon: Edit3 },
      { id: 'contact', label: 'CONTACT', icon: Edit3 },
      { id: 'images', label: 'IMAGES', icon: ImageIcon },
      { id: 'template', label: 'TEMPLATE', icon: Palette }
    ]

    // Add template-specific sections
    if (portfolioData.template === 'antux') {
      baseSections.splice(6, 0, // Insert before images
        { id: 'services', label: 'SERVICES', icon: Edit3 },
        { id: 'testimonials', label: 'TESTIMONIALS', icon: Edit3 },
        { id: 'pricing', label: 'PRICING', icon: Edit3 }
      )
    }

    return baseSections
  }

  const sections = getAvailableSections()

  const templates = [
    { id: 'modern', name: 'Modern', component: ModernTemplate, description: 'Clean, professional design with bold typography' },
    { id: 'minimal', name: 'Minimal', component: MinimalTemplate, description: 'Ultra-clean layout with generous white space' },
    { id: 'creative', name: 'Creative', component: CreativeTemplate, description: 'Bold, expressive design with dynamic elements' },
    { id: 'glassmorphism', name: 'Glassmorphism', component: GlassmorphismTemplate, description: 'Frosted glass effect with depth and transparency' },
    { id: 'gradient', name: 'Gradient', component: GradientTemplate, description: 'Vibrant gradients with smooth color transitions' },
    { id: 'neumorphism', name: 'Neumorphism', component: NeumorphismTemplate, description: 'Soft shadows with tactile, 3D-like appearance' },
    { id: 'antux', name: 'Antux', component: AntuxTemplate, description: 'Dark, modern portfolio with gradient accents and animations' }
  ]

  const handleImageUpload = async (files: Array<{ fileName: string; fileUrl?: string; file: File }>, type: 'profile' | 'banner') => {
    if (files.length > 0 && files[0].fileUrl) {
      setPortfolioData(prev => ({
        ...prev,
        images: {
          ...prev.images,
          [type]: files[0].fileUrl
        }
      }))
      toast.success('Image uploaded successfully')
    }
  }

  const publishPortfolio = async () => {
    setIsPublishing(true)
    try {
      if (portfolioId) {
        // Update existing portfolio
        await lumi.api.portfolios.update(portfolioId, {
          title: `${portfolioData.name} - ${portfolioData.title}`,
          template: portfolioData.template,
          status: 'published',
          content: portfolioData
        })

        toast.success('Portfolio published successfully!')
      } else {
        // Create new portfolio
        await lumi.api.portfolios.create({
          title: `${portfolioData.name} - ${portfolioData.title}`,
          template: portfolioData.template,
          status: 'published',
          content: portfolioData
        })

        toast.success('Portfolio created and published!')
      }
    } catch (error) {
      console.error('Publishing error:', error)
      toast.error('Publishing failed')
    } finally {
      setIsPublishing(false)
    }
  }

  const rewriteSection = async (section: string) => {
    if (aiRewriting) {
      toast.error('AI rewrite already in progress')
      return
    }

    setAiRewriting(section)

    try {
      toast.loading(`AI rewriting ${section} section...`, { id: 'ai-rewrite' })

      const rewrittenData = await aiService.rewriteSection(
        section,
        portfolioData,
        'professional', // Default tone, could be made configurable
        (progress) => {
          toast.loading(`${progress.status} (${progress.progress}%)`, { id: 'ai-rewrite' })
        }
      )

      setPortfolioData(prev => ({ ...prev, ...rewrittenData }))

      toast.success(`AI rewrite completed for ${section}! ✨`, {
        id: 'ai-rewrite',
        duration: 4000
      })
    } catch (error) {
      console.error('AI rewrite error:', error)

      const errorMessage = error instanceof Error
        ? error.message
        : `Failed to rewrite ${section}. Using fallback content.`

      toast.error(errorMessage, {
        id: 'ai-rewrite',
        duration: 5000
      })
    } finally {
      setAiRewriting(null)
    }
  }

  const addExperience = () => {
    setPortfolioData(prev => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          role: 'New Position',
          company: 'Company Name',
          duration: '2023 - Present',
          description: 'Description of responsibilities and achievements.'
        }
      ]
    }))
  }

  const addProject = () => {
    setPortfolioData(prev => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          name: 'New Project',
          description: 'Project description',
          technologies: ['Technology'],
          link: ''
        }
      ]
    }))
  }

  const updateExperience = (index: number, field: string, value: string) => {
    setPortfolioData(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) => 
        i === index ? { ...exp, [field]: value } : exp
      )
    }))
  }

  const updateProject = (index: number, field: string, value: string | string[]) => {
    setPortfolioData(prev => ({
      ...prev,
      projects: prev.projects.map((proj, i) =>
        i === index ? { ...proj, [field]: value } : proj
      )
    }))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4" />
          <div className="text-lg font-medium">Loading portfolio...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-black">
        <div className="max-w-full px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Link to="/dashboard" className="flex items-center gap-2 text-sm hover:opacity-60 transition-opacity">
                <ArrowLeft className="w-4 h-4" />
                DASHBOARD
              </Link>
              <div className="text-xl font-bold">PORTFOLIO EDITOR</div>
            </div>
            <div className="flex items-center gap-4">
              <Link 
                to="/u/preview"
                className="flex items-center gap-2 text-sm hover:opacity-60 transition-opacity"
              >
                <Eye className="w-4 h-4" />
                PREVIEW
              </Link>
              <button
                onClick={publishPortfolio}
                disabled={isPublishing}
                className="bg-black text-white px-6 py-2 text-sm font-medium hover:bg-gray-800 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {isPublishing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    PUBLISHING...
                  </>
                ) : (
                  <>
                    <Globe className="w-4 h-4" />
                    PUBLISH
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-73px)]">
        {/* Sidebar */}
        <div className="w-64 border-r border-gray-200 bg-gray-50">
          <div className="p-6">
            <h3 className="text-sm font-bold text-gray-600 mb-4">EDIT SECTIONS</h3>
            <nav className="space-y-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left text-sm font-medium transition-colors ${
                    activeSection === section.id
                      ? 'bg-black text-white'
                      : 'hover:bg-gray-200'
                  }`}
                >
                  <section.icon className="w-4 h-4" />
                  {section.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Editor Content */}
        <div className="flex-1 flex">
          {/* Form Panel */}
          <div className="w-1/2 p-8 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold capitalize">{activeSection}</h2>
              {activeSection !== 'images' && activeSection !== 'template' && (
                <button
                  onClick={() => rewriteSection(activeSection)}
                  disabled={aiRewriting !== null}
                  className="flex items-center gap-2 text-sm border border-gray-300 px-4 py-2 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {aiRewriting === activeSection ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      REWRITING...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      AI REWRITE
                    </>
                  )}
                </button>
              )}
            </div>

            {/* About Section */}
            {activeSection === 'about' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-medium mb-2">NAME</label>
                  <input
                    type="text"
                    value={portfolioData.name}
                    onChange={(e) => setPortfolioData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">TITLE</label>
                  <input
                    type="text"
                    value={portfolioData.title}
                    onChange={(e) => setPortfolioData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">ABOUT</label>
                  <textarea
                    value={portfolioData.about}
                    onChange={(e) => setPortfolioData(prev => ({ ...prev, about: e.target.value }))}
                    rows={6}
                    className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                  />
                </div>
              </motion.div>
            )}

            {/* Skills Section */}
            {activeSection === 'skills' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="space-y-4">
                  <label className="block text-sm font-medium">SKILLS (one per line)</label>
                  <textarea
                    value={portfolioData.skills.join('\n')}
                    onChange={(e) => setPortfolioData(prev => ({ 
                      ...prev, 
                      skills: e.target.value.split('\n').filter(skill => skill.trim()) 
                    }))}
                    rows={8}
                    className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                    placeholder="React&#10;TypeScript&#10;Node.js"
                  />
                </div>
              </motion.div>
            )}

            {/* Experience Section */}
            {activeSection === 'experience' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {portfolioData.experience.map((exp, index) => (
                  <div key={index} className="border border-gray-200 p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">ROLE</label>
                        <input
                          type="text"
                          value={exp.role}
                          onChange={(e) => updateExperience(index, 'role', e.target.value)}
                          className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">COMPANY</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => updateExperience(index, 'company', e.target.value)}
                          className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">DURATION</label>
                      <input
                        type="text"
                        value={exp.duration}
                        onChange={(e) => updateExperience(index, 'duration', e.target.value)}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">DESCRIPTION</label>
                      <textarea
                        value={exp.description}
                        onChange={(e) => updateExperience(index, 'description', e.target.value)}
                        rows={3}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
                <button
                  onClick={addExperience}
                  className="w-full border-2 border-dashed border-gray-300 py-4 text-center text-sm text-gray-500 hover:border-gray-400 transition-colors"
                >
                  + ADD EXPERIENCE
                </button>
              </motion.div>
            )}

            {/* Projects Section */}
            {activeSection === 'projects' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {portfolioData.projects.map((project, index) => (
                  <div key={index} className="border border-gray-200 p-4">
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">PROJECT NAME</label>
                      <input
                        type="text"
                        value={project.name}
                        onChange={(e) => updateProject(index, 'name', e.target.value)}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">DESCRIPTION</label>
                      <textarea
                        value={project.description}
                        onChange={(e) => updateProject(index, 'description', e.target.value)}
                        rows={3}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">TECHNOLOGIES</label>
                      <input
                        type="text"
                        value={project.technologies.join(', ')}
                        onChange={(e) => updateProject(index, 'technologies', e.target.value.split(',').map(t => t.trim()))}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                        placeholder="React, Node.js, MongoDB"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">LINK (optional)</label>
                      <input
                        type="url"
                        value={project.link || ''}
                        onChange={(e) => updateProject(index, 'link', e.target.value)}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                        placeholder="https://example.com"
                      />
                    </div>
                  </div>
                ))}
                <button
                  onClick={addProject}
                  className="w-full border-2 border-dashed border-gray-300 py-4 text-center text-sm text-gray-500 hover:border-gray-400 transition-colors"
                >
                  + ADD PROJECT
                </button>
              </motion.div>
            )}

            {/* Education Section */}
            {activeSection === 'education' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {portfolioData.education.map((edu, index) => (
                  <div key={index} className="border border-gray-200 p-4">
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">DEGREE</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => {
                          const newEducation = [...portfolioData.education]
                          newEducation[index] = { ...edu, degree: e.target.value }
                          setPortfolioData(prev => ({ ...prev, education: newEducation }))
                        }}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">INSTITUTION</label>
                      <input
                        type="text"
                        value={edu.institution}
                        onChange={(e) => {
                          const newEducation = [...portfolioData.education]
                          newEducation[index] = { ...edu, institution: e.target.value }
                          setPortfolioData(prev => ({ ...prev, education: newEducation }))
                        }}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">YEAR</label>
                      <input
                        type="text"
                        value={edu.year}
                        onChange={(e) => {
                          const newEducation = [...portfolioData.education]
                          newEducation[index] = { ...edu, year: e.target.value }
                          setPortfolioData(prev => ({ ...prev, education: newEducation }))
                        }}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => {
                    setPortfolioData(prev => ({
                      ...prev,
                      education: [
                        ...prev.education,
                        {
                          degree: 'New Degree',
                          institution: 'Institution Name',
                          year: '2024'
                        }
                      ]
                    }))
                  }}
                  className="w-full border-2 border-dashed border-gray-300 py-4 text-center text-sm text-gray-500 hover:border-gray-400 transition-colors"
                >
                  + ADD EDUCATION
                </button>
              </motion.div>
            )}

            {/* Contact Section */}
            {activeSection === 'contact' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium mb-2">EMAIL</label>
                  <input
                    type="email"
                    value={portfolioData.contact.email}
                    onChange={(e) => setPortfolioData(prev => ({
                      ...prev,
                      contact: { ...prev.contact, email: e.target.value }
                    }))}
                    className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">PHONE</label>
                  <input
                    type="tel"
                    value={portfolioData.contact.phone}
                    onChange={(e) => setPortfolioData(prev => ({
                      ...prev,
                      contact: { ...prev.contact, phone: e.target.value }
                    }))}
                    className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">WEBSITE</label>
                  <input
                    type="url"
                    value={portfolioData.contact.website}
                    onChange={(e) => setPortfolioData(prev => ({
                      ...prev,
                      contact: { ...prev.contact, website: e.target.value }
                    }))}
                    className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">LINKEDIN</label>
                  <input
                    type="url"
                    value={portfolioData.contact.linkedin}
                    onChange={(e) => setPortfolioData(prev => ({
                      ...prev,
                      contact: { ...prev.contact, linkedin: e.target.value }
                    }))}
                    className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">GITHUB</label>
                  <input
                    type="url"
                    value={portfolioData.contact.github}
                    onChange={(e) => setPortfolioData(prev => ({
                      ...prev,
                      contact: { ...prev.contact, github: e.target.value }
                    }))}
                    className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                  />
                </div>
              </motion.div>
            )}

            {/* Services Section */}
            {activeSection === 'services' && portfolioData.template === 'antux' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {(portfolioData.services || []).map((service, index) => (
                  <div key={index} className="border border-gray-200 p-4">
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">SERVICE TITLE</label>
                      <input
                        type="text"
                        value={service.title}
                        onChange={(e) => {
                          const newServices = [...(portfolioData.services || [])]
                          newServices[index] = { ...service, title: e.target.value }
                          setPortfolioData(prev => ({ ...prev, services: newServices }))
                        }}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">DESCRIPTION</label>
                      <textarea
                        value={service.description}
                        onChange={(e) => {
                          const newServices = [...(portfolioData.services || [])]
                          newServices[index] = { ...service, description: e.target.value }
                          setPortfolioData(prev => ({ ...prev, services: newServices }))
                        }}
                        rows={3}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">ICON</label>
                      <input
                        type="text"
                        value={service.icon}
                        onChange={(e) => {
                          const newServices = [...(portfolioData.services || [])]
                          newServices[index] = { ...service, icon: e.target.value }
                          setPortfolioData(prev => ({ ...prev, services: newServices }))
                        }}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                        placeholder="Code2, Briefcase, etc."
                      />
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => {
                    setPortfolioData(prev => ({
                      ...prev,
                      services: [
                        ...(prev.services || []),
                        {
                          title: 'New Service',
                          description: 'Service description',
                          icon: 'Code2'
                        }
                      ]
                    }))
                  }}
                  className="w-full border-2 border-dashed border-gray-300 py-4 text-center text-sm text-gray-500 hover:border-gray-400 transition-colors"
                >
                  + ADD SERVICE
                </button>
              </motion.div>
            )}

            {/* Testimonials Section */}
            {activeSection === 'testimonials' && portfolioData.template === 'antux' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {(portfolioData.testimonials || []).map((testimonial, index) => (
                  <div key={index} className="border border-gray-200 p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">NAME</label>
                        <input
                          type="text"
                          value={testimonial.name}
                          onChange={(e) => {
                            const newTestimonials = [...(portfolioData.testimonials || [])]
                            newTestimonials[index] = { ...testimonial, name: e.target.value }
                            setPortfolioData(prev => ({ ...prev, testimonials: newTestimonials }))
                          }}
                          className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">ROLE</label>
                        <input
                          type="text"
                          value={testimonial.role}
                          onChange={(e) => {
                            const newTestimonials = [...(portfolioData.testimonials || [])]
                            newTestimonials[index] = { ...testimonial, role: e.target.value }
                            setPortfolioData(prev => ({ ...prev, testimonials: newTestimonials }))
                          }}
                          className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">COMPANY</label>
                      <input
                        type="text"
                        value={testimonial.company}
                        onChange={(e) => {
                          const newTestimonials = [...(portfolioData.testimonials || [])]
                          newTestimonials[index] = { ...testimonial, company: e.target.value }
                          setPortfolioData(prev => ({ ...prev, testimonials: newTestimonials }))
                        }}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">CONTENT</label>
                      <textarea
                        value={testimonial.content}
                        onChange={(e) => {
                          const newTestimonials = [...(portfolioData.testimonials || [])]
                          newTestimonials[index] = { ...testimonial, content: e.target.value }
                          setPortfolioData(prev => ({ ...prev, testimonials: newTestimonials }))
                        }}
                        rows={3}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">RATING (1-5)</label>
                      <input
                        type="number"
                        min="1"
                        max="5"
                        value={testimonial.rating}
                        onChange={(e) => {
                          const newTestimonials = [...(portfolioData.testimonials || [])]
                          newTestimonials[index] = { ...testimonial, rating: Number(e.target.value) }
                          setPortfolioData(prev => ({ ...prev, testimonials: newTestimonials }))
                        }}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => {
                    setPortfolioData(prev => ({
                      ...prev,
                      testimonials: [
                        ...(prev.testimonials || []),
                        {
                          name: 'Client Name',
                          role: 'Position',
                          company: 'Company',
                          content: 'Great work and excellent communication!',
                          rating: 5
                        }
                      ]
                    }))
                  }}
                  className="w-full border-2 border-dashed border-gray-300 py-4 text-center text-sm text-gray-500 hover:border-gray-400 transition-colors"
                >
                  + ADD TESTIMONIAL
                </button>
              </motion.div>
            )}

            {/* Pricing Section */}
            {activeSection === 'pricing' && portfolioData.template === 'antux' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {(portfolioData.pricing || []).map((plan, index) => (
                  <div key={index} className="border border-gray-200 p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">PLAN NAME</label>
                        <input
                          type="text"
                          value={plan.name}
                          onChange={(e) => {
                            const newPricing = [...(portfolioData.pricing || [])]
                            newPricing[index] = { ...plan, name: e.target.value }
                            setPortfolioData(prev => ({ ...prev, pricing: newPricing }))
                          }}
                          className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">PRICE</label>
                        <input
                          type="text"
                          value={plan.price}
                          onChange={(e) => {
                            const newPricing = [...(portfolioData.pricing || [])]
                            newPricing[index] = { ...plan, price: e.target.value }
                            setPortfolioData(prev => ({ ...prev, pricing: newPricing }))
                          }}
                          className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                          placeholder="$48"
                        />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">DESCRIPTION</label>
                      <textarea
                        value={plan.description}
                        onChange={(e) => {
                          const newPricing = [...(portfolioData.pricing || [])]
                          newPricing[index] = { ...plan, description: e.target.value }
                          setPortfolioData(prev => ({ ...prev, pricing: newPricing }))
                        }}
                        rows={2}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">FEATURES (one per line)</label>
                      <textarea
                        value={plan.features.join('\n')}
                        onChange={(e) => {
                          const newPricing = [...(portfolioData.pricing || [])]
                          newPricing[index] = { ...plan, features: e.target.value.split('\n').filter(f => f.trim()) }
                          setPortfolioData(prev => ({ ...prev, pricing: newPricing }))
                        }}
                        rows={4}
                        className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                        placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
                      />
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => {
                    setPortfolioData(prev => ({
                      ...prev,
                      pricing: [
                        ...(prev.pricing || []),
                        {
                          name: 'New Plan',
                          price: '$99',
                          description: 'Perfect for growing businesses',
                          features: ['Feature 1', 'Feature 2', 'Feature 3']
                        }
                      ]
                    }))
                  }}
                  className="w-full border-2 border-dashed border-gray-300 py-4 text-center text-sm text-gray-500 hover:border-gray-400 transition-colors"
                >
                  + ADD PRICING PLAN
                </button>
              </motion.div>
            )}

            {/* Images Section */}
            {activeSection === 'images' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div>
                  <label className="block text-sm font-medium mb-4">PROFILE IMAGE</label>
                  {portfolioData.images.profile ? (
                    <div className="space-y-4">
                      <img 
                        src={portfolioData.images.profile} 
                        alt="Profile" 
                        className="w-32 h-32 object-cover rounded border"
                      />
                      <FileUpload 
                        onFilesUploaded={(files) => handleImageUpload(files, 'profile')}
                        acceptedTypes={['image/*']}
                        maxSize={5 * 1024 * 1024}
                        multiple={false}
                        uploadToServer={true}
                      />
                    </div>
                  ) : (
                    <FileUpload 
                      onFilesUploaded={(files) => handleImageUpload(files, 'profile')}
                      acceptedTypes={['image/*']}
                      maxSize={5 * 1024 * 1024}
                      multiple={false}
                      uploadToServer={true}
                    />
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-4">BANNER IMAGE</label>
                  {portfolioData.images.banner ? (
                    <div className="space-y-4">
                      <img 
                        src={portfolioData.images.banner} 
                        alt="Banner" 
                        className="w-full h-32 object-cover rounded border"
                      />
                      <FileUpload 
                        onFilesUploaded={(files) => handleImageUpload(files, 'banner')}
                        acceptedTypes={['image/*']}
                        maxSize={5 * 1024 * 1024}
                        multiple={false}
                        uploadToServer={true}
                      />
                    </div>
                  ) : (
                    <FileUpload 
                      onFilesUploaded={(files) => handleImageUpload(files, 'banner')}
                      acceptedTypes={['image/*']}
                      maxSize={5 * 1024 * 1024}
                      multiple={false}
                      uploadToServer={true}
                    />
                  )}
                </div>
              </motion.div>
            )}

            {/* Template Section */}
            {activeSection === 'template' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 gap-6">
                  {templates.map((template) => (
                    <motion.div
                      key={template.id}
                      onClick={() => setPortfolioData(prev => ({ ...prev, template: template.id }))}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`border-2 cursor-pointer transition-all p-6 rounded-lg ${
                        portfolioData.template === template.id 
                          ? 'border-black bg-gray-50 shadow-lg' 
                          : 'border-gray-200 hover:border-gray-400 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-lg">{template.name}</h3>
                        {portfolioData.template === template.id && (
                          <span className="text-xs bg-black text-white px-3 py-1 rounded-full font-semibold">
                            SELECTED
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {template.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Live Preview Panel */}
          <div className="w-1/2 border-l border-gray-200 bg-gray-50 overflow-y-auto">
            <div className="h-full relative">
              {/* Preview Container */}
              <div className="absolute inset-0 bg-white overflow-auto">
                <PreviewRenderer data={portfolioData} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
