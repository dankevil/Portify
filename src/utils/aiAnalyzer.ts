import OpenAI from 'openai'
import { ParsedDocument } from './documentParser'

export interface AIEnhancedContent {
  name: string
  title: string
  about: string
  skills: string[]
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
    technologies: string[]
    highlights: string[]
    link?: string
  }>
  education: Array<{
    degree: string
    institution: string
    year: string
    details?: string
  }>
  contact: {
    email: string
    phone: string
    website?: string
    linkedin?: string
    github?: string
  }
}

export class AIAnalyzer {
  private openai: OpenAI

  constructor(apiKey: string) {
    this.openai = new OpenAI({
      apiKey,
      dangerouslyAllowBrowser: true // Note: In production, use server-side API calls
    })
  }

  async enhanceContent(
    parsedDoc: ParsedDocument,
    template: string,
    tone: 'professional' | 'friendly' | 'creative'
  ): Promise<AIEnhancedContent> {
    const prompt = this.buildPrompt(parsedDoc, template, tone)

    try {
      const response = await this.openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert portfolio writer who creates compelling, professional portfolios. Always respond with valid JSON only.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: tone === 'creative' ? 0.8 : tone === 'friendly' ? 0.6 : 0.4,
        max_tokens: 2000
      })

      const content = response.choices[0]?.message?.content
      if (!content) throw new Error('No response from AI')

      return JSON.parse(content) as AIEnhancedContent
    } catch (error) {
      console.error('AI enhancement error:', error)
      return this.fallbackContent(parsedDoc)
    }
  }

  private buildPrompt(parsedDoc: ParsedDocument, template: string, tone: string): string {
    return `
Analyze the following resume/document and create enhanced portfolio content.

DOCUMENT CONTENT:
${parsedDoc.text}

EXTRACTED DATA:
${JSON.stringify(parsedDoc.extractedData, null, 2)}

REQUIREMENTS:
- Template: ${template} (modern/minimal/creative)
- Tone: ${tone} (professional/friendly/creative)
- Output: Valid JSON only

Create a portfolio with these specifications:
1. ${tone === 'professional' ? 'Formal, business-focused language' : tone === 'friendly' ? 'Approachable, personable voice' : 'Bold, innovative expression'}
2. ${template === 'modern' ? 'Clean, bold typography emphasis' : template === 'minimal' ? 'Ultra-clean, white space focus' : 'Dynamic, expressive elements'}
3. Enhance and expand the original content
4. Make it compelling and unique
5. Ensure all sections are well-structured

Return JSON in this exact structure:
{
  "name": "Full Name",
  "title": "Professional Title",
  "about": "Enhanced 2-3 sentence bio",
  "skills": ["skill1", "skill2", "skill3"],
  "experience": [
    {
      "role": "Job Title",
      "company": "Company Name",
      "duration": "2020-2023",
      "description": "Enhanced job description",
      "highlights": ["achievement1", "achievement2"]
    }
  ],
  "projects": [
    {
      "name": "Project Name",
      "description": "Enhanced project description",
      "technologies": ["tech1", "tech2"],
      "highlights": ["feature1", "feature2"],
      "link": "optional-url"
    }
  ],
  "education": [
    {
      "degree": "Degree Name",
      "institution": "School Name",
      "year": "2020",
      "details": "Additional details"
    }
  ],
  "contact": {
    "email": "email@example.com",
    "phone": "+1234567890",
    "website": "optional-website",
    "linkedin": "optional-linkedin",
    "github": "optional-github"
  }
}
`
  }

  private fallbackContent(parsedDoc: ParsedDocument): AIEnhancedContent {
    const data = parsedDoc.extractedData
    
    return {
      name: data.name || 'Professional Name',
      title: 'Professional Title',
      about: 'Experienced professional with a strong background in technology and innovation.',
      skills: data.skills || ['JavaScript', 'React', 'Node.js', 'TypeScript'],
      experience: data.experience?.map((exp, index) => ({
        role: `Position ${index + 1}`,
        company: 'Company Name',
        duration: '2020-Present',
        description: exp,
        highlights: ['Key achievement', 'Important contribution']
      })) || [],
      projects: data.projects?.map((proj, index) => ({
        name: `Project ${index + 1}`,
        description: proj,
        technologies: ['React', 'JavaScript'],
        highlights: ['Feature 1', 'Feature 2']
      })) || [],
      education: data.education?.map((edu, index) => ({
        degree: `Degree ${index + 1}`,
        institution: 'Institution Name',
        year: '2020',
        details: edu
      })) || [],
      contact: {
        email: data.email || 'email@example.com',
        phone: data.phone || '+1234567890'
      }
    }
  }
}
