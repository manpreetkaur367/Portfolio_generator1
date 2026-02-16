import React, { useState, useEffect } from 'react'
import PortfolioForm from '../shared/PortfolioForm'
import LivePreview from '../shared/LivePreview'
import ToastContainer from '../ui/ToastContainer'
import ThemeControls from '../ui/ThemeControls'
import dummy from '../lib/dummy'
import { downloadHTML, downloadReact, downloadPDF } from '../lib/exportUtils'

// Dashboard provides a two-column layout: left = editable form, right = live preview.
export default function Dashboard(){
  // initial state seeded with sample/dummy data
  const [data, setData] = useState(dummy)
  const [previewMode, setPreviewMode] = useState('desktop') // 'mobile' | 'desktop'
  const [theme, setTheme] = useState({ mode: 'light', primary: '#2563eb', font: 'Inter' })
  const [toasts, setToasts] = useState([])

  // Apply theme to body (simple approach)
  useEffect(()=>{
    // apply primary color variable (support legacy `color` key)
    const color = theme.primary || theme.color || '#2563eb'
    document.documentElement.style.setProperty('--color-primary', color)
    // toggle Tailwind's dark class when mode === 'dark' (Tailwind should be configured with darkMode: 'class')
    if (theme.mode === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    // apply font family
    if (theme.font) document.body.style.fontFamily = theme.font
    // merge theme into active data so saves include the selected color
    setData(d => ({ ...(d||{}), theme: { ...(d?.theme||{}), ...theme, primary: color } }))
  },[theme])

  // helper to show toast messages
  function pushToast(t){
    const id = Date.now()
    setToasts(prev => [...prev, Object.assign({ id }, t)])
    setTimeout(()=> setToasts(prev => prev.filter(x=>x.id!==id)), 4000)
  }

  // Export handlers
  function handleExportHTML() {
    try {
      downloadHTML(data, theme)
      pushToast({ type: 'success', message: 'HTML file downloaded!' })
    } catch (error) {
      pushToast({ type: 'error', message: 'Failed to export HTML' })
    }
  }

  function handleExportReact() {
    try {
      downloadReact(data, theme)
      pushToast({ type: 'success', message: 'React component downloaded!' })
    } catch (error) {
      pushToast({ type: 'error', message: 'Failed to export React' })
    }
  }

  function handleExportPDF() {
    try {
      downloadPDF(data)
      pushToast({ type: 'info', message: 'Opening print dialog for PDF...' })
    } catch (error) {
      pushToast({ type: 'error', message: 'Failed to open print dialog' })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Enhanced Header with glassmorphism */}
      <div className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 border-b border-gray-200/50 dark:border-gray-700/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-xl shadow-lg" style={{ background: `linear-gradient(135deg, ${theme.primary}, #7c3aed)` }}>
                ✨
              </div>
              <div>
                <h1 className="text-2xl font-black bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
                  AI Portfolio Builder
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Create stunning portfolios in minutes</p>
              </div>
            </div>

            <ThemeControls theme={theme} setTheme={setTheme} previewMode={previewMode} setPreviewMode={setPreviewMode} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left column: form - enhanced card */}
          <div className="lg:col-span-7">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-8 hover:shadow-3xl transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ background: `linear-gradient(135deg, ${theme.primary}, #7c3aed)` }}>
                  ✏️
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Edit Your Portfolio</h2>
              </div>
              <PortfolioForm data={data} onChange={setData} setToast={pushToast} />
            </div>
          </div>

          {/* Right column: preview - enhanced sticky card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-6 hover:shadow-3xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ background: `linear-gradient(135deg, ${theme.primary}, #7c3aed)` }}>
                      👁️
                    </div>
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">Live Preview</h2>
                  </div>
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                </div>
                
                <LivePreview data={data} mode={previewMode} theme={theme} />
                
                {/* Enhanced Export Buttons */}
                <div className="mt-6 space-y-3">
                  <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Export Options</div>
                  <button 
                    onClick={handleExportHTML} 
                    className="w-full group relative px-6 py-3 rounded-xl text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 overflow-hidden"
                    style={{ background: `linear-gradient(135deg, ${theme.primary}, #7c3aed)` }}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <span>📄</span>
                      <span>Export as HTML</span>
                    </span>
                    <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                  </button>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={handleExportReact} 
                      className="group px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500 bg-white dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                      <span className="flex items-center justify-center gap-2">
                        <span>⚛️</span>
                        <span className="text-sm">React</span>
                      </span>
                    </button>
                    
                    <button 
                      onClick={handleExportPDF} 
                      className="group px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 hover:border-purple-400 dark:hover:border-purple-500 bg-white dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                      <span className="flex items-center justify-center gap-2">
                        <span>📑</span>
                        <span className="text-sm">PDF</span>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer toasts={toasts} />
    </div>
  )
}
