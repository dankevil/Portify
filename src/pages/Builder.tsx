import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import {ArrowRight, ArrowLeft} from 'lucide-react'
import { FileUpload } from '../components/FileUpload'
import { AIGenerator } from '../components/AIGenerator'
import { lumi } from '../lib/lumi'
import toast from 'react-hot-toast'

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

export function Builder() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ fileName: string; fileUrl?: string; file: File }>>([])
  const [selectedTemplate, setSelectedTemplate] = useState('modern')
  const [tone, setTone] = useState<'professional' | 'friendly' | 'creative'>('professional')
  const [formData, setFormData] = useState<FormData>({
    name: '',
    title: '',
    about: '',
    skills: '',
    experience: '',
    projects: '',
    education: '',
    email: '',
    phone: '',
    website: '',
    linkedin: '',
    github: ''
  })

  const templates = [
    {
      id: 'modern',
      name: 'Modern',
      preview: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
      description: 'Clean, professional design with bold typography'
    },
    {
      id: 'minimal',
      name: 'Minimal',
      preview: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
      description: 'Ultra-clean layout with generous white space'
    },
    {
      id: 'creative',
      name: 'Creative',
      preview: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
      description: 'Bold, expressive design with dynamic elements'
    },
    {
      id: 'glassmorphism',
      name: 'Glassmorphism',
      preview: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
      description: 'Frosted glass effect with depth and transparency'
    },
    {
      id: 'gradient',
      name: 'Gradient',
      preview: 'https://images.pexels.com/photos/2310713/pexels-photo-2310713.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
      description: 'Vibrant gradients with smooth color transitions'
    },
    {
      id: 'neumorphism',
      name: 'Neumorphism',
      preview: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
      description: 'Soft shadows with tactile, 3D-like appearance'
    },
    {
      id: 'antux',
      name: 'Antux',
      preview: 'https://images.pexels.com/photos/1261427/pexels-photo-1261427.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
      description: 'Dark, modern portfolio with gradient accents and animations'
    },
    {
      id: 'developer',
      name: 'Developer',
      preview: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
      description: 'Professional developer portfolio with skills showcase, project filtering, and interactive elements'
    }
  ]

  const tones = [
    { id: 'professional', name: 'Professional', description: 'Formal and business-focused tone' },
    { id: 'friendly', name: 'Friendly', description: 'Approachable and personable voice' },
    { id: 'creative', name: 'Creative', description: 'Bold and innovative expression' }
  ]

  const handleFilesUploaded = (files: Array<{ fileName: string; fileUrl?: string; file: File }>) => {
    // Store files with File objects for AI processing
    setUploadedFiles(prev => [...prev, ...files])
    toast.success(`${files.length} file(s) uploaded and ready for AI processing`)
  }

  const handleAIAnalysis = (aiData: any) => {
    // Auto-fill form fields with AI-analyzed data
    if (aiData.name) {
      setFormData(prev => ({ ...prev, name: aiData.name }))
    }
    if (aiData.title) {
      setFormData(prev => ({ ...prev, title: aiData.title }))
    }
    if (aiData.about) {
      setFormData(prev => ({ ...prev, about: aiData.about }))
    }
    if (aiData.skills && Array.isArray(aiData.skills)) {
      setFormData(prev => ({ ...prev, skills: aiData.skills.join(', ') }))
    }
    if (aiData.experience && Array.isArray(aiData.experience)) {
      const expText = aiData.experience.map((exp: any) => 
        `${exp.role} at ${exp.company} (${exp.duration})\n${exp.description}`
      ).join('\n\n')
      setFormData(prev => ({ ...prev, experience: expText }))
    }
    if (aiData.projects && Array.isArray(aiData.projects)) {
      const projText = aiData.projects.map((proj: any) => 
        `${proj.name}\n${proj.description}\nTech: ${proj.technologies?.join(', ')}`
      ).join('\n\n')
      setFormData(prev => ({ ...prev, projects: projText }))
    }
    if (aiData.education && Array.isArray(aiData.education)) {
      const eduText = aiData.education.map((edu: any) => 
        `${edu.degree} - ${edu.institution} (${edu.year})`
      ).join('\n')
      setFormData(prev => ({ ...prev, education: eduText }))
    }
    if (aiData.contact?.email) {
      setFormData(prev => ({ ...prev, email: aiData.contact.email }))
    }
    if (aiData.contact?.phone) {
      setFormData(prev => ({ ...prev, phone: aiData.contact.phone }))
    }
    if (aiData.contact?.website) {
      setFormData(prev => ({ ...prev, website: aiData.contact.website }))
    }
    if (aiData.contact?.linkedin) {
      setFormData(prev => ({ ...prev, linkedin: aiData.contact.linkedin }))
    }
    if (aiData.contact?.github) {
      setFormData(prev => ({ ...prev, github: aiData.contact.github }))
    }
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleGenerated = async (content: any) => {
    try {
      // Save portfolio to backend
      const portfolio = await lumi.api.portfolios.create({
        title: `${content.name} - ${content.title}`,
        template: selectedTemplate,
        status: 'draft',
        content: {
          ...content,
          template: selectedTemplate
        }
      })

      toast.success('Portfolio created successfully!')

      // Navigate to editor with portfolio ID
      navigate(`/editor?id=${portfolio._id}`)
    } catch (error) {
      console.error('Save portfolio error:', error)
      toast.error('Failed to save portfolio to database')

      // Fallback to localStorage
      localStorage.setItem('portfolioData', JSON.stringify({
        ...content,
        template: selectedTemplate,
        images: {}
      }))
      navigate('/editor')
    }
  }

  const canProceedToStep2 = formData.name && formData.title
  const canProceedToStep3 = selectedTemplate && tone

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-black">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold tracking-tight">
              PORTIFY.AI
            </Link>
            <div className="flex items-center gap-6">
              <Link 
                to="/dashboard"
                className="text-sm hover:opacity-60 transition-opacity"
              >
                BACK TO DASHBOARD
              </Link>
              <Link 
                to="/admin"
                className="text-sm text-red-600 hover:opacity-60 transition-opacity"
              >
                ADMIN
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`w-8 h-8 border-2 flex items-center justify-center text-sm font-bold ${
                  step >= stepNumber ? 'bg-black text-white border-black' : 'border-gray-300'
                }`}>
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div className={`w-24 h-0.5 mx-4 ${
                    step > stepNumber ? 'bg-black' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>INPUT DATA</span>
            <span>CHOOSE TEMPLATE</span>
            <span>AI GENERATION</span>
          </div>
        </div>

        {/* Step 1: Data Input */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-3xl font-bold mb-8">INPUT YOUR DATA</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* File Upload */}
              <div>
                <h2 className="text-xl font-bold mb-6">UPLOAD RESUME/CV</h2>
                <FileUpload 
                  onFilesUploaded={handleFilesUploaded}
                  acceptedTypes={['.pdf', '.doc', '.docx', '.txt']}
                  maxSize={10 * 1024 * 1024}
                  multiple={true}
                  onAIAnalysis={handleAIAnalysis}
                  geminiApiKey={import.meta.env.VITE_GEMINI_API_KEY}
                />
                
                {uploadedFiles.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-sm font-medium mb-2">UPLOADED FILES:</h3>
                    <div className="space-y-2">
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="text-sm text-green-600">
                          ✓ {file.fileName} - Analyzed with AI
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 p-3 bg-green-50 border border-green-200">
                      <div className="text-sm text-green-800">
                        <strong>✨ AI Auto-Fill Complete:</strong> Form fields have been automatically populated from your resume using Gemini 2.5 Flash. Review and edit the fields below as needed.
                      </div>
                    </div>
                  </div>
                )}

                <div className="text-center my-8">
                  <div className="text-sm text-gray-500">OR</div>
                </div>
              </div>

              {/* Manual Input */}
              <div>
                <h2 className="text-xl font-bold mb-6">MANUAL INPUT</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">NAME *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">TITLE *</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                        placeholder="Frontend Developer"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">ABOUT</label>
                    <textarea
                      value={formData.about}
                      onChange={(e) => handleInputChange('about', e.target.value)}
                      rows={3}
                      className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                      placeholder="Brief description about yourself..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">SKILLS</label>
                    <textarea
                      value={formData.skills}
                      onChange={(e) => handleInputChange('skills', e.target.value)}
                      rows={2}
                      className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                      placeholder="React, Node.js, TypeScript, Python..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">EXPERIENCE</label>
                    <textarea
                      value={formData.experience}
                      onChange={(e) => handleInputChange('experience', e.target.value)}
                      rows={3}
                      className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                      placeholder="Senior Developer at Company A (2022-Present)&#10;Junior Developer at Company B (2020-2022)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">PROJECTS</label>
                    <textarea
                      value={formData.projects}
                      onChange={(e) => handleInputChange('projects', e.target.value)}
                      rows={3}
                      className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                      placeholder="E-commerce Platform - Built with React and Node.js&#10;Task Management App - Full-stack application"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">EMAIL</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">PHONE</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-12">
              <button
                onClick={() => canProceedToStep2 && setStep(2)}
                disabled={!canProceedToStep2}
                className={`px-8 py-3 font-medium transition-colors flex items-center gap-2 ${
                  canProceedToStep2 
                    ? 'bg-black text-white hover:bg-gray-800' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                NEXT: CHOOSE TEMPLATE
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Template Selection */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-3xl font-bold mb-8">CHOOSE TEMPLATE & TONE</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {templates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`border-2 cursor-pointer transition-colors ${
                    selectedTemplate === template.id ? 'border-black' : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <div className="aspect-video bg-gray-100 overflow-hidden">
                    <img 
                      src={template.preview} 
                      alt={template.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold mb-2">{template.name}</h3>
                    <p className="text-sm text-gray-600">{template.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-12">
              <h2 className="text-xl font-bold mb-6">AI CONTENT TONE</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {tones.map((toneOption) => (
                  <button
                    key={toneOption.id}
                    onClick={() => setTone(toneOption.id as 'professional' | 'friendly' | 'creative')}
                    className={`border-2 p-4 text-left transition-colors ${
                      tone === toneOption.id ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <div className="font-bold mb-2">{toneOption.name}</div>
                    <div className="text-sm text-gray-600">{toneOption.description}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="border border-gray-300 px-8 py-3 font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                BACK
              </button>
              <button
                onClick={() => canProceedToStep3 && setStep(3)}
                disabled={!canProceedToStep3}
                className={`px-8 py-3 font-medium transition-colors flex items-center gap-2 ${
                  canProceedToStep3 
                    ? 'bg-black text-white hover:bg-gray-800' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                NEXT: AI GENERATION
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: AI Generation */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <h1 className="text-3xl font-bold mb-8">AI PORTFOLIO GENERATION</h1>
            
            <div className="bg-gray-50 p-8 mb-8">
              <h2 className="text-xl font-bold mb-4">GENERATION SUMMARY</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                <div>
                  <div className="text-sm font-medium text-gray-600 mb-2">DATA SOURCE</div>
                  <div>
                    {uploadedFiles.length > 0 ? (
                      <div>
                        <div className="font-medium">{uploadedFiles.length} document(s) uploaded</div>
                        <div className="text-sm text-blue-600">AI analysis enabled</div>
                      </div>
                    ) : (
                      <div>Manual input</div>
                    )}
                    {formData.name && <div className="text-sm text-gray-500 mt-1">Name: {formData.name}</div>}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600 mb-2">TEMPLATE & TONE</div>
                  <div>
                    <div className="capitalize font-medium">{selectedTemplate} Template</div>
                    <div className="text-sm text-gray-500 capitalize">{tone} tone</div>
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600 mb-2">AI FEATURES</div>
                  <div className="text-sm space-y-1">
                    <div>✓ Content enhancement</div>
                    <div>✓ Professional formatting</div>
                    <div>✓ Template optimization</div>
                    {uploadedFiles.length > 0 && <div>✓ Document analysis</div>}
                  </div>
                </div>
              </div>
            </div>

            <AIGenerator 
              formData={formData}
              template={selectedTemplate}
              tone={tone}
              uploadedFiles={uploadedFiles}
              onGenerated={handleGenerated}
              geminiApiKey={import.meta.env.VITE_GEMINI_API_KEY}
            />

            <div className="flex justify-between mt-8">
              <button
                onClick={() => setStep(2)}
                className="border border-gray-300 px-8 py-3 font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                BACK
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
