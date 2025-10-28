/**
 * Content Constraints for Portfolio Templates
 * 
 * Each template has specific design constraints that require different content lengths.
 * This file defines the optimal word/character limits for each section in each template
 * to ensure proper layout, prevent overflow, and maintain visual hierarchy.
 */

export interface SectionConstraints {
  name: { maxChars: number; maxWords?: number }
  title: { maxChars: number; maxWords?: number }
  about: { maxChars: number; maxWords: number; minWords?: number }
  skills: { maxItems: number; maxCharsPerItem?: number }
  experience: {
    maxItems: number
    role: { maxChars: number }
    company: { maxChars: number }
    duration: { maxChars: number }
    description: { maxChars: number; maxWords: number }
  }
  projects: {
    maxItems: number
    name: { maxChars: number }
    description: { maxChars: number; maxWords: number }
    technologies: { maxItems: number }
  }
  education: {
    maxItems: number
    degree?: { maxChars: number }
    institution: { maxChars: number }
    year?: { maxChars: number }
    course?: { maxChars: number }
    duration?: { maxChars: number }
    description?: { maxChars: number; maxWords: number }
  }
  services?: {
    maxItems: number
    title: { maxChars: number }
    description: { maxChars: number; maxWords: number }
    price?: { maxChars: number }
  }
  testimonials?: {
    maxItems: number
    name: { maxChars: number }
    content: { maxChars: number; maxWords: number }
  }
  pricing?: {
    maxItems: number
    name: { maxChars: number }
    description: { maxChars: number; maxWords: number }
    features: { maxItems: number; maxCharsPerItem?: number }
  }
  team?: {
    maxItems: number
    name: { maxChars: number }
    role: { maxChars: number }
  }
  stats?: {
    experience: { maxValue: number }
    clients: { maxValue: number }
    projects: { maxValue: number }
  }
}

