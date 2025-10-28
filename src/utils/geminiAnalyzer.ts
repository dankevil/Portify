import { GoogleGenerativeAI } from '@google/generative-ai'
import { ParsedDocument } from './documentParser'
import { getTemplateConstraints, getConstraintPrompt, enforceConstraints } from './contentConstraints'

export interface AIEnhancedContent {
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
    highlights: string[]
  }>
  projects: Array<{
    name: string
    description: string
    image: string
    category: string
    technologies: string[]
    highlights: string[]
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
  services?: Array<{
    title: string
    description: string
    price: string
    icon: string
  }>
  team?: Array<{
    name: string
    role: string
    image: string
  }>
  testimonials?: Array<{
    name: string
    role: string
    company: string
    content: string
    image: string
    rating: number
  }>
  stats?: {
    experience: number
    clients: number
    projects: number
  }
}

export class GeminiAnalyzer {
  private ai: GoogleGenerativeAI
  private model: any

  constructor(apiKey: string) {
    if (!apiKey || apiKey.trim().length === 0) {
      throw new Error('Gemini API key is required')
    }
    this.ai = new GoogleGenerativeAI(apiKey)
    // Use gemini-1.5-flash for better availability and cost-effectiveness
    this.model = this.ai.getGenerativeModel({ model: 'gemini-2.0-flash' })
  }

