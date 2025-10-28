import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import {Upload, FileText, X, CheckCircle, AlertCircle, Sparkles} from 'lucide-react'
import toast from 'react-hot-toast'
import { DocumentParser } from '../utils/documentParser'
import { GeminiAnalyzer } from '../utils/geminiAnalyzer'
import { lumi } from '../lib/lumi'

interface UploadedFile {
  file: File
  status: 'uploading' | 'success' | 'error'
  url?: string
  error?: string
}

interface FileUploadProps {
  onFilesUploaded: (files: { fileName: string; fileUrl?: string; file: File }[]) => void
  acceptedTypes?: string[]
  maxSize?: number
  multiple?: boolean
  className?: string
  uploadToServer?: boolean // For images that need server storage
  onAIAnalysis?: (parsedData: any) => void // Callback for AI-analyzed data
  geminiApiKey?: string // Gemini API key for AI analysis
}

export function FileUpload({ 
  onFilesUploaded, 
  acceptedTypes = ['.pdf', '.doc', '.docx', '.txt'],
  maxSize = 10 * 1024 * 1024, // 10MB
  multiple = true,
  className = '',
  uploadToServer = false,
  onAIAnalysis,
  geminiApiKey
}: FileUploadProps) {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    // Validate files
    const validFiles = acceptedFiles.filter(file => {
      if (file.size > maxSize) {
        toast.error(`${file.name} is too large (max ${maxSize / 1024 / 1024}MB)`)
        return false
      }
      return true
    })

    if (validFiles.length === 0) return

    // Add files to state with uploading status
    const newFiles: UploadedFile[] = validFiles.map(file => ({
      file,
      status: 'uploading'
    }))

    setUploadedFiles(prev => [...prev, ...newFiles])

    try {
      if (uploadToServer) {
        // Upload images to server using lumi API
        const results = await lumi.tools.file.upload(validFiles)

        setUploadedFiles(prev =>
          prev.map((uploadedFile, index) => ({
            ...uploadedFile,
            status: 'success',
            url: results[index]?.url
          }))
        )

        onFilesUploaded(validFiles.map((file, index) => ({
          fileName: file.name,
          fileUrl: results[index]?.url,
          file
        })))
        toast.success(`${validFiles.length} file(s) uploaded successfully`)
      } else {
        // For resumes/documents, just store File objects locally for AI processing
        setUploadedFiles(prev => 
          prev.map(uploadedFile => ({
            ...uploadedFile,
            status: 'success'
          }))
        )

        // Pass File objects directly to parent for AI processing
        onFilesUploaded(validFiles.map(file => ({ 
          fileName: file.name, 
          file 
        })))
        toast.success(`${validFiles.length} file(s) ready for processing`)

        // Trigger AI analysis if API key and callback are provided
        if (geminiApiKey && onAIAnalysis && validFiles.length > 0) {
          analyzeWithAI(validFiles[0]) // Analyze the first file
        }
      }

    } catch (error) {
      console.error('Upload error:', error)
      toast.error('Upload failed')
      
      // Update all files to error status
      setUploadedFiles(prev =>
        prev.map(file => ({
          ...file,
          status: 'error',
          error: 'Upload failed'
        }))
      )
    }
  }, [maxSize, onFilesUploaded, uploadToServer])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/gif': ['.gif'],
      'image/webp': ['.webp']
    },
    multiple,
    maxSize
  })

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const analyzeWithAI = async (file: File) => {
    if (!geminiApiKey || !onAIAnalysis) {
      console.warn('AI analysis skipped: missing API key or callback')
      return
    }

    setIsAnalyzing(true)
    try {
      toast.loading('Analyzing resume with AI...', { id: 'ai-analysis' })
      
      console.log(`Starting AI analysis for file: ${file.name}`)
      
      // Parse the document
      const parsedDoc = await DocumentParser.parseFile(file)
      
      console.log(`Document parsed successfully. Text length: ${parsedDoc.text.length}`)
      
      if (!parsedDoc.text || parsedDoc.text.trim().length < 10) {
        throw new Error('Document appears to be empty or could not be read. Please ensure the PDF contains readable text.')
      }
      
      // Analyze with Gemini AI
      const analyzer = new GeminiAnalyzer(geminiApiKey)
      const aiData = await analyzer.parseResumeToFormData(parsedDoc)
      
      console.log('AI analysis completed successfully')
      
      // Pass the analyzed data to parent
      onAIAnalysis(aiData)
      
      toast.success('Resume analyzed! Form fields auto-filled.', { id: 'ai-analysis' })
    } catch (error) {
      console.error('AI analysis error:', error)
      
      let errorMessage = 'AI analysis failed. You can still fill manually.'
      
      if (error instanceof Error) {
        if (error.message.includes('API key')) {
          errorMessage = 'Invalid API key. Please check your Gemini API key.'
        } else if (error.message.includes('empty') || error.message.includes('readable text')) {
          errorMessage = error.message
        } else if (error.message.includes('parse')) {
          errorMessage = 'Failed to read the document. Please try a different file format.'
        } else if (error.message.includes('quota') || error.message.includes('rate limit')) {
          errorMessage = 'API quota exceeded. Please try again later.'
        }
      }
      
      toast.error(errorMessage, { id: 'ai-analysis', duration: 5000 })
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className={className}>
      <div
        {...getRootProps()}
        className={`border-2 border-dashed p-8 text-center cursor-pointer transition-colors ${
          isDragActive 
            ? 'border-black bg-gray-50' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <div className="text-lg font-medium mb-2">
          {isDragActive ? 'DROP FILES HERE' : 'DRAG FILES HERE'}
        </div>
        <div className="text-sm text-gray-600">
          or click to browse
          <br />
          {acceptedTypes.join(', ').toUpperCase()} (max {maxSize / 1024 / 1024}MB)
        </div>
      </div>

      {uploadedFiles.length > 0 && (
        <div className="mt-6 space-y-2">
          {uploadedFiles.map((uploadedFile, index) => (
            <div key={index} className="flex items-center justify-between bg-gray-50 p-3">
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4" />
                <span className="text-sm">{uploadedFile.file.name}</span>
                {uploadedFile.status === 'uploading' && (
                  <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                )}
                {uploadedFile.status === 'success' && (
                  <CheckCircle className="w-4 h-4 text-green-600" />
                )}
                {uploadedFile.status === 'error' && (
                  <AlertCircle className="w-4 h-4 text-red-600" />
                )}
              </div>
              <button
                onClick={() => removeFile(index)}
                className="text-red-500 hover:text-red-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
          
          {isAnalyzing && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
              <span className="text-sm text-blue-800">AI is analyzing your resume...</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
