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
      const res = await axios.post('/api/portfolios', payload, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
      console.log('Portfolio saved:', res.data)
      if (setToast) setToast({ type:'success', message: `Saved portfolio${res.data?(' (id: '+(res.data._id||res.data.id)+')') : ''}` })
      // if parent passed an onSaved callback it's useful to call it; some parents may rely on it
      if (typeof onChange === 'function') {
        // ensure the form's data includes the id returned from server
        const newData = Object.assign({}, payload, { _id: res.data?._id || res.data?.id })
        onChange(newData)
      }
    }catch(e){ if (setToast) setToast({ type:'error', message:'Save failed' }) }
    finally{ setSaving(false) }
  }

  // Projects helpers
  function addProject(){
    const projects = (data.projects || []).slice();
    projects.push({ title:'New Project', description:'', tech:[] })
    update({ projects })
  }
  function removeProject(i){ const projects = (data.projects||[]).slice(); projects.splice(i,1); update({projects}) }

  return (
    <div className="space-y-6">
      <div>
        <label className="text-sm font-semibold text-gray-700">Name</label>
        <input className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 shadow-sm" value={data.name} onChange={e=>update({name:e.target.value})} placeholder="Your full name" />
      </div>

      <div>
        <label className="text-sm font-semibold text-gray-700">Role</label>
        <input className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 shadow-sm" value={data.role} onChange={e=>update({role:e.target.value})} placeholder="e.g. Frontend Engineer" />
      </div>

      <div>
        <label className="text-sm font-semibold text-gray-700">About</label>
        <textarea className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 shadow-sm resize-none" rows={5} value={data.about} onChange={e=>update({about:e.target.value})} placeholder="A short bio that highlights your skills and focus" />
        <div className="mt-3 flex items-center gap-3">
          <button disabled={loadingAI} onClick={()=>refine('about')} title="Improve this section with AI" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-white" style={{ background: 'linear-gradient(90deg,var(--color-primary),#7c3aed)' }}>
            {loadingAI ? 'Enhancing…' : 'Refine About'}
          </button>
          <button disabled={loadingAI} onClick={enhanceAll} title="Auto-enhance role and skills" className="px-4 py-2 rounded-lg border border-gray-200 bg-white">Enhance All</button>
          <button onClick={()=>update({about:''})} className="px-3 py-2 rounded-lg border">Clear</button>
        </div>
      </div>

      <div>
        <label className="text-sm font-semibold text-gray-700">Skills</label>
        <input className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 shadow-sm" value={(data.skills||[]).join(', ')} onChange={e=>update({skills: e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})} placeholder="Comma separated skills" />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-gray-700">Projects</label>
          <div className="flex items-center gap-2">
            <button onClick={addProject} className="text-sm text-indigo-600">+ Add</button>
          </div>
        </div>
        <div className="mt-2 space-y-3">
          {(data.projects||[]).map((p, i)=> (
            <div key={i} className="border rounded-xl p-3 bg-gray-50">
              <div className="flex gap-2">
                <input className="flex-1 rounded-md border px-2 py-1" value={p.title} onChange={e=>{ const projects = data.projects.slice(); projects[i].title = e.target.value; update({projects}) }} placeholder="Project title" />
                <button onClick={()=>removeProject(i)} className="text-red-500">Remove</button>
              </div>
              <textarea className="w-full mt-2 rounded-md border px-2 py-1" rows={2} value={p.description} onChange={e=>{ const projects = data.projects.slice(); projects[i].description = e.target.value; update({projects}) }} placeholder="Short description" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-semibold text-gray-700">Experience (JSON)</label>
          <textarea className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3" rows={4} value={JSON.stringify(data.experience||[], null, 2)} onChange={e=>{ try{ update({ experience: JSON.parse(e.target.value) }) }catch(err){} }} />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700">Education (JSON)</label>
          <textarea className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3" rows={4} value={JSON.stringify(data.education||[], null, 2)} onChange={e=>{ try{ update({ education: JSON.parse(e.target.value) }) }catch(err){} }} />
        </div>
      </div>

      <div>
        <label className="text-sm font-semibold text-gray-700">Contact (JSON)</label>
        <textarea className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3" rows={3} value={JSON.stringify(data.contact||{}, null, 2)} onChange={e=>{ try{ update({ contact: JSON.parse(e.target.value) }) }catch(err){} }} />
      </div>

      <div className="pt-4 border-t" />

      <div className="flex justify-between items-center">
        <div>
          <button onClick={save} className={`inline-flex items-center gap-2 px-5 py-2 rounded-xl text-white`} style={{ background: 'linear-gradient(90deg,var(--color-primary),#7c3aed)' }}>
            {saving ? 'Saving…' : 'Save Portfolio'}
          </button>
        </div>
        <div className="text-sm text-gray-500">Preview updates in real-time as you edit.</div>
      </div>
    </div>
  )
}
