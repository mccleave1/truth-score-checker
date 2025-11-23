import React from 'react'

function TruthScoreDisplay({ score, hallucination_flag }) {
  const getScoreClass = (score) => {
    if (score >= 80) return 'excellent'
    if (score >= 60) return 'good'
    if (score >= 40) return 'moderate'
    return 'poor'
  }

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent'
    if (score >= 60) return 'Good'
    if (score >= 40) return 'Moderate'
    return 'Poor'
  }

  const scoreClass = getScoreClass(score)
  const scoreLabel = getScoreLabel(score)

  return (
    <div className="space-y-6">
      {hallucination_flag && (
        <div className="hallucination-alert">
          <div className="hallucination-alert-title">⚠️ Hallucination Risk Detected</div>
          <div className="hallucination-alert-text">
            This text shows signs of potential AI-generated hallucinations or unsupported claims.
          </div>
        </div>
      )}

      <div className="flex items-center justify-center">
        <div className={`truth-score-circle ${scoreClass}`}>
          <div className="text-center">
            <div className="truth-score-value">{score}</div>
            <div className="text-sm font-semibold text-gray-600">/ 100</div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-800">Truth Score: {scoreLabel}</h3>
        <p className="text-gray-600 mt-2">
          {score >= 80 && 'This text demonstrates strong factual specificity and internal consistency.'}
          {score >= 60 && score < 80 && 'This text shows moderate consistency but may lack sufficient citations or specificity.'}
          {score < 60 && 'This text exhibits significant concerns regarding factual accuracy and consistency.'}
        </p>
      </div>
    </div>
  )
}

export default TruthScoreDisplay
