import React from 'react'
import { motion } from 'framer-motion'

// Enhanced LivePreview with modern design
export default function LivePreview({ data, mode='desktop', theme }){
  const frameClass = mode === 'mobile' ? 'w-80 mx-auto' : 'w-full'
  
  return (
    <div className={frameClass}>
      <motion.div 
        initial={{ y: 10, opacity: 0 }} 
        animate={{ y:0, opacity:1 }} 
        transition={{ duration:0.4, ease: 'easeOut' }} 
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden ring-1 ring-gray-200 dark:ring-gray-700"
      >
        {/* Enhanced Hero Section */}
        <div className="relative p-8 overflow-hidden" style={{ background: `linear-gradient(135deg, ${theme?.primary || '#2563eb'}, #7c3aed, #ec4899)` }}>
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-20 h-20 rounded-2xl bg-white/30 backdrop-blur-md flex items-center justify-center text-3xl font-black text-white shadow-2xl ring-4 ring-white/30"
              >
                {data.name?.split(' ').map(n => n[0]).join('').slice(0,2) || '👤'}
              </motion.div>
              <div>
                <motion.h2 
                  initial={{ x: -20 }} 
                  animate={{ x: 0 }}
                  className="text-4xl font-black leading-tight text-white drop-shadow-lg"
                >
                  {data.name || 'Your Name'}
                </motion.h2>
                <motion.p 
                  initial={{ x: -20 }} 
                  animate={{ x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-lg text-white/95 mt-1 font-medium"
                >
                  {data.role || 'Your Role'}
                </motion.p>
              </div>
            </div>
            
            {/* Skills Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {(data.skills || []).slice(0,8).map((s, i)=> (
                <motion.span 
                  key={s}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="text-sm bg-white/30 backdrop-blur-md text-white px-4 py-2 rounded-full font-medium shadow-lg border border-white/20"
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="p-6 space-y-6">
          {/* About Section */}
          {data.about && (
            <motion.section 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                <span className="text-xl">📖</span>
                About
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{data.about}</p>
            </motion.section>
          )}

          {/* Projects Section */}
          {(data.projects || []).length > 0 && (
            <motion.section
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                <span className="text-xl">🚀</span>
                Projects
              </h3>
              <div className="space-y-3">
                {(data.projects || []).map((p, idx) => (
                  <motion.div 
                    key={idx} 
                    whileHover={{ scale: 1.02, y: -2 }} 
                    className="group relative border-2 border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:border-purple-400 dark:hover:border-purple-500 transition-all bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 shadow-sm hover:shadow-lg"
                  >
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-2xl">✨</span>
                    </div>
                    <div className="font-bold text-gray-900 dark:text-gray-100 mb-1 flex items-center gap-2">
                      <span className="text-lg">💼</span>
                      {p.title || 'Project Title'}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                      {p.description || 'Project description'}
                    </div>
                    {p.tech?.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {(p.tech || []).map((t, i) => (
                          <span key={i} className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-md font-medium">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* Experience Section */}
          {(data.experience || []).length > 0 && (
            <motion.section
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                <span className="text-xl">💼</span>
                Experience
              </h3>
              <div className="space-y-3">
                {(data.experience || []).map((e, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ x: 4 }}
                    className="border-l-4 pl-4 py-2 hover:border-blue-500 transition-colors" 
                    style={{ borderColor: theme?.primary || '#2563eb' }}
                  >
                    <div className="font-semibold text-gray-900 dark:text-gray-100">{e.role || 'Role'}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {e.company || 'Company'} • {e.duration || 'Duration'}
                    </div>
                    {e.description && (
                      <div className="text-sm text-gray-700 dark:text-gray-300 mt-1">{e.description}</div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* Education Section */}
          {(data.education || []).length > 0 && (
            <motion.section
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                <span className="text-xl">🎓</span>
                Education
              </h3>
              <div className="space-y-3">
                {(data.education || []).map((e, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ x: 4 }}
                    className="border-l-4 border-green-500 pl-4 py-2 hover:border-green-600 transition-colors"
                  >
                    <div className="font-semibold text-gray-900 dark:text-gray-100">{e.degree || 'Degree'}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {e.institution || 'Institution'} • {e.year || 'Year'}
                    </div>
                    {e.description && (
                      <div className="text-sm text-gray-700 dark:text-gray-300 mt-1">{e.description}</div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* Contact Section */}
          {data.contact && Object.keys(data.contact).some(k => data.contact[k]) && (
            <motion.section
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="pt-4 border-t-2 border-gray-200 dark:border-gray-700"
            >
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                <span className="text-xl">📬</span>
                Contact
              </h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {data.contact.email && (
                  <div className="flex items-center gap-2">
                    <span>✉️</span>
                    <span className="text-gray-700 dark:text-gray-300 truncate">{data.contact.email}</span>
                  </div>
                )}
                {data.contact.phone && (
                  <div className="flex items-center gap-2">
                    <span>📞</span>
                    <span className="text-gray-700 dark:text-gray-300">{data.contact.phone}</span>
                  </div>
                )}
                {data.contact.linkedin && (
                  <div className="flex items-center gap-2">
                    <span>💼</span>
                    <span className="text-gray-700 dark:text-gray-300 truncate">{data.contact.linkedin}</span>
                  </div>
                )}
                {data.contact.github && (
                  <div className="flex items-center gap-2">
                    <span>🐙</span>
                    <span className="text-gray-700 dark:text-gray-300 truncate">{data.contact.github}</span>
                  </div>
                )}
                {data.contact.website && (
                  <div className="flex items-center gap-2">
                    <span>🌐</span>
                    <span className="text-gray-700 dark:text-gray-300 truncate">{data.contact.website}</span>
                  </div>
                )}
                {data.contact.location && (
                  <div className="flex items-center gap-2">
                    <span>📍</span>
                    <span className="text-gray-700 dark:text-gray-300">{data.contact.location}</span>
                  </div>
                )}
              </div>
            </motion.section>
          )}
        </div>
      </motion.div>
    </div>
  )
}