  async enhanceContent(
    parsedDoc: ParsedDocument,
    template: string,
    tone: 'professional' | 'friendly' | 'creative'
  ): Promise<AIEnhancedContent> {
    const prompt = this.buildPrompt(parsedDoc, template, tone)

    try {
      console.log('Generating content with Gemini AI...')

      const result = await this.model.generateContent(prompt)
      const response = await result.response
      
      // Check for safety blocks
      if (response.promptFeedback?.blockReason) {
        console.warn('Content was blocked:', response.promptFeedback.blockReason)
        throw new Error('Content was blocked by safety filters. Using fallback content.')
      }
      
      const text = response.text()
      
      if (!text || text.trim().length === 0) {
        throw new Error('Gemini AI returned empty response')
      }
      
      console.log('Gemini AI response received, length:', text.length)
      
      // Parse the JSON response - try multiple extraction methods
      let enhancedContent: AIEnhancedContent
      
      // Method 1: Try to find JSON in code blocks
      const codeBlockMatch = text.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/)
      if (codeBlockMatch) {
        enhancedContent = JSON.parse(codeBlockMatch[1]) as AIEnhancedContent
      } else {
        // Method 2: Try to find JSON directly
        const jsonMatch = text.match(/\{[\s\S]*\}/)
        if (!jsonMatch) {
          throw new Error('No valid JSON found in Gemini response')
        }
        enhancedContent = JSON.parse(jsonMatch[0]) as AIEnhancedContent
      }
      
      // Validate and fill in missing fields
      const validatedContent = this.validateAndFillContent(enhancedContent, parsedDoc)
      
      // Enforce template-specific constraints
      return enforceConstraints(validatedContent, template) as AIEnhancedContent
      
    } catch (error) {
      console.error('Gemini AI enhancement error:', error)
      
      if (error instanceof Error) {
        if (error.message.includes('API_KEY_INVALID') || error.message.includes('API key')) {
          throw new Error('Invalid Gemini API key. Please check your configuration.')
        } else if (error.message.includes('quota') || error.message.includes('RESOURCE_EXHAUSTED')) {
          throw new Error('API quota exceeded. Please try again later or check your billing.')
        } else if (error.message.includes('blocked')) {
          // Already have a good error message, just re-throw
          throw error
        }
      }
      
      // Return fallback content for other errors
      console.log('Using fallback content due to error')
      return this.fallbackContent(parsedDoc, template)
    }
  }

  private buildPrompt(parsedDoc: ParsedDocument, template: string, tone: string): string {
    const constraints = getTemplateConstraints(template)
    
    return `You are an expert portfolio content writer. Analyze the following resume/document and create enhanced, professional portfolio content that fits the ${template} template design.

DOCUMENT CONTENT:
${parsedDoc.text}

EXTRACTED DATA:
${JSON.stringify(parsedDoc.extractedData, null, 2)}

REQUIREMENTS:
- Template Style: ${template} (modern/minimal/creative/glassmorphism/gradient/neumorphism/antux/developer)
- Tone: ${tone} (professional/friendly/creative)
- Output: Valid JSON only, no markdown or extra text

CRITICAL CONTENT LENGTH CONSTRAINTS for ${template} template:
${getConstraintPrompt(template, 'about')}
${getConstraintPrompt(template, 'skills')}
${getConstraintPrompt(template, 'experience')}
${getConstraintPrompt(template, 'projects')}
${getConstraintPrompt(template, 'education')}
${template === 'antux' ? getConstraintPrompt(template, 'services') : ''}
${template === 'antux' ? getConstraintPrompt(template, 'testimonials') : ''}
${template === 'antux' ? getConstraintPrompt(template, 'pricing') : ''}
${template === 'developer' ? getConstraintPrompt(template, 'services') : ''}
${template === 'developer' ? getConstraintPrompt(template, 'team') : ''}
${template === 'developer' ? getConstraintPrompt(template, 'testimonials') : ''}
${template === 'developer' ? getConstraintPrompt(template, 'stats') : ''}

Create a compelling portfolio with these specifications:
1. Tone: ${tone === 'professional' ? 'Formal, business-focused language with industry terminology' : tone === 'friendly' ? 'Approachable, personable voice that feels warm and engaging' : 'Bold, innovative expression with creative flair'}
2. Style: ${template === 'modern' ? 'Clean, bold typography with strong visual hierarchy' : template === 'minimal' ? 'Ultra-clean, generous white space, understated elegance' : template === 'creative' ? 'Dynamic, expressive, attention-grabbing elements' : template === 'glassmorphism' ? 'Transparent, frosted glass aesthetic with depth' : template === 'gradient' ? 'Vibrant colors, smooth transitions, energetic feel' : template === 'neumorphism' ? 'Soft shadows, tactile depth, neumorphic design' : template === 'antux' ? 'Dark modern with gradient accents' : template === 'developer' ? 'Professional developer portfolio with skills showcase, project filtering, and interactive elements' : 'Clean, professional design'}
3. Make the content engaging, unique, and compelling BUT strictly follow the length constraints above
4. Enhance and expand the original content professionally while respecting word/character limits
5. Ensure all sections are well-structured and fit the template design
6. Add relevant highlights and achievements for experience and projects
7. Keep contact information accurate from the source document
8. For the ${template} template, descriptions MUST be concise to prevent overflow in the UI

Return ONLY valid JSON in this exact structure (no markdown, no additional text):
{
  "name": "Full Name (max ${constraints.name.maxChars} chars)",
  "title": "Professional Title (max ${constraints.title.maxChars} chars)",
  "about": "Compelling bio (${constraints.about.minWords}-${constraints.about.maxWords} words, max ${constraints.about.maxChars} chars)",
  "skills": ["max ${constraints.skills.maxItems} skills, each under ${constraints.skills.maxCharsPerItem} chars"],
  "experience": [
    {
      "role": "Job Title (max ${constraints.experience.role.maxChars} chars)",
      "company": "Company Name (max ${constraints.experience.company.maxChars} chars)",
      "duration": "2020-2023 (max ${constraints.experience.duration.maxChars} chars)",
      "description": "Description (max ${constraints.experience.description.maxWords} words, ${constraints.experience.description.maxChars} chars)",
      "highlights": ["Key achievement 1", "Key achievement 2", "Key achievement 3"]
    }
  ],
  "projects": [
    {
      "name": "Project Name (max ${constraints.projects.name.maxChars} chars)",
      "description": "Description (max ${constraints.projects.description.maxWords} words, ${constraints.projects.description.maxChars} chars)",
      "technologies": ["max ${constraints.projects.technologies.maxItems} technologies"],
      "highlights": ["Key feature 1", "Key feature 2", "Key feature 3"],
      "link": "optional-url-if-available"
    }
  ],
  "education": [
    {
      "degree": "Degree Name (max ${constraints.education.degree.maxChars} chars)",
      "institution": "School/University (max ${constraints.education.institution.maxChars} chars)",
      "year": "2020 (max ${constraints.education.year.maxChars} chars)",
      "details": "Optional additional details"
    }
  ],
  "contact": {
    "email": "email@example.com",
    "phone": "+1234567890",
    "website": "optional-website-url",
    "linkedin": "optional-linkedin-url",
    "github": "optional-github-url"
  }${template === 'antux' ? `,
  "services": [
    {
      "title": "Service Title (max ${constraints.services?.title.maxChars} chars)",
      "description": "Description (max ${constraints.services?.description.maxWords} words)",
      "icon": "Globe"
    }
  ],
  "testimonials": [
    {
      "name": "Client Name (max ${constraints.testimonials?.name.maxChars} chars)",
      "role": "Position",
      "company": "Company",
      "content": "Testimonial content (max ${constraints.testimonials?.content.maxWords} words)",
      "rating": 5
    }
  ],
  "pricing": [
    {
      "name": "Plan Name (max ${constraints.pricing?.name.maxChars} chars)",
      "price": "$99",
      "description": "Description (max ${constraints.pricing?.description.maxWords} words)",
      "features": ["max ${constraints.pricing?.features.maxItems} features, each max ${constraints.pricing?.features.maxCharsPerItem} chars"]
    }
  ]` : ''}
}

IMPORTANT: Return ONLY the JSON object, with no surrounding text, markdown formatting, or code blocks. STRICTLY adhere to the length constraints to ensure proper display in the ${template} template.`
  }

  private validateAndFillContent(content: AIEnhancedContent, parsedDoc: ParsedDocument): AIEnhancedContent {
    // Ensure all required fields are present
    return {
      name: content.name || parsedDoc.extractedData.name || 'Professional Name',
      title: content.title || 'Professional',
      about: content.about || 'Experienced professional with a passion for excellence.',
      skills: Array.isArray(content.skills) && content.skills.length > 0
        ? content.skills
        : parsedDoc.extractedData.skills?.map(skill => ({
            name: typeof skill === 'string' ? skill : skill.name || 'Skill',
            percentage: typeof skill === 'object' ? skill.percentage || 85 : 85,
            color: typeof skill === 'object' ? skill.color || 'primary' : 'primary'
          })) || [
            { name: 'JavaScript', percentage: 90, color: 'primary' },
            { name: 'React', percentage: 85, color: 'primary' },
            { name: 'Node.js', percentage: 80, color: 'primary' }
          ],
      experience: Array.isArray(content.experience) && content.experience.length > 0
        ? content.experience
        : [{
            role: 'Professional',
            company: 'Company',
            duration: '2020-Present',
            description: 'Professional experience in the field',
            highlights: ['Achievement 1', 'Achievement 2']
          }],
      projects: Array.isArray(content.projects) && content.projects.length > 0
        ? content.projects
        : [{
            name: 'Project',
            description: 'Professional project',
            image: '/placeholder-project.jpg',
            category: 'ui-ux',
            technologies: ['Technology'],
            highlights: ['Feature 1', 'Feature 2']
          }],
      education: Array.isArray(content.education) && content.education.length > 0
        ? content.education
        : [{
            course: 'Degree',
            institution: 'Institution',
            duration: '2020',
            description: 'Educational background and qualifications'
          }],
      contact: {
        address: content.contact?.address || '123 Street, City, Country',
        email: content.contact?.email || parsedDoc.extractedData.email || 'contact@example.com',
        phone: content.contact?.phone || parsedDoc.extractedData.phone || '+1234567890',
        website: content.contact?.website || parsedDoc.extractedData.website || '',
        linkedin: content.contact?.linkedin || parsedDoc.extractedData.linkedin || '',
        github: content.contact?.github || parsedDoc.extractedData.github || '',
        twitter: content.contact?.twitter || '',
        facebook: content.contact?.facebook || '',
        youtube: content.contact?.youtube || ''
      },
      services: content.services || [],
      team: content.team || [],
      testimonials: content.testimonials || [],
      stats: content.stats || {
        experience: 5,
        clients: 50,
        projects: 25
      }
    }
  }

  private fallbackContent(parsedDoc: ParsedDocument, template: string = 'modern'): AIEnhancedContent {
    const data = parsedDoc.extractedData

    const rawContent = {
      name: data.name || 'Professional Name',
      title: 'Professional',
      about: 'Experienced professional with a strong background in technology and innovation. Passionate about creating impactful solutions and driving meaningful results.',
      skills: data.skills?.map(skill => ({
        name: typeof skill === 'string' ? skill : skill.name || 'Skill',
        percentage: typeof skill === 'object' ? skill.percentage || 85 : 85,
        color: typeof skill === 'object' ? skill.color || 'primary' : 'primary'
      })) || [
        { name: 'JavaScript', percentage: 90, color: 'primary' },
        { name: 'React', percentage: 85, color: 'primary' },
        { name: 'Node.js', percentage: 80, color: 'primary' },
        { name: 'TypeScript', percentage: 85, color: 'primary' },
        { name: 'HTML', percentage: 95, color: 'primary' },
        { name: 'CSS', percentage: 90, color: 'primary' }
      ],
      experience: data.experience?.map((exp, index) => ({
        role: `Position ${index + 1}`,
        company: 'Company Name',
        duration: '2020-Present',
        description: exp,
        highlights: ['Key achievement', 'Important contribution', 'Significant impact']
      })) || [{
        role: 'Professional',
        company: 'Technology Company',
        duration: '2020-Present',
        description: 'Led innovative projects and delivered exceptional results',
        highlights: ['Improved efficiency by 40%', 'Led team of 5 developers', 'Launched 3 major features']
      }],
      projects: data.projects?.map((proj, index) => ({
        name: `Project ${index + 1}`,
        description: proj,
        image: `/placeholder-project-${index + 1}.jpg`,
        category: index % 2 === 0 ? 'ui-ux' : 'graphic',
        technologies: ['React', 'Node.js', 'TypeScript'],
        highlights: ['Modern architecture', 'High performance', 'User-friendly interface']
      })) || [{
        name: 'Professional Project',
        description: 'Developed and launched a successful application',
        image: '/placeholder-project.jpg',
        category: 'ui-ux',
        technologies: ['React', 'Node.js', 'MongoDB'],
        highlights: ['Scalable architecture', 'Real-time features', 'Responsive design']
      }],
      education: data.education?.map((edu, index) => ({
        course: `Degree ${index + 1}`,
        institution: 'University',
        duration: '2020',
        description: edu
      })) || [{
        course: 'Bachelor of Science in Computer Science',
        institution: 'Technology University',
        duration: '2020',
        description: 'Graduated with honors'
      }],
      contact: {
        address: '123 Street, New York, USA',
        email: data.email || 'contact@example.com',
        phone: data.phone || '+1234567890',
        website: 'https://portfolio.example.com',
        linkedin: 'https://linkedin.com/in/profile',
        github: 'https://github.com/profile',
        twitter: 'https://twitter.com/profile',
        facebook: 'https://facebook.com/profile',
        youtube: 'https://youtube.com/profile'
      },
      services: template === 'developer' ? [
        {
          title: 'Creative Design',
          description: 'Stet lorem dolor diam amet vero eos. No stet est diam amet diam ipsum. Clita dolor duo clita sit sed sit dolor eos.',
          price: '$199',
          icon: 'crop-alt'
        },
        {
          title: 'Graphic Design',
          description: 'Stet lorem dolor diam amet vero eos. No stet est diam amet diam ipsum. Clita dolor duo clita sit sed sit dolor eos.',
          price: '$199',
          icon: 'code-branch'
        },
        {
          title: 'Web Design',
          description: 'Stet lorem dolor diam amet vero eos. No stet est diam amet diam ipsum. Clita dolor duo clita sit sed sit dolor eos.',
          price: '$199',
          icon: 'code'
        },
        {
          title: 'UI/UX Design',
          description: 'Stet lorem dolor diam amet vero eos. No stet est diam amet diam ipsum. Clita dolor duo clita sit sed sit dolor eos.',
          price: '$199',
          icon: 'laptop-code'
        }
      ] : [],
      team: template === 'developer' ? [
        {
          name: 'Sarah Johnson',
          role: 'UI/UX Designer',
          image: 'img/team-1.jpg'
        },
        {
          name: 'Mike Chen',
          role: 'Backend Developer',
          image: 'img/team-2.jpg'
        },
        {
          name: 'Emily Davis',
          role: 'Project Manager',
          image: 'img/team-3.jpg'
        }
      ] : [],
      testimonials: template === 'developer' ? [
        {
          name: 'Client Name',
          role: 'CEO',
          company: 'Tech Startup',
          content: 'Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat.',
          image: 'img/testimonial-1.jpg',
          rating: 5
        },
        {
          name: 'Client Name',
          role: 'Marketing Director',
          company: 'Digital Agency',
          content: 'Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat.',
          image: 'img/testimonial-2.jpg',
          rating: 5
        },
        {
          name: 'Client Name',
          role: 'Founder',
          company: 'E-commerce Co',
          content: 'Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat.',
          image: 'img/testimonial-3.jpg',
          rating: 5
        }
      ] : [],
      stats: template === 'developer' ? {
        experience: 5,
        clients: 50,
        projects: 25
      } : undefined
    }

    // Enforce template constraints on fallback content
    return enforceConstraints(rawContent, template) as AIEnhancedContent
  }

  // Stream-based generation for real-time updates
  async enhanceContentStream(
    parsedDoc: ParsedDocument,
    template: string,
    tone: 'professional' | 'friendly' | 'creative',
    onChunk?: (text: string) => void
  ): Promise<AIEnhancedContent> {
    const prompt = this.buildPrompt(parsedDoc, template, tone)

    try {
      console.log('Generating content with Gemini AI (streaming)...')

      const result = await this.model.generateContentStream(prompt)
      let fullText = ''

      for await (const chunk of result.stream) {
        const chunkText = chunk.text()
        fullText += chunkText
        if (onChunk && chunkText) {
          onChunk(chunkText)
        }
      }
      
      console.log('Gemini AI streaming completed')
      
      // Parse the JSON response
      const jsonMatch = fullText.match(/\{[\s\S]*\}/)
      if (!jsonMatch) {
        throw new Error('No valid JSON found in Gemini response')
      }
      
      const enhancedContent = JSON.parse(jsonMatch[0]) as AIEnhancedContent
      return this.validateAndFillContent(enhancedContent, parsedDoc)
      
    } catch (error) {
      console.error('Gemini AI streaming error:', error)
      return this.fallbackContent(parsedDoc, template)
    }
  }

  // Quick resume parsing to auto-fill form fields
  async parseResumeToFormData(parsedDoc: ParsedDocument): Promise<AIEnhancedContent> {
    // Validate input
    if (!parsedDoc.text || parsedDoc.text.trim().length < 10) {
      console.warn('Resume text is too short or empty')
      throw new Error('Document appears to be empty. Please ensure the PDF contains readable text.')
    }

    const prompt = `You are an expert resume parser. Extract key information from this resume and return ONLY a JSON object with the following structure:

RESUME CONTENT:
${parsedDoc.text.substring(0, 15000)}

Return ONLY valid JSON in this exact structure (no markdown, no additional text):
{
  "name": "Full Name from resume",
  "title": "Professional Title or Role",
  "about": "Brief 2-3 sentence professional summary",
  "skills": [
    {"name": "skill1", "percentage": 90, "color": "primary"},
    {"name": "skill2", "percentage": 85, "color": "primary"}
  ],
  "experience": [
    {
      "role": "Job Title",
      "company": "Company Name",
      "duration": "YYYY-YYYY",
      "description": "Brief description of role and responsibilities",
      "highlights": ["achievement 1", "achievement 2"]
    }
  ],
  "projects": [
    {
      "name": "Project Name",
      "description": "Project description",
      "image": "/placeholder-project.jpg",
      "category": "ui-ux",
      "technologies": ["tech1", "tech2"],
      "highlights": ["feature 1", "feature 2"]
    }
  ],
  "education": [
    {
      "course": "Degree Name",
      "institution": "School/University",
      "duration": "YYYY",
      "description": "Brief description of education"
    }
  ],
  "contact": {
    "address": "City, Country",
    "email": "email@example.com",
    "phone": "+1234567890",
    "website": "https://example.com",
    "linkedin": "https://linkedin.com/in/profile",
    "github": "https://github.com/profile",
    "twitter": "https://twitter.com/profile",
    "facebook": "https://facebook.com/profile",
    "youtube": "https://youtube.com/profile"
  },
  "services": [
    {
      "title": "Service Title",
      "description": "Service description",
      "price": "$199",
      "icon": "icon-name"
    }
  ],
  "team": [
    {
      "name": "Team Member Name",
      "role": "Role",
      "image": "/placeholder-team.jpg"
    }
  ],
  "testimonials": [
    {
      "name": "Client Name",
      "role": "Client Role",
      "company": "Company",
      "content": "Testimonial content",
      "image": "/placeholder-testimonial.jpg",
      "rating": 5
    }
  ],
  "stats": {
    "experience": 5,
    "clients": 50,
    "projects": 25
  }
}

IMPORTANT: 
- Return ONLY the JSON object, no surrounding text or markdown
- Extract actual information from the resume
- If information is not available, use empty strings or arrays
- Keep descriptions concise and professional`

    try {
      console.log('Parsing resume with Gemini AI...')

      const result = await this.model.generateContent(prompt)
      const response = await result.response
      
      // Check for safety blocks
      if (response.promptFeedback?.blockReason) {
        console.warn('Content was blocked:', response.promptFeedback.blockReason)
        throw new Error('Content was blocked by safety filters')
      }
      
      const text = response.text()
      
      if (!text || text.trim().length === 0) {
        throw new Error('Gemini AI returned empty response')
      }
      
      console.log('Gemini AI resume parsing completed, response length:', text.length)
      
      // Parse the JSON response - try multiple extraction methods
      let parsedData: AIEnhancedContent
      
      // Method 1: Try to find JSON in code blocks
      const codeBlockMatch = text.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/)
      if (codeBlockMatch) {
        parsedData = JSON.parse(codeBlockMatch[1]) as AIEnhancedContent
      } else {
        // Method 2: Try to find JSON directly
        const jsonMatch = text.match(/\{[\s\S]*\}/)
        if (!jsonMatch) {
          console.warn('No JSON found in response:', text.substring(0, 200))
          throw new Error('No valid JSON found in Gemini response')
        }
        parsedData = JSON.parse(jsonMatch[0]) as AIEnhancedContent
      }
      
      console.log('Successfully parsed AI response')
      return parsedData
      
    } catch (error) {
      console.error('Gemini AI resume parsing error:', error)
      
      // Re-throw specific errors
      if (error instanceof Error) {
        if (error.message.includes('API_KEY_INVALID') || error.message.includes('API key')) {
          throw new Error('Invalid Gemini API key. Please check your configuration.')
        } else if (error.message.includes('quota') || error.message.includes('RESOURCE_EXHAUSTED')) {
          throw new Error('API quota exceeded. Please try again later.')
        } else if (error.message.includes('blocked')) {
          throw new Error('Content was blocked by AI safety filters. Please try a different document.')
        } else if (error.message.includes('JSON')) {
          throw new Error('Failed to parse AI response. Please try again.')
        }
      }
      
      // Return basic extracted data as fallback
      console.log('Using fallback data from basic extraction')
      return {
        name: parsedDoc.extractedData.name || '',
        title: 'Professional',
        about: '',
        skills: parsedDoc.extractedData.skills || [],
        experience: parsedDoc.extractedData.experience?.map(exp => ({
          role: '',
          company: '',
          duration: '',
          description: exp,
          highlights: []
        })) || [],
        education: parsedDoc.extractedData.education?.map(edu => ({
          degree: edu,
          institution: '',
          year: ''
        })) || [],
        contact: {
          email: parsedDoc.extractedData.email || '',
          phone: parsedDoc.extractedData.phone || ''
        }
      }
    }
  }
}

