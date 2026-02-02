import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-extrabold">AI Portfolio Generator</h1>
      <p className="mt-4 text-gray-600">Generate a professional portfolio without writing code.</p>
      <div className="mt-8">
        <Link to="/dashboard" className="px-6 py-3 bg-blue-600 text-white rounded-md">Get Started</Link>
      </div>
    </div>
  )
}
