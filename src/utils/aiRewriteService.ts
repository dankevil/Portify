import { GeminiAnalyzer } from './geminiAnalyzer'
import templatesConfig from '../config/templates.json'
import { getTemplateConstraints, getConstraintPrompt, enforceConstraints } from './contentConstraints'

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
  images?: {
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

export class AIRewriteService {
  private analyzer: GeminiAnalyzer | null = null

  constructor(apiKey?: string) {
    if (apiKey && apiKey.trim().length > 0) {
      try {
        this.analyzer = new GeminiAnalyzer(apiKey)
      } catch (error) {
        console.warn('Failed to initialize Gemini analyzer:', error)
        this.analyzer = null
      }
    }
  }

  async rewriteSection(
    section: string,
    currentData: PortfolioData,
    tone: 'professional' | 'friendly' | 'creative' = 'professional',
    onProgress?: (progress: { status: string; progress: number }) => void
  ): Promise<Partial<PortfolioData>> {
    const template = currentData.template
    const templateConfig = templatesConfig[template as keyof typeof templatesConfig]

    if (!templateConfig || !templateConfig.sections[section as keyof typeof templateConfig.sections]) {
      throw new Error(`No configuration found for section '${section}' in template '${template}'`)
    }

    const sectionConfig = templateConfig.sections[section as keyof typeof templateConfig.sections]
    const prompt = this.buildSectionPrompt(section, sectionConfig.aiPrompt, currentData, tone)

    // Use prompt for AI processing
    console.log(`Built prompt for ${section}:`, prompt.substring(0, 100) + '...')

    try {
      onProgress?.({ status: `Analyzing ${section} content...`, progress: 20 })

      if (this.analyzer) {
        // Use real AI
        onProgress?.({ status: `AI processing ${section}...`, progress: 50 })

        const result = await this.analyzer.enhanceContent(
          {
            text: this.extractRelevantText(currentData, section),
            fileName: 'current_portfolio',
            fileType: 'portfolio',
            extractedData: this.convertPortfolioToExtractedData(currentData)
          },
          template,
          tone
        )

        onProgress?.({ status: `Finalizing ${section} content...`, progress: 90 })

        // Only return the specific section that was rewritten
        const sectionResult = this.extractSectionFromResult(section, result)
        
        // Enforce template constraints on the rewritten content
        return enforceConstraints(sectionResult, template)
      } else {
        // Use fallback content generation
        onProgress?.({ status: `Generating ${section} content...`, progress: 60 })

        // Simulate processing time for better UX
        await new Promise(resolve => setTimeout(resolve, 1000))

        onProgress?.({ status: `Finalizing ${section} content...`, progress: 90 })

        const fallbackContent = this.generateFallbackContent(section, currentData, tone)
        
        // Enforce template constraints on fallback content
        return enforceConstraints(fallbackContent, template)
      }
    } catch (error) {
      console.error(`AI rewrite error for section ${section}:`, error)

      onProgress?.({ status: `Using fallback content for ${section}...`, progress: 80 })

      // For critical errors, provide user-friendly error messages
      if (error instanceof Error) {
        if (error.message.includes('API_KEY_INVALID') || error.message.includes('API key')) {
          throw new Error('AI service is not properly configured. Please check your API key or use fallback content.')
        } else if (error.message.includes('quota') || error.message.includes('RESOURCE_EXHAUSTED')) {
          throw new Error('AI service quota exceeded. Please try again later or use fallback content.')
        } else if (error.message.includes('blocked')) {
          throw new Error('Content was flagged by AI safety filters. Using fallback content instead.')
        }
      }

      const fallbackContent = this.generateFallbackContent(section, currentData, tone)
      
      // Enforce template constraints on fallback content
      return enforceConstraints(fallbackContent, template)
    }
  }

  private buildSectionPrompt(
    section: string,
    basePrompt: string,
    currentData: PortfolioData,
    tone: string
  ): string {
    const toneDescriptions = {
      professional: 'formal, business-focused language with industry terminology',
      friendly: 'approachable, personable voice that feels warm and engaging',
      creative: 'bold, innovative expression with creative flair'
    }
    
    const template = currentData.template || 'modern'
    const constraintPrompt = getConstraintPrompt(template, section)

    let contextData = ''

    // Add relevant context based on section
    switch (section) {
      case 'about':
        contextData = `Current name: ${currentData.name || 'Not provided'}
Current title: ${currentData.title || 'Not provided'}
Current about text: ${currentData.about || 'Not provided'}`
        break

      case 'skills':
        contextData = `Current skills: ${currentData.skills?.join(', ') || 'Not provided'}
Experience level: ${currentData.experience?.length || 0} years of experience`
        break

      case 'experience':
        contextData = `Current experience entries: ${JSON.stringify(currentData.experience || [], null, 2)}`
        break

      case 'projects':
        contextData = `Current projects: ${JSON.stringify(currentData.projects || [], null, 2)}`
        break

      case 'education':
        contextData = `Current education: ${JSON.stringify(currentData.education || [], null, 2)}`
        break

      case 'contact':
        contextData = `Current contact info: ${JSON.stringify(currentData.contact || {}, null, 2)}`
        break

      case 'services':
        contextData = `Current services: ${JSON.stringify(currentData.services || [], null, 2)}
Skills: ${currentData.skills?.join(', ') || 'Not provided'}`
        break

      case 'testimonials':
        contextData = `Projects completed: ${currentData.projects?.length || 0}
Experience years: ${currentData.experience?.length || 0}`
        break

      case 'pricing':
        contextData = `Services offered: ${currentData.services?.length || 0}
Experience level: ${currentData.experience?.length || 0} years
Skills: ${currentData.skills?.slice(0, 5).join(', ') || 'Not provided'}`
        break
    }

    return `You are an expert portfolio content writer specializing in ${section} sections.

CONTEXT DATA:
${contextData}

TEMPLATE: ${template}
TONE: ${tone} (${toneDescriptions[tone as keyof typeof toneDescriptions]})

CONTENT LENGTH CONSTRAINTS for ${template} template:
${constraintPrompt}

TASK: ${basePrompt}

IMPORTANT REQUIREMENTS:
- Maintain the same structure and format as existing data
- Enhance and improve the content while keeping it realistic and professional
- STRICTLY FOLLOW the content length constraints above to ensure proper display in the ${template} template
- For arrays, maintain the same number of items unless adding would be beneficial
- Use the specified tone throughout
- Return ONLY valid JSON matching the exact structure of the existing data
- Do not include any explanatory text, just the JSON
- Ensure all text fits within the specified character and word limits

Return the complete ${section} data as JSON:`
  }

  private extractRelevantText(data: PortfolioData, section: string): string {
    switch (section) {
      case 'about':
        return `${data.name} ${data.title} ${data.about}`
      case 'skills':
        return data.skills?.join(' ') || ''
      case 'experience':
        return data.experience?.map(exp => `${exp.role} at ${exp.company}: ${exp.description}`).join(' ') || ''
      case 'projects':
        return data.projects?.map(proj => `${proj.name}: ${proj.description} ${proj.technologies?.join(' ')}`).join(' ') || ''
      case 'education':
        return data.education?.map(edu => `${edu.degree} from ${edu.institution}`).join(' ') || ''
      case 'contact':
        return Object.values(data.contact || {}).join(' ')
      default:
        return JSON.stringify(data)
    }
  }

  private convertPortfolioToExtractedData(data: PortfolioData) {
    return {
      name: data.name,
      email: data.contact?.email,
      phone: data.contact?.phone,
      skills: data.skills,
      experience: data.experience?.map(exp => exp.description),
      education: data.education?.map(edu => edu.degree),
      projects: data.projects?.map(proj => proj.description)
    }
  }

  private extractSectionFromResult(section: string, result: any): Partial<PortfolioData> {
    switch (section) {
      case 'about':
        return {
          name: result.name,
          title: result.title,
          about: result.about
        }
      case 'skills':
        return { skills: result.skills }
      case 'experience':
        return { experience: result.experience }
      case 'projects':
        return { projects: result.projects }
      case 'education':
        return { education: result.education }
      case 'contact':
        return { contact: result.contact }
      case 'services':
        return { services: result.services }
      case 'testimonials':
        return { testimonials: result.testimonials }
      case 'pricing':
        return { pricing: result.pricing }
      default:
        return {}
    }
  }

  private generateFallbackContent(
    section: string,
    currentData: PortfolioData,
    tone: string
  ): Partial<PortfolioData> {
    const toneStyles = {
      professional: {
        about: 'Experienced professional with a proven track record of delivering exceptional results.',
        skillPrefix: 'Advanced proficiency in ',
        experienceDesc: 'Successfully led and delivered multiple projects with measurable impact.'
      },
      friendly: {
        about: 'Passionate about creating amazing experiences and building great products with wonderful people.',
        skillPrefix: 'Love working with ',
        experienceDesc: 'Had the opportunity to collaborate on exciting projects and make a real difference.'
      },
      creative: {
        about: 'Innovative creator pushing boundaries and crafting extraordinary digital experiences.',
        skillPrefix: 'Crafting experiences with ',
        experienceDesc: 'Pioneered creative solutions and brought innovative ideas to life.'
      }
    }

    const style = toneStyles[tone as keyof typeof toneStyles]

    switch (section) {
      case 'about':
        return {
          about: currentData.about
            ? `${style.about} ${currentData.about}`
            : style.about
        }

      case 'skills':
        return {
          skills: currentData.skills?.length > 0
            ? currentData.skills.map(skill => `${style.skillPrefix}${skill}`)
            : ['JavaScript', 'React', 'Node.js', 'TypeScript', 'CSS', 'HTML']
        }

      case 'experience':
        return {
          experience: currentData.experience?.map(exp => ({
            ...exp,
            description: `${style.experienceDesc} ${exp.description}`
          })) || [{
            role: 'Professional Role',
            company: 'Company Name',
            duration: '2020 - Present',
            description: style.experienceDesc
          }]
        }

      case 'projects':
        return {
          projects: currentData.projects?.map(proj => ({
            ...proj,
            description: `Successfully delivered ${proj.description}`
          })) || [{
            name: 'Professional Project',
            description: 'Delivered a high-impact solution with modern technologies',
            technologies: ['React', 'Node.js', 'TypeScript'],
            link: ''
          }]
        }

      case 'education':
        return {
          education: currentData.education || [{
            degree: 'Bachelor of Science',
            institution: 'University Name',
            year: '2020'
          }]
        }

      case 'contact':
        return { contact: currentData.contact }

      default:
        return {}
    }
  }

  // Get available sections for a template
  getAvailableSections(template: string): string[] {
    const templateConfig = templatesConfig[template as keyof typeof templatesConfig]
    return templateConfig ? Object.keys(templateConfig.sections) : []
  }

  // Check if a section is required for a template
  isSectionRequired(template: string, section: string): boolean {
    const templateConfig = templatesConfig[template as keyof typeof templatesConfig]
    const sectionConfig = templateConfig?.sections?.[section as keyof typeof templateConfig.sections]
    return sectionConfig?.required || false
  }
}
