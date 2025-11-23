import React, { useState } from 'react'
import axios from 'axios'
import TruthScoreDisplay from '../components/TruthScoreDisplay'

function Analyzer() {
  const [inputText, setInputText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleAnalyze = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const token = localStorage.getItem('token')
      const response = await axios.post(
        '/api/analysis/analyze',
        { text: inputText },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      setResult(response.data)
    } catch (err) {
      setError(err.response?.data?.error || 'Analysis failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setInputText('')
    setResult(null)
    setError(null)
  }

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-truth-900 mb-2">Truth Score Analyzer</h1>
        <p className="text-gray-600">Analyze any text for AI-generated hallucinations and misinformation</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <form onSubmit={handleAnalyze} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Text to Analyze
              </label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your text here... (max 10,000 characters)"
                maxLength={10000}
                rows={12}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-truth-600 resize-none"
              />
              <div className="text-sm text-gray-500 mt-2">
                {inputText.length} / 10,000 characters
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                <p className="text-red-700">{error}</p>
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading || !inputText.trim()}
                className="flex-1 bg-truth-600 hover:bg-truth-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition"
              >
                {loading ? 'Analyzing...' : 'Analyze Text'}
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 rounded-lg transition"
              >
                Clear
              </button>
            </div>
          </form>
        </div>

        {/* Results Section */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-truth-200 border-t-truth-600 rounded-full spinner mx-auto mb-4"></div>
                <p className="text-gray-600 font-semibold">Analyzing your text...</p>
              </div>
            </div>
          ) : result ? (
            <div className="space-y-6">
              <TruthScoreDisplay
                score={result.truthScore}
                hallucination_flag={result.hallucination_flag}
              />

              {result.report && (
                <div className="space-y-4 border-t pt-6">
                  <div>
                    <h4 className="font-bold text-gray-800 mb-2">Summary</h4>
                    <p className="text-gray-600 text-sm">{result.report.summary}</p>
                  </div>

                  {result.report.red_flags && result.report.red_flags.length > 0 && (
                    <div>
                      <h4 className="font-bold text-red-600 mb-2">🚩 Red Flags</h4>
                      <ul className="space-y-1">
                        {result.report.red_flags.map((flag, idx) => (
                          <li key={idx} className="text-sm text-gray-600">• {flag}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {result.report.recommendations && result.report.recommendations.length > 0 && (
                    <div>
                      <h4 className="font-bold text-green-600 mb-2">✅ Recommendations</h4>
                      <ul className="space-y-1">
                        {result.report.recommendations.map((rec, idx) => (
                          <li key={idx} className="text-sm text-gray-600">• {rec}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-center">
              <div>
                <div className="text-4xl mb-4">📊</div>
                <p className="text-gray-600">Analysis results will appear here</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Analyzer
