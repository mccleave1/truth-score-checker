import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Navigation({ isAuthenticated, onLogout }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    onLogout()
    navigate('/')
  }

  return (
    <nav className="bg-truth-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
          <span className="text-3xl">✋</span>
          <span>Truth Score Checker</span>
        </Link>

        <div className="flex gap-6 items-center">
          {isAuthenticated ? (
            <>
              <Link to="/analyzer" className="hover:text-truth-200 transition">
                Analyzer
              </Link>
              <Link to="/dashboard" className="hover:text-truth-200 transition">
                Dashboard
              </Link>
              <Link to="/profile" className="hover:text-truth-200 transition">
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-truth-200 transition">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-truth-600 hover:bg-truth-700 px-4 py-2 rounded transition"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navigation
