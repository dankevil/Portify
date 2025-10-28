import mammoth from 'mammoth'
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'
import Tesseract from 'tesseract.js'

export interface ParsedDocument {
  text: string
  fileName: string
  fileType: string
  extractedData: {
    name?: string
    email?: string
    phone?: string
    skills?: string[]
    experience?: string[]
    education?: string[]
    projects?: string[]
  }
}

export interface OCRProgress {
  status: string
  progress: number
}

export class DocumentParser {
  static async parseFile(file: File, onOCRProgress?: (progress: OCRProgress) => void): Promise<ParsedDocument> {
    const fileName = file.name
    const fileType = file.type || this.getFileTypeFromName(fileName)
    
    let text = ''
    
    try {
      // Check if file is an image
      if (fileType.startsWith('image/')) {
        text = await this.parseImage(file, onOCRProgress)
      } else {
        switch (fileType) {
          case 'application/pdf':
            text = await this.parsePDF(file)
            // If PDF parsing returned empty or very short text, try OCR
            if (text.trim().length < 50) {
              console.log('PDF has minimal text, attempting OCR...')
              text = await this.parseImagePDF(file, onOCRProgress)
            }
            break
          case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
          case 'application/msword':
            text = await this.parseWord(file)
            break
          case 'text/plain':
            text = await this.parseText(file)
            break
          default:
            throw new Error(`Unsupported file type: ${fileType}`)
        }
      }

      const extractedData = this.extractStructuredData(text)

      return {
        text,
        fileName,
        fileType,
        extractedData
      }
    } catch (error) {
      console.error('Document parsing error:', error)
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      throw new Error(`Failed to parse ${fileName}: ${errorMessage}`)
    }
  }

  private static async parsePDF(file: File): Promise<string> {
    try {
      // Set worker source for PDF.js - using local worker for CORS compatibility
      if (!GlobalWorkerOptions.workerSrc) {
        GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'
      }
      
      const arrayBuffer = await file.arrayBuffer()
      const loadingTask = getDocument({ data: arrayBuffer })
      const pdf = await loadingTask.promise
      let fullText = ''
      
      console.log(`PDF loaded successfully: ${pdf.numPages} pages`)
      
      for (let i = 1; i <= pdf.numPages; i++) {
        try {
          const page = await pdf.getPage(i)
          const textContent = await page.getTextContent()
          const pageText = textContent.items
            .map((item: any) => {
              if ('str' in item) {
                return item.str
              }
              return ''
            })
            .filter(text => text.length > 0)
            .join(' ')
          
          if (pageText.trim()) {
            fullText += pageText + '\n'
          }
          
          console.log(`Page ${i}/${pdf.numPages} parsed: ${pageText.length} characters`)
        } catch (pageError) {
          console.warn(`Failed to parse page ${i}:`, pageError)
          // Continue with other pages even if one fails
        }
      }
      
      console.log(`PDF parsing complete: ${fullText.length} total characters extracted`)
      return fullText.trim()
    } catch (error) {
      console.error('PDF parsing error:', error)
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      throw new Error(`Failed to parse PDF file: ${errorMessage}`)
    }
  }

  private static async parseWord(file: File): Promise<string> {
    const arrayBuffer = await file.arrayBuffer()
    const result = await mammoth.extractRawText({ arrayBuffer })
    return result.value
  }

  private static async parseText(file: File): Promise<string> {
    return await file.text()
  }

  private static async parseImage(file: File, onProgress?: (progress: OCRProgress) => void): Promise<string> {
    try {
      console.log('Starting OCR for image:', file.name)
      
      const { data: { text } } = await Tesseract.recognize(
        file,
        'eng',
        {
          logger: (m) => {
            if (onProgress && m.status) {
              onProgress({
                status: m.status,
                progress: m.progress || 0
              })
            }
          }
        }
      )
      
      console.log('OCR completed successfully')
      return text
    } catch (error) {
      console.error('OCR error:', error)
      throw new Error('Failed to perform OCR on image')
    }
  }

