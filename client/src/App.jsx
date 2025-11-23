import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import Analyzer from './pages/Analyzer'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is authenticated on app load
    const token = localStorage.getItem('token')
    if (token) {
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  const handleLogin = (token) => {
    localStorage.setItem('token', token)
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsAuthenticated(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-truth-50 to-truth-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-truth-200 border-t-truth-600 rounded-full spinner mx-auto mb-4"></div>
          <p className="text-truth-600 font-semibold">Loading Truth Score Checker...</p>
        </div>
      </div>
    )
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-truth-50 to-truth-100">
        <Navigation isAuthenticated={isAuthenticated} onLogout={handleLogout} />
        
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/analyzer" 
              element={isAuthenticated ? <Analyzer /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/dashboard" 
              element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/profile" 
              element={isAuthenticated ? <Profile /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/login" 
              element={!isAuthenticated ? <Login onLogin={handleLogin} /> : <Navigate to="/analyzer" />} 
            />
            <Route 
              path="/register" 
              element={!isAuthenticated ? <Register onRegister={handleLogin} /> : <Navigate to="/analyzer" />} 
            />
          </Routes>
        </main>

        <footer className="bg-truth-900 text-white py-8 mt-16">
          <div className="container mx-auto px-4 text-center">
            <p className="text-truth-200">
              Truth Score Checker © 2025 | A Constitutional Instrument for AI Integrity
            </p>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App
