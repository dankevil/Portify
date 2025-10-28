import { useState } from 'react'
import { Sparkles, Loader2, FileText, Brain, Wand2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { DocumentParser, ParsedDocument, OCRProgress } from '../utils/documentParser'
import { GeminiAnalyzer, AIEnhancedContent } from '../utils/geminiAnalyzer'
import { getTemplateConstraints, enforceConstraints } from '../utils/contentConstraints'

interface FormData {
  name: string
  title: string
  about: string
  skills: string
  experience: string
  projects: string
  education: string
  email: string
  phone: string
  website: string
  linkedin: string
  github: string
}

interface AIGeneratorProps {
  formData: FormData
  template: string
  tone: 'professional' | 'friendly' | 'creative'
  uploadedFiles: Array<{ fileName: string; fileUrl?: string; file: File }>
  onGenerated: (content: AIEnhancedContent) => void
  geminiApiKey?: string
}

type GenerationStep = 'idle' | 'parsing' | 'ocr' | 'analyzing' | 'enhancing' | 'complete'

export function AIGenerator({ formData, template, tone, uploadedFiles, onGenerated, geminiApiKey }: AIGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [currentStep, setCurrentStep] = useState<GenerationStep>('idle')
  const [progress, setProgress] = useState(0)
  const [ocrStatus, setOcrStatus] = useState('')

  const steps = {
    parsing: { label: 'PARSING DOCUMENTS', icon: FileText },
    ocr: { label: 'OCR PROCESSING', icon: FileText },
    analyzing: { label: 'ANALYZING CONTENT', icon: Brain },
    enhancing: { label: 'ENHANCING WITH GEMINI AI', icon: Wand2 }
  }

  const generateContent = async () => {
    setIsGenerating(true)
    setProgress(0)
    setOcrStatus('')

    try {
      const parsedDocuments: ParsedDocument[] = []
      
      // Step 1: Parse uploaded documents with OCR support
      if (uploadedFiles.length > 0) {
        setCurrentStep('parsing')
        setProgress(10)
        
        for (let i = 0; i < uploadedFiles.length; i++) {
          const uploadedFile = uploadedFiles[i]
          if (uploadedFile.file) {
            try {
              const isImage = uploadedFile.file.type.startsWith('image/')
              
              if (isImage) {
                setCurrentStep('ocr')
                setOcrStatus(`Processing ${uploadedFile.fileName}...`)
              }
              
              const parsed = await DocumentParser.parseFile(
                uploadedFile.file,
                (progress: OCRProgress) => {
                  setOcrStatus(`${progress.status}: ${Math.round(progress.progress * 100)}%`)
                  setProgress(10 + ((i + progress.progress) / uploadedFiles.length) * 30)
                }
              )
              
              parsedDocuments.push(parsed)
              toast.success(`Parsed ${uploadedFile.fileName}`)
            } catch (error) {
              console.warn(`Failed to parse ${uploadedFile.fileName}:`, error)
              toast.error(`Could not parse ${uploadedFile.fileName}`)
            }
          }
        }
        
        setProgress(40)
        setOcrStatus('')
      }

      // Step 2: Analyze and combine data
      setCurrentStep('analyzing')
      setProgress(50)
      
      const combinedData = combineFormAndDocuments(formData, parsedDocuments)
      
      setProgress(60)
      await new Promise(resolve => setTimeout(resolve, 500))

      // Step 3: Enhance with Gemini AI
      setCurrentStep('enhancing')
      setProgress(70)

      let enhancedContent: AIEnhancedContent
      
      if (geminiApiKey && geminiApiKey.trim().length > 0) {
        // Use real Gemini AI
        try {
          const analyzer = new GeminiAnalyzer(geminiApiKey)
          enhancedContent = await analyzer.enhanceContent(combinedData, template, tone)
          toast.success('Content enhanced with Gemini AI!')
        } catch (error) {
          console.error('Gemini AI error:', error)
          toast.error('Gemini AI failed, using fallback content')
          enhancedContent = await mockAIEnhancement(combinedData, template, tone)
        }
      } else {
        // Use mock AI for demo (no API key provided)
        console.log('No Gemini API key provided, using mock AI')
        toast('Using demo content generation (add Gemini API key for real AI)', { icon: '⚠️' })
        enhancedContent = await mockAIEnhancement(combinedData, template, tone)
      }
      
      setProgress(100)
      await new Promise(resolve => setTimeout(resolve, 500))

      setCurrentStep('complete')
      onGenerated(enhancedContent)
      toast.success('Portfolio content generated successfully!')
      
    } catch (error) {
      console.error('Generation error:', error)
      toast.error('Content generation failed')
    } finally {
      setIsGenerating(false)
      setTimeout(() => {
        setCurrentStep('idle')
        setProgress(0)
        setOcrStatus('')
      }, 2000)
    }
  }

  const combineFormAndDocuments = (formData: FormData, documents: ParsedDocument[]) => {
    // Combine form data with parsed document data
    const combinedExtractedData = documents.reduce((acc, doc) => {
      return {
        name: acc.name || doc.extractedData.name,
        email: acc.email || doc.extractedData.email,
        phone: acc.phone || doc.extractedData.phone,
        skills: [...(acc.skills || []), ...(doc.extractedData.skills || [])],
        experience: [...(acc.experience || []), ...(doc.extractedData.experience || [])],
        education: [...(acc.education || []), ...(doc.extractedData.education || [])],
        projects: [...(acc.projects || []), ...(doc.extractedData.projects || [])]
      }
    }, {} as any)

    return {
      text: documents.map(doc => doc.text).join('\n\n'),
      fileName: 'combined',
      fileType: 'combined',
      extractedData: {
        name: formData.name || combinedExtractedData.name,
        email: formData.email || combinedExtractedData.email,
        phone: formData.phone || combinedExtractedData.phone,
        skills: formData.skills ? 
          formData.skills.split(',').map(s => s.trim()) : 
          combinedExtractedData.skills,
        experience: formData.experience ? 
          [formData.experience] : 
          combinedExtractedData.experience,
        education: formData.education ? 
          [formData.education] : 
          combinedExtractedData.education,
        projects: formData.projects ? 
          [formData.projects] : 
          combinedExtractedData.projects
      }
    }
  }

  const servicesData = [
    {
      title: 'Web Development',
      description: 'Custom responsive websites and web applications built with modern technologies.',
      icon: 'Code2'
    },
    {
      title: 'App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android platforms.',
      icon: 'Briefcase'
    },
    {
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive user interfaces with focus on user experience.',
      icon: 'Award'
    },
    {
      title: 'Digital Marketing',
      description: 'Strategic online marketing solutions to grow your digital presence.',
      icon: 'Globe'
    }
  ]

  const testimonialsData = [
    {
      name: 'Sarah Johnson',
      role: 'Product Manager',
      company: 'Tech Solutions Inc',
      content: 'Outstanding work! Delivered the project on time and exceeded all expectations. Highly professional and creative approach.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'CEO',
      company: 'Innovation Labs',
      content: 'Exceptional technical skills and great communication. The final product was exactly what we needed.',
      rating: 5
    },
    {
      name: 'Emma Williams',
      role: 'Design Director',
      company: 'Creative Studio',
      content: 'Impressive attention to detail and innovative solutions. A pleasure to work with.',
      rating: 5
    }
  ]

  const pricingData = [
    {
      name: 'Website Development',
      price: '$1,999',
      description: 'Professional responsive website',
      features: [
        'Custom responsive design',
        'SEO optimization',
        'Content management',
        'Mobile friendly',
        '30 days support',
        'Performance optimization'
      ]
    },
    {
      name: 'Full Stack Application',
      price: '$4,999',
      description: 'Complete web application solution',
      features: [
        'Full-stack development',
        'Database integration',
        'API development',
        'User authentication',
        'Admin dashboard',
        '90 days support'
      ]
    }
  ]

  const mockAIEnhancement = async (data: any, template: string, tone: string): Promise<AIEnhancedContent> => {
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Mock enhanced content based on template and tone
    const toneEnhancements = {
      professional: {
        aboutPrefix: 'I am a dedicated professional with extensive experience in ',
        skillsBoost: 'Advanced proficiency in ',
        experienceBoost: 'Successfully delivered '
      },
      friendly: {
        aboutPrefix: 'Hi! I\'m passionate about ',
        skillsBoost: 'I love working with ',
        experienceBoost: 'I\'ve had the pleasure of '
      },
      creative: {
        aboutPrefix: 'I\'m a creative innovator specializing in ',
        skillsBoost: 'I craft experiences using ',
        experienceBoost: 'I\'ve pioneered solutions in '
      }
    }

    const enhancement = toneEnhancements[tone as keyof typeof toneEnhancements]

    const rawContent = {
      name: data.extractedData.name || 'John Doe',
      title: generateTitle(data.extractedData.skills, tone),
      about: generateAbout(data.extractedData, enhancement.aboutPrefix, tone),
      skills: enhanceSkills(data.extractedData.skills || []),
      experience: enhanceExperience(data.extractedData.experience || [], enhancement.experienceBoost, template),
      projects: enhanceProjects(data.extractedData.projects || [], template),
      education: enhanceEducation(data.extractedData.education || []),
      contact: {
        email: data.extractedData.email || 'contact@example.com',
        phone: data.extractedData.phone || '+1 (555) 123-4567',
        website: 'https://portfolio.example.com',
        linkedin: 'https://linkedin.com/in/johndoe',
        github: 'https://github.com/johndoe'
      }
    }
    
    // Add Antux-specific sections if applicable
    if (template === 'antux') {
      (rawContent as any).services = servicesData;
      (rawContent as any).testimonials = testimonialsData;
      (rawContent as any).pricing = pricingData;
    }

    // Enforce template-specific constraints
    return enforceConstraints(rawContent, template) as AIEnhancedContent
  }

  const generateTitle = (skills: string[] = [], tone: string): string => {
    const primarySkill = skills[0] || 'Technology'
    const titles = {
      professional: `Senior ${primarySkill} Specialist`,
      friendly: `${primarySkill} Enthusiast & Problem Solver`,
      creative: `Innovative ${primarySkill} Artist`
    }
    return titles[tone as keyof typeof titles] || 'Professional Developer'
  }

  const generateAbout = (data: any, prefix: string, tone: string): string => {
    const skills = data.skills?.slice(0, 3).join(', ') || 'technology'
    const suffix = tone === 'creative' ? 
      ' I believe in pushing boundaries and creating extraordinary digital experiences.' :
      tone === 'friendly' ?
      ' I love collaborating with teams to build amazing products that make a difference.' :
      ' I am committed to delivering exceptional results and driving innovation.'
    
    return `${prefix}${skills}.${suffix}`
  }

  const enhanceSkills = (skills: string[]): string[] => {
    if (skills.length === 0) {
      return ['JavaScript', 'React', 'Node.js', 'TypeScript', 'CSS', 'HTML', 'Git', 'API Development']
    }
    return [...new Set(skills)].slice(0, 12) // Remove duplicates and limit
  }

  const enhanceExperience = (experience: string[], boostPrefix: string, template: string) => {
    const constraints = getTemplateConstraints(template)
    const maxItems = constraints.experience.maxItems
    
    if (experience.length === 0) {
      return [
        {
          role: 'Senior Developer',
          company: 'Tech Innovation Corp',
          duration: '2022 - Present',
          description: `${boostPrefix}cutting-edge web applications using modern technologies.`,
          highlights: ['Led team of 5 developers', 'Improved performance by 40%', 'Implemented CI/CD pipeline']
        },
        {
          role: 'Full Stack Developer',
          company: 'Digital Solutions Ltd',
          duration: '2020 - 2022',
          description: `${boostPrefix}full-stack solutions for diverse clients.`,
          highlights: ['Built 15+ client applications', 'Mentored junior developers', 'Reduced deployment time by 60%']
        }
      ].slice(0, maxItems)
    }

    return experience.slice(0, maxItems).map((exp, index) => ({
      role: `Position ${index + 1}`,
      company: 'Company Name',
      duration: '2020 - Present',
      description: `${boostPrefix}${exp}`,
      highlights: ['Key achievement', 'Important milestone', 'Significant impact']
    }))
  }

  const enhanceProjects = (projects: string[], template: string) => {
    const templateStyles = {
      modern: 'cutting-edge',
      minimal: 'elegant',
      creative: 'innovative'
    }

    if (projects.length === 0) {
      return [
        {
          name: 'Portfolio Website',
          description: `A ${templateStyles[template as keyof typeof templateStyles]} portfolio showcasing my work and skills.`,
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
          highlights: ['Responsive design', 'SEO optimized', 'Fast loading'],
          link: 'https://portfolio.example.com'
        },
        {
          name: 'Web Application',
          description: `A full-featured web application with ${templateStyles[template as keyof typeof templateStyles]} design.`,
          technologies: ['Node.js', 'Express', 'MongoDB', 'React'],
          highlights: ['User authentication', 'Real-time features', 'Scalable architecture']
        }
      ]
    }

    return projects.map((proj, index) => ({
      name: `Project ${index + 1}`,
      description: `An ${templateStyles[template as keyof typeof templateStyles]} solution: ${proj}`,
      technologies: ['React', 'JavaScript', 'CSS'],
      highlights: ['Modern design', 'User-friendly', 'High performance']
    }))
  }

  const enhanceEducation = (education: string[]) => {
    if (education.length === 0) {
      return [
        {
          degree: 'Bachelor of Science in Computer Science',
          institution: 'Technology University',
          year: '2020',
          details: 'Graduated with honors, specializing in software development and system design.'
        }
      ]
    }

    return education.map((edu, index) => ({
      degree: `Degree ${index + 1}`,
      institution: 'Educational Institution',
      year: '2020',
      details: edu
    }))
  }
  

  return (
    <div className="text-center py-12">
      {isGenerating ? (
        <div>
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <Loader2 className="w-16 h-16 animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-xs font-bold">{Math.round(progress)}%</div>
              </div>
            </div>
          </div>
          
          <div className="text-xl font-bold mb-4">
            {currentStep === 'parsing' && 'PARSING DOCUMENTS'}
            {currentStep === 'ocr' && 'OCR PROCESSING'}
            {currentStep === 'analyzing' && 'ANALYZING CONTENT'}
            {currentStep === 'enhancing' && 'ENHANCING WITH GEMINI AI'}
            {currentStep === 'complete' && 'GENERATION COMPLETE'}
          </div>

          {ocrStatus && (
            <div className="text-sm text-gray-600 mb-4 font-medium">
              {ocrStatus}
            </div>
          )}

          <div className="flex items-center justify-center gap-8 mb-6">
            {Object.entries(steps).map(([key, step]) => {
              const StepIcon = step.icon
              const isActive = currentStep === key
              const stepOrder = ['parsing', 'ocr', 'analyzing', 'enhancing']
              const currentIndex = stepOrder.indexOf(currentStep)
              const stepIndex = stepOrder.indexOf(key)
              const isComplete = currentIndex > stepIndex
              
              return (
                <div key={key} className={`flex items-center gap-2 ${
                  isActive ? 'text-black' : isComplete ? 'text-green-600' : 'text-gray-400'
                }`}>
                  <StepIcon className="w-5 h-5" />
                  <span className="text-sm font-medium">{step.label}</span>
                </div>
              )
            })}
          </div>

          <div className="w-64 bg-gray-200 h-2 mx-auto mb-4">
            <div 
              className="bg-black h-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="text-gray-600 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            Powered by Google Gemini AI • {template} template • {tone} tone
          </div>
        </div>
      ) : (
        <div>
          <div className="mb-6">
            <h3 className="text-lg font-bold mb-2">READY TO GENERATE</h3>
            <div className="text-sm text-gray-600 space-y-1">
              {uploadedFiles.length > 0 && (
                <div>📄 {uploadedFiles.length} document(s) will be analyzed</div>
              )}
              <div>🎨 {template.charAt(0).toUpperCase() + template.slice(1)} template selected</div>
              <div>💬 {tone.charAt(0).toUpperCase() + tone.slice(1)} tone will be applied</div>
            </div>
          </div>
          
          <button
            onClick={generateContent}
            className="bg-black text-white px-8 py-3 font-medium hover:bg-gray-800 transition-colors flex items-center gap-2 mx-auto"
          >
            <Sparkles className="w-4 h-4" />
            GENERATE WITH AI
          </button>
        </div>
      )}
    </div>
  )
}

    