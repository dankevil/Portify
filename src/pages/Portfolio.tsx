import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ModernTemplate } from '../components/templates/ModernTemplate'
import { MinimalTemplate } from '../components/templates/MinimalTemplate'
import { CreativeTemplate } from '../components/templates/CreativeTemplate'
import { GlassmorphismTemplate } from '../components/templates/GlassmorphismTemplate'
import { GradientTemplate } from '../components/templates/GradientTemplate'
import { NeumorphismTemplate } from '../components/templates/NeumorphismTemplate'
import { AntuxTemplate } from '../components/templates/AntuxTemplate'
import DeveloperTemplate from '../components/templates/DeveloperTemplate'
import { enforceConstraints } from '../utils/contentConstraints'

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

export function Portfolio() {
  const { portfolioId } = useParams()
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPortfolio = async () => {
      if (!portfolioId) {
        setLoading(false)
        return
      }

      try {
        // Fetch portfolio data from backend API
        const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
        const response = await fetch(`${apiBaseUrl}/portfolios/public/id/${portfolioId}`)

        if (!response.ok) {
          if (response.status === 404) {
            setPortfolioData(null)
          } else {
            throw new Error('Failed to fetch portfolio')
          }
          return
        }

        const portfolio = await response.json()

        // Transform the data to match the expected format
        setPortfolioData({
          name: portfolio.content?.name || portfolio.user?.userName || 'Portfolio',
          title: portfolio.content?.title || 'Professional',
          about: portfolio.content?.about || 'Welcome to my portfolio',
          skills: portfolio.content?.skills || [],
          experience: portfolio.content?.experience || [],
          projects: portfolio.content?.projects || [],
          education: portfolio.content?.education || [],
          contact: portfolio.content?.contact || {
            email: portfolio.user?.email || '',
            phone: '',
            website: '',
            linkedin: '',
            github: ''
          },
          images: portfolio.content?.images || {},
          template: portfolio.template || 'modern',
          services: portfolio.content?.services,
          testimonials: portfolio.content?.testimonials,
          pricing: portfolio.content?.pricing
        })

        // Update document title for SEO
        if (portfolio.seo?.title) {
          document.title = portfolio.seo.title
        } else if (portfolio.title) {
          document.title = `${portfolio.title} - ${portfolio.content?.name || portfolio.user?.userName}`
        }

        // Update meta description for SEO
        if (portfolio.seo?.description) {
          const metaDescription = document.querySelector('meta[name="description"]')
          if (metaDescription) {
            metaDescription.setAttribute('content', portfolio.seo.description)
          }
        }

      } catch (error) {
        console.error('Failed to load portfolio data:', error)
        setPortfolioData(null)
      } finally {
        setLoading(false)
      }
    }

    loadPortfolio()
  }, [portfolioId])

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-lg font-medium">Loading Portfolio...</div>
        </div>
      </div>
    )
  }

  if (!portfolioData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Portfolio Not Found</h1>
          <p className="text-gray-600">The portfolio you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  // Select template component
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

  const TemplateComponent = templates[portfolioData.template as keyof typeof templates] || ModernTemplate

  // Enforce constraints before rendering to ensure proper display
  const constrainedData = enforceConstraints(portfolioData, portfolioData.template || 'modern')

  return <TemplateComponent data={constrainedData} />
}
