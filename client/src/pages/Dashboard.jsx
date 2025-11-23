import React, { useState, useEffect } from 'react'
import axios from 'axios'

function Dashboard() {
  const [analyses, setAnalyses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchAnalyses()
  }, [])

  const fetchAnalyses = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('/api/analysis/history', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      setAnalyses(response.data.analyses)
    } catch (err) {
      setError('Failed to load analysis history')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (analysisId) => {
    if (!window.confirm('Are you sure you want to delete this analysis?')) return

    try {
      const token = localStorage.getItem('token')
      await axios.delete(`/api/analysis/${analysisId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      setAnalyses(analyses.filter(a => a.id !== analysisId))
    } catch (err) {
      alert('Failed to delete analysis')
    }
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-blue-600'
    if (score >= 40) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-truth-900 mb-2">Analysis Dashboard</h1>
        <p className="text-gray-600">View your analysis history and results</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-truth-200 border-t-truth-600 rounded-full spinner mx-auto mb-4"></div>
            <p className="text-gray-600 font-semibold">Loading your analyses...</p>
          </div>
        </div>
      ) : error ? (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
          <p className="text-red-700">{error}</p>
        </div>
      ) : analyses.length === 0 ? (
        <div className="bg-white p-12 rounded-lg shadow-md text-center">
          <div className="text-4xl mb-4">📊</div>
          <p className="text-gray-600 text-lg">No analyses yet. Start by analyzing some text!</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-truth-50 border-b-2 border-truth-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-bold text-truth-900">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-bold text-truth-900">Text Preview</th>
                  <th className="px-6 py-3 text-center text-sm font-bold text-truth-900">Truth Score</th>
                  <th className="px-6 py-3 text-center text-sm font-bold text-truth-900">Hallucination</th>
                  <th className="px-6 py-3 text-center text-sm font-bold text-truth-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {analyses.map((analysis) => (
                  <tr key={analysis.id} className="border-b hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(analysis.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {analysis.input_text.substring(0, 50)}...
                    </td>
                    <td className={`px-6 py-4 text-center text-sm font-bold ${getScoreColor(analysis.truth_score)}`}>
                      {analysis.truth_score}/100
                    </td>
                    <td className="px-6 py-4 text-center text-sm">
                      {analysis.hallucination_flag ? (
                        <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold">
                          ⚠️ Yes
                        </span>
                      ) : (
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                          ✓ No
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleDelete(analysis.id)}
                        className="text-red-600 hover:text-red-800 text-sm font-bold transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
