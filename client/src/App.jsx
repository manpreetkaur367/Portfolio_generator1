import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import SavedPortfolios from './pages/SavedPortfolios'
import ViewPortfolio from './pages/ViewPortfolio'

function ErrorBoundary({ children }){
  try{
    return children
  }catch(e){
    console.error('ErrorBoundary caught:', e)
    return <div className="p-8">Something went wrong rendering this section.</div>
  }
}

export default function App(){
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="font-bold text-xl">AI Portfolio</Link>
          <div className="space-x-4">
            <Link to="/dashboard" className="text-sm text-gray-600">Dashboard</Link>
            <Link to="/saved" className="text-sm text-gray-600">Saved</Link>
          </div>
        </div>
      </nav>
      <main className="container mx-auto p-4">
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/dashboard" element={<Dashboard/>} />
            <Route path="/saved" element={<SavedPortfolios/>} />
            <Route path="/saved/:id" element={<ViewPortfolio/>} />
          </Routes>
        </ErrorBoundary>
      </main>
    </div>
  )
}
