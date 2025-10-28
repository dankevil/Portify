import { motion } from 'framer-motion'

interface TemplatePreviewProps {
  template: string
  title: string
  name: string
}

export function TemplatePreview({ template, title, name }: TemplatePreviewProps) {
  const getTemplatePreview = (template: string) => {
    switch (template) {
      case 'modern':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-2 left-2 w-8 h-8 bg-blue-400 rounded-full"></div>
              <div className="absolute top-4 right-3 w-6 h-6 bg-purple-400 rounded-full"></div>
              <div className="absolute bottom-3 left-4 w-5 h-5 bg-pink-400 rounded-full"></div>
            </div>

            {/* Header section */}
            <div className="absolute top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-sm border-b border-gray-200">
              <div className="flex items-center justify-between p-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">P</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">{name}</div>
                    <div className="text-xs text-gray-600">{title}</div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="w-4 h-4 bg-blue-600 rounded"></div>
                  <div className="w-4 h-4 bg-purple-600 rounded"></div>
                  <div className="w-4 h-4 bg-pink-600 rounded"></div>
                </div>
              </div>
            </div>

            {/* Content area */}
            <div className="absolute top-16 left-0 right-0 bottom-0 p-2">
              <div className="grid grid-cols-2 gap-1 h-full">
                <div className="space-y-1">
                  <div className="h-8 bg-blue-100 rounded"></div>
                  <div className="h-6 bg-purple-100 rounded"></div>
                  <div className="h-4 bg-pink-100 rounded"></div>
                </div>
                <div className="space-y-1">
                  <div className="h-6 bg-gray-100 rounded"></div>
                  <div className="h-8 bg-blue-50 rounded"></div>
                  <div className="h-5 bg-purple-50 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'minimal':
        return (
          <div className="relative w-full h-full bg-white overflow-hidden">
            {/* Clean minimal design */}
            <div className="absolute inset-0 p-3">
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">M</span>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900">{name}</div>
                    <div className="text-xs text-gray-600">{title}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-2">
                  <div className="h-2 bg-gray-200 rounded-full w-3/4"></div>
                  <div className="h-2 bg-gray-200 rounded-full w-1/2"></div>
                  <div className="h-2 bg-gray-200 rounded-full w-2/3"></div>
                  <div className="grid grid-cols-3 gap-1 mt-4">
                    <div className="h-6 bg-gray-100 rounded"></div>
                    <div className="h-6 bg-gray-100 rounded"></div>
                    <div className="h-6 bg-gray-100 rounded"></div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex justify-center gap-2">
                  <div className="w-3 h-3 bg-black rounded-full"></div>
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'creative':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-purple-50 via-white to-pink-50 overflow-hidden">
            {/* Creative colorful design */}
            <div className="absolute inset-0 p-2">
              {/* Background shapes */}
              <div className="absolute top-1 right-1 w-6 h-6 bg-purple-200 rounded-full opacity-60"></div>
              <div className="absolute bottom-2 left-2 w-4 h-4 bg-pink-200 rounded-full opacity-60"></div>
              <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-yellow-200 rounded-full opacity-60"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-xs font-bold">C</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">{name}</div>
                    <div className="text-xs text-gray-600">{title}</div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex gap-1">
                    <div className="h-3 bg-purple-200 rounded-full flex-1"></div>
                    <div className="h-3 bg-pink-200 rounded-full w-8"></div>
                  </div>
                  <div className="h-2 bg-yellow-200 rounded-full w-2/3"></div>
                  <div className="flex gap-1 mt-2">
                    <div className="h-4 bg-purple-100 rounded"></div>
                    <div className="h-4 bg-pink-100 rounded"></div>
                    <div className="h-4 bg-yellow-100 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'glassmorphism':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-white via-gray-50 to-white overflow-hidden">
            {/* Glass morphism effect */}
            <div className="absolute inset-2">
              <div className="w-full h-full bg-white/20 backdrop-blur-sm rounded-lg border border-white/30 shadow-lg">
                <div className="p-2">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-black/20 rounded-full backdrop-blur-sm flex items-center justify-center">
                      <span className="text-black text-xs font-bold">G</span>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-900">{name}</div>
                      <div className="text-xs text-gray-600">{title}</div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="h-2 bg-black/10 rounded-full w-full"></div>
                    <div className="h-2 bg-black/10 rounded-full w-3/4"></div>
                    <div className="flex gap-1 mt-2">
                      <div className="h-3 bg-black/5 rounded w-6"></div>
                      <div className="h-3 bg-black/5 rounded w-8"></div>
                      <div className="h-3 bg-black/5 rounded w-5"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'gradient':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-orange-50 via-white to-red-50 overflow-hidden">
            {/* Gradient design */}
            <div className="absolute inset-0 p-2">
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-xs font-bold">G</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">{name}</div>
                    <div className="text-xs text-gray-600">{title}</div>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="space-y-1">
                    <div className="h-3 bg-gradient-to-r from-orange-200 to-red-200 rounded"></div>
                    <div className="h-2 bg-gradient-to-r from-yellow-200 to-orange-200 rounded w-4/5"></div>
                    <div className="h-2 bg-gradient-to-r from-red-200 to-pink-200 rounded w-2/3"></div>
                  </div>

                  <div className="flex gap-1 mt-3">
                    <div className="h-4 bg-gradient-to-r from-orange-100 to-red-100 rounded flex-1"></div>
                    <div className="h-4 bg-gradient-to-r from-yellow-100 to-orange-100 rounded flex-1"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'neumorphism':
        return (
          <div className="relative w-full h-full bg-gray-100 overflow-hidden">
            {/* Neumorphism design */}
            <div className="absolute inset-2">
              <div className="w-full h-full bg-gray-100 rounded-lg shadow-[inset_4px_4px_8px_rgba(0,0,0,0.1),inset_-4px_-4px_8px_rgba(255,255,255,0.9)]">
                <div className="p-2">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-gray-200 rounded-full shadow-[3px_3px_6px_rgba(0,0,0,0.1),-3px_-3px_6px_rgba(255,255,255,0.9)] flex items-center justify-center">
                      <span className="text-gray-700 text-xs font-bold">N</span>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-900">{name}</div>
                      <div className="text-xs text-gray-600">{title}</div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="h-2 bg-gray-200 rounded-full shadow-[inset_2px_2px_4px_rgba(0,0,0,0.1),inset_-2px_-2px_4px_rgba(255,255,255,0.9)] w-full"></div>
                    <div className="h-2 bg-gray-200 rounded-full shadow-[inset_2px_2px_4px_rgba(0,0,0,0.1),inset_-2px_-2px_4px_rgba(255,255,255,0.9)] w-3/4"></div>
                    <div className="flex gap-1 mt-2">
                      <div className="h-3 bg-gray-200 rounded shadow-[3px_3px_6px_rgba(0,0,0,0.1),-3px_-3px_6px_rgba(255,255,255,0.9)] flex-1"></div>
                      <div className="h-3 bg-gray-200 rounded shadow-[3px_3px_6px_rgba(0,0,0,0.1),-3px_-3px_6px_rgba(255,255,255,0.9)] w-6"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'antux':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden">
            {/* Antux design */}
            <div className="absolute inset-0 p-2">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="grid grid-cols-4 grid-rows-4 gap-1 h-full">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div key={i} className="bg-indigo-300 rounded-sm"></div>
                  ))}
                </div>
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-white text-xs font-bold">A</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">{name}</div>
                    <div className="text-xs text-gray-600">{title}</div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="h-2 bg-indigo-100 rounded w-full"></div>
                  <div className="h-2 bg-purple-100 rounded w-4/5"></div>
                  <div className="flex gap-1 mt-2">
                    <div className="h-4 bg-indigo-200 rounded"></div>
                    <div className="h-4 bg-purple-200 rounded"></div>
                    <div className="h-4 bg-pink-200 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return (
          <div className="relative w-full h-full bg-white flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-xs font-medium">{template} Template</div>
              <div className="text-xs">{name}</div>
            </div>
          </div>
        )
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="aspect-video rounded-lg overflow-hidden border-2 border-gray-200 shadow-sm"
    >
      {getTemplatePreview(template)}

      {/* Template name overlay */}
      <div className="absolute bottom-2 left-2">
        <span className="text-xs px-2 py-1 bg-black/70 text-white rounded-full capitalize">
          {template}
        </span>
      </div>
    </motion.div>
  )
}
