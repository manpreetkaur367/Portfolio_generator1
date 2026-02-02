import React, { useState, useEffect } from 'react'
import PortfolioForm from '../shared/PortfolioForm'
import LivePreview from '../shared/LivePreview'
import ToastContainer from '../ui/ToastContainer'
import ThemeControls from '../ui/ThemeControls'
import dummy from '../lib/dummy'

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

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-extrabold">Portfolio Builder</h1>
          <p className="mt-1 text-sm text-gray-500">Create a professional portfolio without writing code — live preview and AI-enhanced content.</p>
        </div>

        <div className="flex items-center gap-4">
          <ThemeControls theme={theme} setTheme={setTheme} previewMode={previewMode} setPreviewMode={setPreviewMode} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: form - takes 7/12 on large screens */}
        <div className="lg:col-span-7">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">
            <PortfolioForm data={data} onChange={setData} setToast={pushToast} />
          </div>
        </div>

        {/* Right column: preview - takes 5/12 */}
        <div className="lg:col-span-5">
          <div className="sticky top-6">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6">
              <LivePreview data={data} mode={previewMode} theme={theme} />
              <div className="mt-4 flex gap-3">
                <button onClick={()=>pushToast({type:'success', message:'Exported HTML'})} className="flex-1 px-4 py-2 rounded-lg text-white" style={{ background: `linear-gradient(90deg, ${theme.primary}, #7c3aed)` }}>Export HTML</button>
                <button onClick={()=>pushToast({type:'info', message:'React export ready'})} className="px-4 py-2 rounded-lg border border-gray-200">Export React</button>
                <button onClick={()=>pushToast({type:'info', message:'PDF export queued'})} className="px-4 py-2 rounded-lg border border-gray-200">Export PDF</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer toasts={toasts} />
    </div>
  )
}
