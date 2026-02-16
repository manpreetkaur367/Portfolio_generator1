import React from 'react'

// Enhanced ThemeControls with better UI/UX
export default function ThemeControls({ theme = { mode: 'light' , primary: '#2563eb', font: 'Inter' }, setTheme = ()=>{}, previewMode='desktop', setPreviewMode = ()=>{} }){
  const presets = [
    { name: 'Blue', color: '#2563eb', emoji: '💙' },
    { name: 'Purple', color: '#7c3aed', emoji: '💜' },
    { name: 'Green', color: '#16a34a', emoji: '💚' },
    { name: 'Orange', color: '#f97316', emoji: '🧡' },
    { name: 'Pink', color: '#ec4899', emoji: '💗' },
    { name: 'Teal', color: '#14b8a6', emoji: '💎' }
  ]

  function chooseColor(c){
    setTheme(prev => ({ ...(prev||theme), primary: c, color: c }))
  }

  function toggleDarkMode(){
    const currentMode = theme.mode || 'light'
    const newMode = currentMode === 'dark' ? 'light' : 'dark'
    console.log('Toggling dark mode:', currentMode, '→', newMode)
    setTheme(prev => ({ ...prev, mode: newMode }))
  }

  return (
    <div className="flex items-center gap-4">
      {/* Preview Mode Selector */}
      <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
        <button 
          onClick={() => setPreviewMode('desktop')}
          className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
            previewMode === 'desktop' 
              ? 'bg-white dark:bg-gray-800 shadow-sm text-gray-900 dark:text-white' 
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
          title="Desktop View"
        >
          🖥️
        </button>
        <button 
          onClick={() => setPreviewMode('mobile')}
          className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
            previewMode === 'mobile' 
              ? 'bg-white dark:bg-gray-800 shadow-sm text-gray-900 dark:text-white' 
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
          title="Mobile View"
        >
          📱
        </button>
      </div>

      {/* Color Presets */}
      <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-2">
        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium mr-1">Theme:</span>
        {presets.map(p=> (
          <button 
            key={p.name} 
            title={p.name} 
            onClick={()=>chooseColor(p.color)} 
            className={`w-9 h-9 rounded-lg border-2 transition-all transform hover:scale-110 hover:shadow-lg ${
              theme.primary === p.color ? 'border-white dark:border-gray-900 ring-2 ring-offset-2 ring-gray-400 scale-110' : 'border-transparent'
            }`}
            style={{ background: p.color }}
          >
            <span className="text-sm">{p.emoji}</span>
          </button>
        ))}
      </div>

      {/* Dark Mode Toggle */}
      <button
        onClick={toggleDarkMode}
        className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all flex items-center justify-center text-lg"
        title={theme.mode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {theme.mode === 'dark' ? '☀️' : '🌙'}
      </button>
    </div>
  )
}
