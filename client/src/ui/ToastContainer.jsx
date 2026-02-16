import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Enhanced ToastContainer with animations and better design
export default function ToastContainer({ toasts = [] }){
  if (!Array.isArray(toasts) || toasts.length === 0) return null
  
  const getToastStyle = (type) => {
    switch(type) {
      case 'error':
        return 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-500/50'
      case 'success':
        return 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/50'
      case 'info':
        return 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/50'
      default:
        return 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-xl border border-gray-200 dark:border-gray-700'
    }
  }

  const getIcon = (type) => {
    switch(type) {
      case 'error': return '❌'
      case 'success': return '✅'
      case 'info': return 'ℹ️'
      default: return '📢'
    }
  }

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50 pointer-events-none">
      <AnimatePresence>
        {toasts.map(t=> (
          <motion.div 
            key={t.id || Math.random()}
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className={`px-6 py-4 rounded-xl backdrop-blur-sm pointer-events-auto ${getToastStyle(t.type)} flex items-center gap-3 min-w-[300px] max-w-md`}
          >
            <span className="text-2xl">{getIcon(t.type)}</span>
            <div className="flex-1">
              <div className="font-semibold">{t.message || 'Notification'}</div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
