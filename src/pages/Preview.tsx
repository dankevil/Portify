import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ModernTemplate } from '../components/templates/ModernTemplate'
import { MinimalTemplate } from '../components/templates/MinimalTemplate'
import { CreativeTemplate } from '../components/templates/CreativeTemplate'
import { GlassmorphismTemplate } from '../components/templates/GlassmorphismTemplate'
import { GradientTemplate } from '../components/templates/GradientTemplate'
import { NeumorphismTemplate } from '../components/templates/NeumorphismTemplate'
import { AntuxTemplate } from '../components/templates/AntuxTemplate'
import DeveloperTemplate from '../components/templates/DeveloperTemplate'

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
  projects: Array<{
    name: string
    description: string
    image: string
    category: string
    technologies: string[]
    link?: string
  }>
  education: Array<{
    course: string
    institution: string
    duration: string
    description: string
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
  images: {
    profile?: string
    banner?: string
  }
  template: string
  services: Array<{
    title: string
    description: string
    price: string
    icon: string
  }>
  testimonials: Array<{
    name: string
    role: string
    company: string
    content: string
    image: string
    rating: number
  }>
  pricing?: Array<{
    name: string
    price: string
    description: string
    features: string[]
  }>
  team: Array<{
    name: string
    role: string
    image: string
  }>
  stats: {
    experience: number
    clients: number
    projects: number
  }
}

export function Preview() {
  const [searchParams] = useSearchParams()
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Try to get data from multiple sources
    const dataParam = searchParams.get('data')
    
    if (dataParam) {
      // Try from URL parameter
      try {
        const parsedData = JSON.parse(decodeURIComponent(dataParam))
        setPortfolioData(parsedData)
        // Store in sessionStorage for future reference
        sessionStorage.setItem('previewData', JSON.stringify(parsedData))
      } catch (error) {
        console.error('Failed to parse portfolio data from URL:', error)
      }
    } else {
      // Try from sessionStorage
      try {
        const storedData = sessionStorage.getItem('previewData')
        if (storedData) {
          const parsedData = JSON.parse(storedData)
          setPortfolioData(parsedData)
        }
      } catch (error) {
        console.error('Failed to load from session storage:', error)
      }
    }
    
    setLoading(false)
  }, [searchParams])

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-lg font-medium">Loading Preview...</div>
        </div>
      </div>
    )
  }

  if (!portfolioData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Preview Not Available</h1>
          <p className="text-gray-600">Unable to load portfolio preview data.</p>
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

  return <TemplateComponent data={portfolioData} />
}