export const templateConstraints: Record<string, SectionConstraints> = {
  // Modern Template: Bold typography, requires concise impactful content
  modern: {
    name: { maxChars: 50, maxWords: 4 },
    title: { maxChars: 60, maxWords: 6 },
    about: { maxChars: 400, maxWords: 60, minWords: 30 },
    skills: { maxItems: 12, maxCharsPerItem: 25 },
    experience: {
      maxItems: 4,
      role: { maxChars: 50 },
      company: { maxChars: 50 },
      duration: { maxChars: 25 },
      description: { maxChars: 300, maxWords: 50 }
    },
    projects: {
      maxItems: 6,
      name: { maxChars: 50 },
      description: { maxChars: 250, maxWords: 40 },
      technologies: { maxItems: 6 }
    },
    education: {
      maxItems: 3,
      degree: { maxChars: 60 },
      institution: { maxChars: 60 },
      year: { maxChars: 15 }
    }
  },

  // Minimal Template: Clean design with generous spacing, needs shorter content
  minimal: {
    name: { maxChars: 40, maxWords: 3 },
    title: { maxChars: 50, maxWords: 5 },
    about: { maxChars: 300, maxWords: 45, minWords: 25 },
    skills: { maxItems: 10, maxCharsPerItem: 20 },
    experience: {
      maxItems: 3,
      role: { maxChars: 40 },
      company: { maxChars: 40 },
      duration: { maxChars: 20 },
      description: { maxChars: 220, maxWords: 35 }
    },
    projects: {
      maxItems: 4,
      name: { maxChars: 40 },
      description: { maxChars: 200, maxWords: 30 },
      technologies: { maxItems: 5 }
    },
    education: {
      maxItems: 3,
      degree: { maxChars: 50 },
      institution: { maxChars: 50 },
      year: { maxChars: 10 }
    }
  },

  // Creative Template: Bold expressive design, allows more dynamic content
  creative: {
    name: { maxChars: 60, maxWords: 5 },
    title: { maxChars: 80, maxWords: 8 },
    about: { maxChars: 500, maxWords: 75, minWords: 35 },
    skills: { maxItems: 15, maxCharsPerItem: 30 },
    experience: {
      maxItems: 5,
      role: { maxChars: 60 },
      company: { maxChars: 60 },
      duration: { maxChars: 30 },
      description: { maxChars: 350, maxWords: 55 }
    },
    projects: {
      maxItems: 6,
      name: { maxChars: 60 },
      description: { maxChars: 300, maxWords: 45 },
      technologies: { maxItems: 8 }
    },
    education: {
      maxItems: 4,
      degree: { maxChars: 70 },
      institution: { maxChars: 70 },
      year: { maxChars: 20 }
    }
  },

  // Glassmorphism Template: Transparent design, medium content lengths
  glassmorphism: {
    name: { maxChars: 50, maxWords: 4 },
    title: { maxChars: 60, maxWords: 6 },
    about: { maxChars: 380, maxWords: 55, minWords: 30 },
    skills: { maxItems: 12, maxCharsPerItem: 25 },
    experience: {
      maxItems: 4,
      role: { maxChars: 50 },
      company: { maxChars: 50 },
      duration: { maxChars: 25 },
      description: { maxChars: 280, maxWords: 45 }
    },
    projects: {
      maxItems: 6,
      name: { maxChars: 50 },
      description: { maxChars: 250, maxWords: 40 },
      technologies: { maxItems: 6 }
    },
    education: {
      maxItems: 3,
      degree: { maxChars: 60 },
      institution: { maxChars: 60 },
      year: { maxChars: 15 }
    }
  },

  // Gradient Template: Vibrant design, allows more expressive content
  gradient: {
    name: { maxChars: 55, maxWords: 4 },
    title: { maxChars: 70, maxWords: 7 },
    about: { maxChars: 450, maxWords: 65, minWords: 32 },
    skills: { maxItems: 14, maxCharsPerItem: 28 },
    experience: {
      maxItems: 5,
      role: { maxChars: 55 },
      company: { maxChars: 55 },
      duration: { maxChars: 28 },
      description: { maxChars: 320, maxWords: 50 }
    },
    projects: {
      maxItems: 6,
      name: { maxChars: 55 },
      description: { maxChars: 280, maxWords: 42 },
      technologies: { maxItems: 7 }
    },
    education: {
      maxItems: 4,
      degree: { maxChars: 65 },
      institution: { maxChars: 65 },
      year: { maxChars: 18 }
    }
  },

  // Neumorphism Template: 3D soft shadows, needs substantial but controlled content
  neumorphism: {
    name: { maxChars: 50, maxWords: 4 },
    title: { maxChars: 60, maxWords: 6 },
    about: { maxChars: 400, maxWords: 58, minWords: 30 },
    skills: { maxItems: 12, maxCharsPerItem: 26 },
    experience: {
      maxItems: 4,
      role: { maxChars: 50 },
      company: { maxChars: 50 },
      duration: { maxChars: 25 },
      description: { maxChars: 300, maxWords: 48 }
    },
    projects: {
      maxItems: 6,
      name: { maxChars: 50 },
      description: { maxChars: 260, maxWords: 40 },
      technologies: { maxItems: 6 }
    },
    education: {
      maxItems: 3,
      degree: { maxChars: 60 },
      institution: { maxChars: 60 },
      year: { maxChars: 15 }
    }
  },

  // Antux Template: Dark modern with multiple sections, needs controlled lengths
  antux: {
    name: { maxChars: 50, maxWords: 4 },
    title: { maxChars: 70, maxWords: 7 },
    about: { maxChars: 420, maxWords: 62, minWords: 35 },
    skills: { maxItems: 15, maxCharsPerItem: 30 },
    experience: {
      maxItems: 5,
      role: { maxChars: 55 },
      company: { maxChars: 55 },
      duration: { maxChars: 25 },
      description: { maxChars: 280, maxWords: 45 }
    },
    projects: {
      maxItems: 9, // Grid layout accommodates more
      name: { maxChars: 50 },
      description: { maxChars: 200, maxWords: 32 }, // Shorter for card layout
      technologies: { maxItems: 4 } // Only show top technologies
    },
    education: {
      maxItems: 4,
      degree: { maxChars: 60 },
      institution: { maxChars: 60 },
      year: { maxChars: 15 }
    },
    services: {
      maxItems: 4,
      title: { maxChars: 40 },
      description: { maxChars: 180, maxWords: 28 }
    },
    testimonials: {
      maxItems: 3,
      name: { maxChars: 40 },
      content: { maxChars: 280, maxWords: 45 }
    },
    pricing: {
      maxItems: 2, // Side by side layout
      name: { maxChars: 40 },
      description: { maxChars: 120, maxWords: 18 },
      features: { maxItems: 6, maxCharsPerItem: 40 }
    }
  },

  // Developer Template: Professional developer portfolio with skills showcase and interactive elements
  developer: {
    name: { maxChars: 50, maxWords: 4 },
    title: { maxChars: 100, maxWords: 10 },
    about: { maxChars: 400, maxWords: 60, minWords: 30 },
    skills: { maxItems: 6, maxCharsPerItem: 20 },
    experience: {
      maxItems: 4,
      role: { maxChars: 50 },
      company: { maxChars: 50 },
      duration: { maxChars: 25 },
      description: { maxChars: 300, maxWords: 50 }
    },
    projects: {
      maxItems: 6,
      name: { maxChars: 50 },
      description: { maxChars: 250, maxWords: 40 },
      technologies: { maxItems: 6 }
    },
    education: {
      maxItems: 3,
      course: { maxChars: 60 },
      institution: { maxChars: 60 },
      duration: { maxChars: 25 },
      description: { maxChars: 200, maxWords: 30 }
    },
    services: {
      maxItems: 4,
      title: { maxChars: 40 },
      description: { maxChars: 180, maxWords: 28 },
      price: { maxChars: 10 }
    },
    team: {
      maxItems: 3,
      name: { maxChars: 40 },
      role: { maxChars: 40 }
    },
    testimonials: {
      maxItems: 3,
      name: { maxChars: 40 },
      content: { maxChars: 280, maxWords: 45 }
    },
    stats: {
      experience: { maxValue: 50 },
      clients: { maxValue: 9999 },
      projects: { maxValue: 9999 }
    }
  }
}