  private static async parseImagePDF(file: File, onProgress?: (progress: OCRProgress) => void): Promise<string> {
    try {
      // Convert PDF pages to images and perform OCR
      console.log('Starting OCR for scanned PDF:', file.name)

      if (!GlobalWorkerOptions.workerSrc) {
        GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'
      }
      
      const arrayBuffer = await file.arrayBuffer()
      const loadingTask = getDocument({ data: arrayBuffer })
      const pdf = await loadingTask.promise
      let fullText = ''
      
      const maxPages = Math.min(pdf.numPages, 5) // Limit to 5 pages for performance
      console.log(`Processing ${maxPages} page(s) with OCR`)
      
      for (let i = 1; i <= maxPages; i++) {
        try {
          const page = await pdf.getPage(i)
          const viewport = page.getViewport({ scale: 2.0 })
          
          // Create canvas to render PDF page
          const canvas = document.createElement('canvas')
          const context = canvas.getContext('2d')
          if (!context) {
            console.warn(`Failed to get canvas context for page ${i}`)
            continue
          }
          
          canvas.width = viewport.width
          canvas.height = viewport.height
          
          await page.render({
            canvasContext: context,
            viewport: viewport,
            canvas: canvas
          }).promise
          
          // Convert canvas to blob
          const blob = await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob((blob) => {
              if (blob) {
                resolve(blob)
              } else {
                reject(new Error('Failed to convert canvas to blob'))
              }
            }, 'image/png')
          })
          
          // Perform OCR on the image
          console.log(`Performing OCR on page ${i}/${maxPages}`)
          const { data: { text } } = await Tesseract.recognize(
            blob,
            'eng',
            {
              logger: (m) => {
                if (onProgress && m.status) {
                  onProgress({
                    status: `${m.status} (page ${i}/${maxPages})`,
                    progress: ((i - 1) / maxPages + (m.progress || 0) / maxPages)
                  })
                }
              }
            }
          )
          
          if (text.trim()) {
            fullText += text + '\n\n'
            console.log(`Page ${i} OCR completed: ${text.length} characters`)
          }
        } catch (pageError) {
          console.error(`OCR failed for page ${i}:`, pageError)
          // Continue with other pages
        }
      }
      
      console.log('PDF OCR completed successfully')
      return fullText.trim()
    } catch (error) {
      console.error('PDF OCR error:', error)
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      throw new Error(`Failed to perform OCR on PDF: ${errorMessage}`)
    }
  }

  private static getFileTypeFromName(fileName: string): string {
    const extension = fileName.toLowerCase().split('.').pop()
    switch (extension) {
      case 'pdf': return 'application/pdf'
      case 'doc': return 'application/msword'
      case 'docx': return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      case 'txt': return 'text/plain'
      case 'png': return 'image/png'
      case 'jpg':
      case 'jpeg': return 'image/jpeg'
      case 'gif': return 'image/gif'
      case 'webp': return 'image/webp'
      case 'bmp': return 'image/bmp'
      case 'tiff':
      case 'tif': return 'image/tiff'
      default: return 'unknown'
    }
  }

  private static extractStructuredData(text: string): ParsedDocument['extractedData'] {
    const data: ParsedDocument['extractedData'] = {}

    // Extract email
    const emailMatch = text.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/)
    if (emailMatch) data.email = emailMatch[0]

    // Extract phone
    const phoneMatch = text.match(/(\+\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/)
    if (phoneMatch) data.phone = phoneMatch[0]

    // Extract name (first line or after common patterns)
    const namePatterns = [
      /^([A-Z][a-z]+ [A-Z][a-z]+)/m,
      /Name:?\s*([A-Z][a-z]+ [A-Z][a-z]+)/i
    ]
    for (const pattern of namePatterns) {
      const match = text.match(pattern)
      if (match) {
        data.name = match[1]
        break
      }
    }

    // Extract skills
    const skillsSection = this.extractSection(text, ['skills', 'technical skills', 'technologies'])
    if (skillsSection) {
      data.skills = this.parseSkills(skillsSection)
    }

    // Extract experience
    const experienceSection = this.extractSection(text, ['experience', 'work experience', 'employment'])
    if (experienceSection) {
      data.experience = this.parseExperience(experienceSection)
    }

    // Extract education
    const educationSection = this.extractSection(text, ['education', 'academic background'])
    if (educationSection) {
      data.education = this.parseEducation(educationSection)
    }

    // Extract projects
    const projectsSection = this.extractSection(text, ['projects', 'portfolio', 'work samples'])
    if (projectsSection) {
      data.projects = this.parseProjects(projectsSection)
    }

    return data
  }

  private static extractSection(text: string, sectionNames: string[]): string | null {
    for (const sectionName of sectionNames) {
      const regex = new RegExp(`${sectionName}:?\\s*([\\s\\S]*?)(?=\\n[A-Z][A-Z\\s]+:|$)`, 'i')
      const match = text.match(regex)
      if (match) return match[1].trim()
    }
    return null
  }

  private static parseSkills(skillsText: string): string[] {
    return skillsText
      .split(/[,\n•·-]/)
      .map(skill => skill.trim())
      .filter(skill => skill.length > 0 && skill.length < 50)
  }

  private static parseExperience(experienceText: string): string[] {
    return experienceText
      .split(/\n(?=[A-Z])|(?=\d{4}[-–]\d{4})|(?=\d{4}[-–]Present)/)
      .map(exp => exp.trim())
      .filter(exp => exp.length > 10)
  }

  private static parseEducation(educationText: string): string[] {
    return educationText
      .split(/\n(?=[A-Z])|(?=\d{4})/)
      .map(edu => edu.trim())
      .filter(edu => edu.length > 5)
  }

  private static parseProjects(projectsText: string): string[] {
    return projectsText
      .split(/\n(?=[A-Z])|(?=Project:)|(?=•)/)
      .map(proj => proj.trim())
      .filter(proj => proj.length > 10)
  }
}
