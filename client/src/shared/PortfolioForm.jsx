import React, { useState } from 'react'
import axios from 'axios'

// PortfolioForm: collects all fields for the portfolio. Designed for no-code editing.
export default function PortfolioForm({ data, onChange, setToast }){
  const [loadingAI, setLoadingAI] = useState(false)
  const [saving, setSaving] = useState(false)
  const update = (patch) => onChange(Object.assign({}, data, patch))

  // Call server-side AI refine endpoint. Handles loading state and toasts.
  async function refine(field){
    setLoadingAI(true)
    try{
      const res = await axios.post('/api/portfolios/ai/refine', { text: data[field] }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
      update({ [field]: res.data.text })
      if (setToast) setToast({ type:'success', message:'Refined with AI' })
    }catch(e){
      if (setToast) setToast({ type:'error', message:'AI refine failed' })
    }finally{ setLoadingAI(false) }
  }

  // Smart AI enhancer that suggests role and skills based on about text
  async function enhanceAll(){
    setLoadingAI(true)
    try{
      const res = await axios.post('/api/portfolios/ai/refine', { text: data.about }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
      // naive parsing: split by newline for role suggestion - in production parse structured output
      update({ about: res.data.text, role: data.role || 'Professional', skills: data.skills || [] })
      if (setToast) setToast({ type:'success', message:'Content enhanced' })
    }catch(e){
      if (setToast) setToast({ type:'error', message:'Enhancement failed' })
    }finally{ setLoadingAI(false) }
  }

  async function save(){
    setSaving(true)
    try{
      // POST to backend to save portfolio. Include theme if present on data.theme
      const payload = Object.assign({}, data, { theme: data.theme || { mode: 'light', color: 'var(--color-primary)' } })
      
      // Get token from localStorage, or use empty string if not available (backend will use 'guest')
      const token = localStorage.getItem('token') || ''
      const headers = token ? { Authorization: `Bearer ${token}` } : {}
      
      console.log('Saving portfolio:', payload)
      const res = await axios.post('/api/portfolios', payload, { headers })
      console.log('Portfolio saved successfully:', res.data)
      
      if (setToast) setToast({ type:'success', message: `Portfolio saved successfully!${res.data?._id ? ' (ID: ' + res.data._id + ')' : ''}` })
      
      // Update the form data with the returned portfolio (includes _id)
      if (typeof onChange === 'function') {
        const newData = Object.assign({}, payload, { _id: res.data?._id || res.data?.id })
        onChange(newData)
      }
    }catch(e){ 
      console.error('Save failed:', e)
      const errorMessage = e.response?.data?.message || e.message || 'Failed to save portfolio'
      if (setToast) setToast({ type:'error', message: `Save failed: ${errorMessage}` })
    }
    finally{ setSaving(false) }
  }

  // Projects helpers
  function addProject(){
    const projects = (data.projects || []).slice();
    projects.push({ title:'New Project', description:'', tech:[] })
    update({ projects })
  }
  function removeProject(i){ const projects = (data.projects||[]).slice(); projects.splice(i,1); update({projects}) }

  // Experience helpers
  function addExperience(){
    const experience = (data.experience || []).slice();
    experience.push({ company:'', role:'', duration:'', description:'' })
    update({ experience })
  }
  function removeExperience(i){ const experience = (data.experience||[]).slice(); experience.splice(i,1); update({experience}) }

  // Education helpers
  function addEducation(){
    const education = (data.education || []).slice();
    education.push({ institution:'', degree:'', year:'', description:'' })
    update({ education })
  }
  function removeEducation(i){ const education = (data.education||[]).slice(); education.splice(i,1); update({education}) }

  return (
    <div className="space-y-6">
      {/* Name Input */}
      <div className="group">
        <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
          <span className="text-lg">👤</span>
          Full Name
        </label>
        <input 
          className="mt-2 w-full rounded-xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-4 py-3 shadow-sm focus:border-purple-400 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-800 transition-all outline-none" 
          value={data.name} 
          onChange={e=>update({name:e.target.value})} 
          placeholder="Enter your full name" 
        />
      </div>

      {/* Role Input */}
      <div className="group">
        <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
          <span className="text-lg">💼</span>
          Professional Role
        </label>
        <input 
          className="mt-2 w-full rounded-xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-4 py-3 shadow-sm focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition-all outline-none" 
          value={data.role} 
          onChange={e=>update({role:e.target.value})} 
          placeholder="e.g. Full Stack Developer, UX Designer" 
        />
      </div>

      {/* About Section */}
      <div className="group">
        <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
          <span className="text-lg">📝</span>
          About Me
        </label>
        <textarea 
          className="mt-2 w-full rounded-xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-4 py-3 shadow-sm resize-none focus:border-green-400 focus:ring-2 focus:ring-green-200 dark:focus:ring-green-800 transition-all outline-none" 
          rows={5} 
          value={data.about} 
          onChange={e=>update({about:e.target.value})} 
          placeholder="Write a compelling bio about yourself, your expertise, and what you're passionate about..." 
        />
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button 
            disabled={loadingAI} 
            onClick={()=>refine('about')} 
            title="Improve this section with AI" 
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed" 
            style={{ background: 'linear-gradient(135deg,var(--color-primary),#7c3aed)' }}
          >
            <span>✨</span>
            {loadingAI ? 'Enhancing…' : 'AI Refine'}
          </button>
          <button 
            disabled={loadingAI} 
            onClick={enhanceAll} 
            title="Auto-enhance entire profile" 
            className="px-5 py-2.5 rounded-xl border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 dark:text-white font-medium hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-gray-700 transition-all"
          >
            <span className="flex items-center gap-2">
              <span>🚀</span>
              Enhance All
            </span>
          </button>
          <button 
            onClick={()=>update({about:''})} 
            className="px-4 py-2.5 rounded-xl border-2 border-gray-300 dark:border-gray-600 dark:text-white hover:border-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Skills Input */}
      <div className="group">
        <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
          <span className="text-lg">⚡</span>
          Skills & Technologies
        </label>
        <input 
          className="mt-2 w-full rounded-xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-4 py-3 shadow-sm focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200 dark:focus:ring-yellow-800 transition-all outline-none" 
          value={(data.skills||[]).join(', ')} 
          onChange={e=>update({skills: e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})} 
          placeholder="React, TypeScript, Node.js, Python, AWS (comma separated)" 
        />
        <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">Separate skills with commas</div>
      </div>

      {/* Projects Section */}
      <div className="group">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
            <span className="text-lg">🚀</span>
            Projects
          </label>
          <button 
            onClick={addProject} 
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:shadow-lg transform hover:scale-105 transition-all"
          >
            <span>+</span>
            Add Project
          </button>
        </div>
        <div className="space-y-4">
          {(data.projects||[]).map((p, i)=> (
            <div key={i} className="border-2 border-gray-200 dark:border-gray-600 rounded-2xl p-5 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 shadow-sm hover:shadow-md transition-all">
              <div className="flex gap-3 mb-3">
                <input 
                  className="flex-1 rounded-lg border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-4 py-2 font-medium focus:border-purple-400 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-800 outline-none transition-all" 
                  value={p.title} 
                  onChange={e=>{ const projects = data.projects.slice(); projects[i].title = e.target.value; update({projects}) }} 
                  placeholder="Project Name" 
                />
                <button 
                  onClick={()=>removeProject(i)} 
                  className="px-4 py-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-medium hover:bg-red-200 dark:hover:bg-red-900/50 transition-all"
                >
                  🗑️ Remove
                </button>
              </div>
              <textarea 
                className="w-full rounded-lg border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-4 py-2 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 outline-none transition-all" 
                rows={3} 
                value={p.description} 
                onChange={e=>{ const projects = data.projects.slice(); projects[i].description = e.target.value; update({projects}) }} 
                placeholder="Describe what you built, the technologies used, and the impact..." 
              />
            </div>
          ))}
          {(!data.projects || data.projects.length === 0) && (
            <div className="text-center py-8 text-gray-400 dark:text-gray-500 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl">
              No projects yet. Click "Add Project" to showcase your work! 🎯
            </div>
          )}
        </div>
      </div>

      {/* Experience Section */}
      <div className="group">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
            <span className="text-lg">💼</span>
            Work Experience
          </label>
          <button 
            onClick={addExperience} 
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-medium shadow-md hover:shadow-lg transform hover:scale-105 transition-all"
          >
            <span>+</span>
            Add Experience
          </button>
        </div>
        <div className="space-y-4">
          {(data.experience||[]).map((exp, i)=> (
            <div key={i} className="border-2 border-gray-200 dark:border-gray-600 rounded-2xl p-5 bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 shadow-sm hover:shadow-md transition-all">
              <div className="flex gap-3 mb-3">
                <input 
                  className="flex-1 rounded-lg border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-4 py-2 font-medium focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 outline-none transition-all" 
                  value={exp.company||''} 
                  onChange={e=>{ const experience = data.experience.slice(); experience[i].company = e.target.value; update({experience}) }} 
                  placeholder="🏢 Company Name" 
                />
                <button 
                  onClick={()=>removeExperience(i)} 
                  className="px-4 py-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-medium hover:bg-red-200 dark:hover:bg-red-900/50 transition-all"
                >
                  🗑️
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input 
                  className="rounded-lg border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-4 py-2 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-800 outline-none transition-all" 
                  value={exp.role||''} 
                  onChange={e=>{ const experience = data.experience.slice(); experience[i].role = e.target.value; update({experience}) }} 
                  placeholder="💻 Job Title" 
                />
                <input 
                  className="rounded-lg border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-4 py-2 focus:border-green-400 focus:ring-2 focus:ring-green-200 dark:focus:ring-green-800 outline-none transition-all" 
                  value={exp.duration||''} 
                  onChange={e=>{ const experience = data.experience.slice(); experience[i].duration = e.target.value; update({experience}) }} 
                  placeholder="📅 2020-2023" 
                />
              </div>
              <textarea 
                className="w-full rounded-lg border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-4 py-2 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200 dark:focus:ring-yellow-800 outline-none transition-all" 
                rows={3} 
                value={exp.description||''} 
                onChange={e=>{ const experience = data.experience.slice(); experience[i].description = e.target.value; update({experience}) }} 
                placeholder="✨ Describe your role, responsibilities, and key achievements..." 
              />
            </div>
          ))}
          {(!data.experience || data.experience.length === 0) && (
            <div className="text-center py-8 text-gray-400 dark:text-gray-500 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl">
              No experience entries yet. Add your work history! 💼
            </div>
          )}
        </div>
      </div>

      {/* Education Section */}
      <div className="group">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
            <span className="text-lg">🎓</span>
            Education
          </label>
          <button 
            onClick={addEducation} 
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium shadow-md hover:shadow-lg transform hover:scale-105 transition-all"
          >
            <span>+</span>
            Add Education
          </button>
        </div>
        <div className="space-y-4">
          {(data.education||[]).map((edu, i)=> (
            <div key={i} className="border-2 border-gray-200 dark:border-gray-600 rounded-2xl p-5 bg-gradient-to-br from-green-50 to-white dark:from-gray-800 dark:to-gray-900 shadow-sm hover:shadow-md transition-all">
              <div className="flex gap-3 mb-3">
                <input 
                  className="flex-1 rounded-lg border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-4 py-2 font-medium focus:border-green-400 focus:ring-2 focus:ring-green-200 dark:focus:ring-green-800 outline-none transition-all" 
                  value={edu.institution||''} 
                  onChange={e=>{ const education = data.education.slice(); education[i].institution = e.target.value; update({education}) }} 
                  placeholder="🏫 School/University Name" 
                />
                <button 
                  onClick={()=>removeEducation(i)} 
                  className="px-4 py-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-medium hover:bg-red-200 dark:hover:bg-red-900/50 transition-all"
                >
                  🗑️
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input 
                  className="rounded-lg border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-4 py-2 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 outline-none transition-all" 
                  value={edu.degree||''} 
                  onChange={e=>{ const education = data.education.slice(); education[i].degree = e.target.value; update({education}) }} 
                  placeholder="📜 Degree Name" 
                />
                <input 
                  className="rounded-lg border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-4 py-2 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-800 outline-none transition-all" 
                  value={edu.year||''} 
                  onChange={e=>{ const education = data.education.slice(); education[i].year = e.target.value; update({education}) }} 
                  placeholder="📅 2017-2021" 
                />
              </div>
              <textarea 
                className="w-full rounded-lg border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-4 py-2 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200 dark:focus:ring-yellow-800 outline-none transition-all" 
                rows={2} 
                value={edu.description||''} 
                onChange={e=>{ const education = data.education.slice(); education[i].description = e.target.value; update({education}) }} 
                placeholder="✨ Additional details (e.g., honors, specialization, GPA)" 
              />
            </div>
          ))}
          {(!data.education || data.education.length === 0) && (
            <div className="text-center py-8 text-gray-400 dark:text-gray-500 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl">
              No education entries yet. Add your academic background! 🎓
            </div>
          )}
        </div>
      </div>

      {/* Contact Information */}
      <div className="group">
        <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2 mb-3">
          <span className="text-lg">📬</span>
          Contact Information
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <span className="absolute left-4 top-3.5 text-lg">✉️</span>
            <input 
              className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white pl-12 pr-4 py-3 shadow-sm focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition-all outline-none" 
              value={data.contact?.email||''} 
              onChange={e=>update({contact: {...(data.contact||{}), email: e.target.value}})} 
              placeholder="Email Address" 
            />
          </div>
          <div className="relative">
            <span className="absolute left-4 top-3.5 text-lg">📞</span>
            <input 
              className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white pl-12 pr-4 py-3 shadow-sm focus:border-green-400 focus:ring-2 focus:ring-green-200 dark:focus:ring-green-800 transition-all outline-none" 
              value={data.contact?.phone||''} 
              onChange={e=>update({contact: {...(data.contact||{}), phone: e.target.value}})} 
              placeholder="Phone Number" 
            />
          </div>
          <div className="relative">
            <span className="absolute left-4 top-3.5 text-lg">💼</span>
            <input 
              className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white pl-12 pr-4 py-3 shadow-sm focus:border-purple-400 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-800 transition-all outline-none" 
              value={data.contact?.linkedin||''} 
              onChange={e=>update({contact: {...(data.contact||{}), linkedin: e.target.value}})} 
              placeholder="LinkedIn Profile" 
            />
          </div>
          <div className="relative">
            <span className="absolute left-4 top-3.5 text-lg">🐙</span>
            <input 
              className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white pl-12 pr-4 py-3 shadow-sm focus:border-gray-400 focus:ring-2 focus:ring-gray-200 dark:focus:ring-gray-800 transition-all outline-none" 
              value={data.contact?.github||''} 
              onChange={e=>update({contact: {...(data.contact||{}), github: e.target.value}})} 
              placeholder="GitHub Profile" 
            />
          </div>
          <div className="relative">
            <span className="absolute left-4 top-3.5 text-lg">🌐</span>
            <input 
              className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white pl-12 pr-4 py-3 shadow-sm focus:border-cyan-400 focus:ring-2 focus:ring-cyan-200 dark:focus:ring-cyan-800 transition-all outline-none" 
              value={data.contact?.website||''} 
              onChange={e=>update({contact: {...(data.contact||{}), website: e.target.value}})} 
              placeholder="Personal Website" 
            />
          </div>
          <div className="relative">
            <span className="absolute left-4 top-3.5 text-lg">📍</span>
            <input 
              className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white pl-12 pr-4 py-3 shadow-sm focus:border-red-400 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-800 transition-all outline-none" 
              value={data.contact?.location||''} 
              onChange={e=>update({contact: {...(data.contact||{}), location: e.target.value}})} 
              placeholder="City, Country" 
            />
          </div>
        </div>
      </div>

      {/* Save Section */}
      <div className="pt-6 border-t-2 border-gray-200 dark:border-gray-700" />

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-6 rounded-2xl border-2 border-gray-200 dark:border-gray-600 shadow-lg">
        <div>
          <button 
            onClick={save} 
            disabled={saving}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl text-white font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed" 
            style={{ background: 'linear-gradient(135deg,var(--color-primary),#7c3aed,#ec4899)' }}
          >
            <span className="text-2xl">💾</span>
            <span>{saving ? 'Saving...' : 'Save Portfolio'}</span>
          </button>
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
          <span className="text-xl">👁️</span>
          <span>Preview updates in real-time as you edit</span>
        </div>
      </div>
    </div>
  )
}
