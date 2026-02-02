import React from 'react'

// Stable ThemeControls: minimal, defensive, no hooks misuse
export default function ThemeControls({ theme = { mode: 'light' , primary: '#2563eb', font: 'Inter' }, setTheme = ()=>{}, previewMode='desktop', setPreviewMode = ()=>{} }){
  const presets = [
    { name: 'Blue', color: '#2563eb' },
    { name: 'Purple', color: '#7c3aed' },
    { name: 'Green', color: '#16a34a' },
    { name: 'Orange', color: '#f97316' },
    { name: 'Pink', color: '#ec4899' },
    { name: 'Dark', color: '#111827' }
  ]

  function chooseColor(c){
    setTheme(t => ({ ...(t||theme), primary: c, color: c }))
  }

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <label className="text-sm text-gray-500">Preview</label>
        <select value={previewMode} onChange={(e)=>setPreviewMode(e.target.value)} className="rounded-md border px-2 py-1">
          <option value="desktop">Desktop</option>
          <option value="mobile">Mobile</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        {presets.map(p=> (
          <button key={p.name} title={p.name} onClick={()=>chooseColor(p.color)} className="w-8 h-8 rounded-full border-2" style={{ background: p.color, borderColor: (theme.primary === p.color ? '#00000033' : 'transparent') }} />
        ))}
      </div>
    </div>
  )
}
