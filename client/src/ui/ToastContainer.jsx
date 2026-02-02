import React from 'react'

// Single, stable ToastContainer implementation
export default function ToastContainer({ toasts = [] }){
  if (!Array.isArray(toasts) || toasts.length === 0) return null
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-50">
      {toasts.map(t=> (
        <div key={t.id || Math.random()} className={`px-4 py-2 rounded-md shadow-md ${t.type==='error' ? 'bg-red-500 text-white' : t.type==='success' ? 'bg-green-500 text-white' : 'bg-white text-gray-900'}`}>
          {t.message || 'Notification'}
        </div>
      ))}
    </div>
  )
}