/**
 * Truncate text to fit within character limit while maintaining word boundaries
 */
export function truncateText(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text
  
  const truncated = text.substring(0, maxChars)
  const lastSpace = truncated.lastIndexOf(' ')
  
  return lastSpace > 0 ? truncated.substring(0, lastSpace) + '...' : truncated + '...'
}

/**
 * Truncate text to fit within word count limit
 */
export function truncateWords(text: string, maxWords: number): string {
  const words = text.split(/\s+/)
  if (words.length <= maxWords) return text
  
  return words.slice(0, maxWords).join(' ') + '...'
}

/**
 * Ensure text fits within both character and word constraints
 */
export function constrainText(text: string, constraints: { maxChars: number; maxWords?: number }): string {
  let result = text
  
  // First apply word limit if specified
  if (constraints.maxWords) {
    result = truncateWords(result, constraints.maxWords)
  }
  
  // Then apply character limit
  result = truncateText(result, constraints.maxChars)
  
  return result
}

/**
 * Get constraints for a specific template
 */
export function getTemplateConstraints(template: string): SectionConstraints {
  return templateConstraints[template] || templateConstraints.modern
}

/**
 * Get AI prompt guidance for content constraints
 */
export function getConstraintPrompt(template: string, section: string): string {
  const constraints = getTemplateConstraints(template)
  
  let prompt = ''
  
  switch (section) {
    case 'about':
      prompt = `Write ${constraints.about.minWords}-${constraints.about.maxWords} words (max ${constraints.about.maxChars} characters). Keep it concise and impactful.`
      break
      
    case 'skills':
      prompt = `List exactly ${constraints.skills.maxItems} skills maximum. Each skill should be ${constraints.skills.maxCharsPerItem || 30} characters or less.`
      break
      
    case 'experience':
      prompt = `Provide ${constraints.experience.maxItems} experience entries maximum. Each description should be ${constraints.experience.description.maxWords} words or less (${constraints.experience.description.maxChars} characters max).`
      break
      
    case 'projects':
      prompt = `Create ${constraints.projects.maxItems} projects maximum. Each description should be ${constraints.projects.description.maxWords} words or less (${constraints.projects.description.maxChars} characters max). Include up to ${constraints.projects.technologies.maxItems} technologies per project.`
      break
      
    case 'education':
      prompt = `Provide ${constraints.education.maxItems} education entries maximum.`
      break
      
    case 'services':
      if (constraints.services) {
        prompt = `Create ${constraints.services.maxItems} service offerings. Each description should be ${constraints.services.description.maxWords} words or less (${constraints.services.description.maxChars} characters max).`
      }
      break
      
    case 'testimonials':
      if (constraints.testimonials) {
        prompt = `Create ${constraints.testimonials.maxItems} testimonials. Each content should be ${constraints.testimonials.content.maxWords} words or less (${constraints.testimonials.content.maxChars} characters max).`
      }
      break
      
    case 'pricing':
      if (constraints.pricing) {
        prompt = `Create ${constraints.pricing.maxItems} pricing tiers. Each description should be ${constraints.pricing.description.maxWords} words or less. Include ${constraints.pricing.features.maxItems} features per tier.`
      }
      break
  }
  
  return prompt
}

