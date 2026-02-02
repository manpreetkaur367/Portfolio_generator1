import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

export default function SavedPortfolios(){
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(()=>{ fetchList() }, [])
  async function fetchList(){ setLoading(true); try{ const r = await axios.get('/api/portfolios', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }); setList(r.data || []) }catch(e){}finally{ setLoading(false) } }

  async function del(id){ if (!confirm('Delete portfolio?')) return; await axios.delete(`/api/portfolios/${id}`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }); setList(list.filter(x=>x._id !== id)) }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Saved Portfolios</h2>
      {loading ? <div>Loading…</div> : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {list.map(p=> (
            <div key={p._id} className="bg-white rounded-xl p-4 shadow">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-sm text-gray-500">{p.role}</div>
                </div>
                <div className="text-sm text-gray-400">{new Date(p.createdAt||p.created_at||Date.now()).toLocaleDateString()}</div>
              </div>
              <div className="mt-3 flex gap-2">
                <Link to={`/saved/${p._id || p.id}`} state={{ portfolio: p }} className="px-3 py-1 rounded bg-blue-600 text-white">View</Link>
                <button className="px-3 py-1 rounded border" onClick={()=>del(p._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
