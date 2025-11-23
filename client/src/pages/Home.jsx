import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-16">
        <h1 className="text-5xl font-bold text-truth-900 mb-4">
          Truth Score Checker
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          A constitutional instrument for AI integrity. Detect hallucinations, anchor truth, 
          and restore trust in machine-generated text.
        </p>
        <Link
          to="/analyzer"
          className="inline-block bg-truth-600 hover:bg-truth-700 text-white font-bold py-3 px-8 rounded-lg transition text-lg"
        >
          Start Analyzing
        </Link>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-8 py-12">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <div className="text-4xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-truth-900 mb-2">Detect Hallucinations</h3>
          <p className="text-gray-600">
            Identify AI-generated hallucinations and unsupported claims in text.
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md">
          <div className="text-4xl mb-4">📊</div>
          <h3 className="text-xl font-bold text-truth-900 mb-2">Comprehensive Analysis</h3>
          <p className="text-gray-600">
            Get detailed reports on factual accuracy, consistency, and citation structure.
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md">
          <div className="text-4xl mb-4">✅</div>
          <h3 className="text-xl font-bold text-truth-900 mb-2">Trust Verification</h3>
          <p className="text-gray-600">
            Restore confidence in machine-generated content with evidence-based scoring.
          </p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-white p-12 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-truth-900 mb-8 text-center">How It Works</h2>
        
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-truth-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              1
            </div>
            <h4 className="font-bold text-gray-800 mb-2">Input Text</h4>
            <p className="text-gray-600 text-sm">Paste or upload the text you want to analyze.</p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-truth-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              2
            </div>
            <h4 className="font-bold text-gray-800 mb-2">AI Analysis</h4>
            <p className="text-gray-600 text-sm">Our engine analyzes multiple dimensions of truthfulness.</p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-truth-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              3
            </div>
            <h4 className="font-bold text-gray-800 mb-2">Get Score</h4>
            <p className="text-gray-600 text-sm">Receive a comprehensive Truth Score (0-100).</p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-truth-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              4
            </div>
            <h4 className="font-bold text-gray-800 mb-2">Review Report</h4>
            <p className="text-gray-600 text-sm">Explore detailed findings and recommendations.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-truth-600 to-truth-700 text-white p-12 rounded-lg text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Verify Truth?</h2>
        <p className="text-lg mb-8">Join researchers and academics using Truth Score Checker to combat AI misinformation.</p>
        <Link
          to="/register"
          className="inline-block bg-white text-truth-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition"
        >
          Create Free Account
        </Link>
      </section>
    </div>
  )
}

export default Home