/**
 * Validate and enforce constraints on portfolio data
 */
export function enforceConstraints(data: any, template: string): any {
  const constraints = getTemplateConstraints(template)
  const result = { ...data }
  
  // Name and title
  if (result.name) {
    result.name = constrainText(result.name, constraints.name)
  }
  if (result.title) {
    result.title = constrainText(result.title, constraints.title)
  }
  
  // About
  if (result.about) {
    result.about = constrainText(result.about, constraints.about)
  }
  
  // Skills
  if (result.skills && Array.isArray(result.skills)) {
    result.skills = result.skills
      .slice(0, constraints.skills.maxItems)
      .map(skill => 
        constraints.skills.maxCharsPerItem 
          ? truncateText(skill, constraints.skills.maxCharsPerItem)
          : skill
      )
  }
  
  // Experience
  if (result.experience && Array.isArray(result.experience)) {
    result.experience = result.experience
      .slice(0, constraints.experience.maxItems)
      .map(exp => ({
        ...exp,
        role: truncateText(exp.role || '', constraints.experience.role.maxChars),
        company: truncateText(exp.company || '', constraints.experience.company.maxChars),
        duration: truncateText(exp.duration || '', constraints.experience.duration.maxChars),
        description: constrainText(exp.description || '', constraints.experience.description)
      }))
  }
  
  // Projects
  if (result.projects && Array.isArray(result.projects)) {
    result.projects = result.projects
      .slice(0, constraints.projects.maxItems)
      .map(proj => ({
        ...proj,
        name: truncateText(proj.name || '', constraints.projects.name.maxChars),
        description: constrainText(proj.description || '', constraints.projects.description),
        technologies: (proj.technologies || []).slice(0, constraints.projects.technologies.maxItems)
      }))
  }
  
  // Education
  if (result.education && Array.isArray(result.education)) {
    result.education = result.education
      .slice(0, constraints.education.maxItems)
      .map(edu => ({
        ...edu,
        degree: truncateText(edu.degree || '', constraints.education.degree.maxChars),
        institution: truncateText(edu.institution || '', constraints.education.institution.maxChars),
        year: truncateText(edu.year || '', constraints.education.year.maxChars)
      }))
  }
  
  // Services (Antux template)
  if (result.services && Array.isArray(result.services) && constraints.services) {
    result.services = result.services
      .slice(0, constraints.services.maxItems)
      .map(service => ({
        ...service,
        title: truncateText(service.title || '', constraints.services!.title.maxChars),
        description: constrainText(service.description || '', constraints.services!.description)
      }))
  }
  
  // Testimonials (Antux template)
  if (result.testimonials && Array.isArray(result.testimonials) && constraints.testimonials) {
    result.testimonials = result.testimonials
      .slice(0, constraints.testimonials.maxItems)
      .map(testimonial => ({
        ...testimonial,
        name: truncateText(testimonial.name || '', constraints.testimonials!.name.maxChars),
        content: constrainText(testimonial.content || '', constraints.testimonials!.content)
      }))
  }
  
  // Pricing (Antux template)
  if (result.pricing && Array.isArray(result.pricing) && constraints.pricing) {
    result.pricing = result.pricing
      .slice(0, constraints.pricing.maxItems)
      .map(plan => ({
        ...plan,
        name: truncateText(plan.name || '', constraints.pricing!.name.maxChars),
        description: constrainText(plan.description || '', constraints.pricing!.description),
        features: (plan.features || [])
          .slice(0, constraints.pricing!.features.maxItems)
          .map(feature => 
            constraints.pricing!.features.maxCharsPerItem 
              ? truncateText(feature, constraints.pricing!.features.maxCharsPerItem)
              : feature
          )
      }))
  }
  
  return result
}

