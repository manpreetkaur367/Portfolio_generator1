import React from 'react'
import { motion } from 'framer-motion'

// LivePreview renders a premium hero card and content sections.
export default function LivePreview({ data, mode='desktop', theme }){
  const frameClass = mode === 'mobile' ? 'w-80 mx-auto' : 'w-full'
  return (
    <div className={frameClass}>
      <motion.div initial={{ y: 6, opacity: 0 }} animate={{ y:0, opacity:1 }} transition={{ duration:0.35 }} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
        {/* Hero */}
        <div className="p-6 bg-gradient-to-r" style={{ background: `linear-gradient(90deg, var(--color-primary), rgba(124,58,237,0.9))` }}>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold text-white">{data.name?.split(' ')[0]?.[0]}</div>
            <div>
              <h2 className="text-3xl font-extrabold leading-tight text-white">{data.name}</h2>
              <p className="text-sm text-white/90 mt-1">{data.role}</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {(data.skills || []).slice(0,8).map(s=> (
              <span key={s} className="text-sm bg-white/20 text-white px-3 py-1 rounded-full backdrop-blur-sm">{s}</span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <section>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">About</h3>
            <p className="mt-2 text-gray-700 dark:text-gray-300 text-sm">{data.about}</p>
          </section>

          <section className="mt-6">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">Projects</h3>
            <div className="mt-3 grid grid-cols-1 gap-3">
              {(data.projects || []).map((p, idx) => (
                <motion.div key={idx} whileHover={{ y:-4 }} className="border rounded-xl p-3 hover:shadow-md transition bg-gray-50 dark:bg-gray-900">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-gray-100">{p.title}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">{p.description}</div>
                    </div>
                    <div className="text-xs text-gray-400">{(p.tech || []).slice(0,3).join(', ')}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="mt-6 grid grid-cols-1 gap-3">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Experience</h3>
              <div className="mt-2 text-sm text-gray-700 dark:text-gray-300">{(data.experience||[]).map(e=>`${e.role} @ ${e.company} (${e.years})`).join(' · ')}</div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Education</h3>
              <div className="mt-2 text-sm text-gray-700 dark:text-gray-300">{(data.education||[]).map(e=>`${e.degree}, ${e.school} (${e.years})`).join(' · ')}</div>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  )
}
