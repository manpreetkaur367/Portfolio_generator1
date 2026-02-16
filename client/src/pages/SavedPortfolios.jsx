import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from 'axios'

export default function SavedPortfolios(){
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(()=>{ fetchList() }, [])
  async function fetchList(){ 
    setLoading(true); 
    try{ 
      const r = await axios.get('/api/portfolios', { 
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } 
      }); 
      setList(r.data || []) 
    } catch(e) {
      console.error('Failed to fetch portfolios:', e)
    } finally { 
      setLoading(false) 
    } 
  }

  async function del(id){ 
    if (!confirm('Are you sure you want to delete this portfolio? This action cannot be undone.')) return
    try {
      await axios.delete(`/api/portfolios/${id}`, { 
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } 
      })
      setList(list.filter(x=>x._id !== id))
    } catch(e) {
      alert('Failed to delete portfolio')
    }
  }

  const filteredList = list.filter(p => 
    p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.role?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-2">
              My Portfolios
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage and view all your created portfolios
            </p>
          </div>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            <span>+</span>
            <span>Create New Portfolio</span>
          </Link>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6"
        >
          <div className="relative max-w-md">
            <input
              type="text"
              placeholder="Search portfolios by name or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-800 outline-none transition-all"
            />
            <span className="absolute left-4 top-3.5 text-xl">🔍</span>
          </div>
        </motion.div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 font-medium">Loading your portfolios...</p>
        </div>
      ) : filteredList.length === 0 ? (
        /* Empty State */
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="text-8xl mb-6">📁</div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {searchQuery ? 'No portfolios found' : 'No portfolios yet'}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md">
            {searchQuery 
              ? 'Try adjusting your search query' 
              : 'Create your first portfolio to get started and showcase your amazing work!'
            }
          </p>
          {!searchQuery && (
            <Link
              to="/dashboard"
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              Create Your First Portfolio
            </Link>
          )}
        </motion.div>
      ) : (
        /* Portfolio Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredList.map((p, index) => (
            <motion.div
              key={p._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl border-2 border-gray-100 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 transition-all duration-300 overflow-hidden"
            >
              {/* Card Header with Gradient */}
              <div 
                className="h-32 p-6 flex items-center justify-center"
                style={{ 
                  background: `linear-gradient(135deg, ${p.theme?.primary || '#2563eb'}, #7c3aed, #ec4899)` 
                }}
              >
                <div className="text-5xl font-black text-white">
                  {p.name?.split(' ').map(n => n[0]).join('').slice(0, 2) || '👤'}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 truncate">
                    {p.name || 'Untitled Portfolio'}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                    {p.role || 'No role specified'}
                  </p>
                </div>

                {/* Skills Preview */}
                {p.skills && p.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.skills.slice(0, 3).map((skill, i) => (
                      <span 
                        key={i} 
                        className="text-xs px-2 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-md font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                    {p.skills.length > 3 && (
                      <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-md">
                        +{p.skills.length - 3} more
                      </span>
                    )}
                  </div>
                )}

                {/* Meta Info */}
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-1">
                    <span>📅</span>
                    <span>{new Date(p.createdAt || p.created_at || Date.now()).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>📊</span>
                    <span>{p.projects?.length || 0} projects</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Link 
                    to={`/saved/${p._id || p.id}`} 
                    state={{ portfolio: p }} 
                    className="flex-1 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg text-center hover:shadow-lg transform hover:scale-105 transition-all"
                  >
                    View
                  </Link>
                  <button 
                    onClick={() => del(p._id)} 
                    className="px-4 py-2.5 border-2 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 font-semibold rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-400 dark:hover:border-red-600 transition-all"
                    title="Delete Portfolio"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Stats Footer */}
      {!loading && filteredList.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-full font-medium">
            <span>✨</span>
            <span>You have {filteredList.length} portfolio{filteredList.length !== 1 ? 's' : ''}</span>
          </div>
        </motion.div>
      )}
    </div>
  )
}
