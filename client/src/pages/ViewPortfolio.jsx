import React, { useEffect, useState } from 'react'
import { useParams, Link, useLocation } from 'react-router-dom'
import axios from 'axios'
import LivePreview from '../shared/LivePreview'

export default function ViewPortfolio(){
  const { id } = useParams()
  const location = useLocation()
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  useEffect(()=>{
    // prefer location state (fast client navigation) and avoid another fetch
    if (location.state && location.state.portfolio) {
      setPortfolio(location.state.portfolio)
      setLoading(false)
      return
    }
    if (id) fetchOne()
  }, [id, location])
  async function fetchOne(){
    setLoading(true)
    try{
      const res = await axios.get(`/api/portfolios/${id}`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
      setPortfolio(res.data)
    }catch(e){
      setError('Failed to load portfolio')
    }finally{ setLoading(false) }
  }

  if (loading) return <div>Loading portfolio…</div>
  if (error) return <div className="text-red-500">{error}</div>
  if (!portfolio) return <div>No portfolio found.</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold">View Portfolio</h2>
          <div className="text-sm text-gray-500">Read-only preview of the saved portfolio</div>
        </div>
        <div>
          <Link to="/saved" className="px-3 py-2 rounded border">Back</Link>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6">
        <LivePreview data={portfolio} theme={portfolio.theme || { primary: portfolio.theme?.primary || '#2563eb' }} />
      </div>
    </div>
  )
}
