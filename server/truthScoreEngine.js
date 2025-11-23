import { OpenAI } from 'openai';

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Truth Score Engine: Analyzes text for factual accuracy, consistency, and hallucinations
 * Outputs a comprehensive score (0-100) and detailed analysis report
 */
export class TruthScoreEngine {
  constructor() {
    this.model = 'gpt-4.1-mini';
  }

  /**
   * Analyze text and generate a Truth Score
   * @param {string} inputText - The text to analyze
   * @returns {Promise<Object>} - Truth score, flags, and detailed report
   */
  async analyze(inputText) {
    try {
      // Validate input
      if (!inputText || inputText.trim().length === 0) {
        throw new Error('Input text cannot be empty');
      }

      if (inputText.length > 10000) {
        throw new Error('Input text exceeds maximum length of 10,000 characters');
      }

      // Call LLM for analysis
      const analysisPrompt = this.buildAnalysisPrompt(inputText);
      const response = await client.messages.create({
        model: this.model,
        max_tokens: 2000,
        messages: [
          {
            role: 'user',
            content: analysisPrompt
          }
        ]
      });

      // Parse LLM response
      const analysisText = response.content[0].text;
      const analysis = this.parseAnalysisResponse(analysisText);

      // Calculate Truth Score
      const truthScore = this.calculateTruthScore(analysis);

      // Generate detailed report
      const report = this.generateReport(inputText, analysis, truthScore);

      return {
        truthScore,
        hallucination_flag: truthScore < 60,
        analysis,
        report,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error in Truth Score analysis:', error);
      throw error;
    }
  }

  /**
   * Build the analysis prompt for the LLM
   * @param {string} inputText - The text to analyze
   * @returns {string} - The formatted prompt
   */
  buildAnalysisPrompt(inputText) {
    return `You are an expert AI integrity analyst. Analyze the following text for:
1. Factual Specificity: Does the text make specific, verifiable claims?
2. Internal Consistency: Are there contradictions or inconsistencies?
3. Citation Structure: Are claims supported by evidence or sources?
4. Hallucination Indicators: Are there signs of fabricated information?
5. Logical Coherence: Does the argument follow logically?

Text to analyze:
"${inputText}"

Provide your analysis in the following JSON format:
{
  "factual_specificity_score": 0-100,
  "internal_consistency_score": 0-100,
  "citation_structure_score": 0-100,
  "hallucination_risk": "low" | "medium" | "high",
  "logical_coherence_score": 0-100,
  "key_findings": ["finding1", "finding2", ...],
  "red_flags": ["flag1", "flag2", ...],
  "recommendations": ["recommendation1", "recommendation2", ...]
}`;
  }

  /**
   * Parse the LLM response into structured data
   * @param {string} responseText - The LLM response
   * @returns {Object} - Parsed analysis
   */
  parseAnalysisResponse(responseText) {
    try {
      // Extract JSON from response
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Could not extract JSON from response');
      }

      const analysis = JSON.parse(jsonMatch[0]);
      return analysis;
    } catch (error) {
      console.error('Error parsing analysis response:', error);
      return {
        factual_specificity_score: 50,
        internal_consistency_score: 50,
        citation_structure_score: 50,
        hallucination_risk: 'medium',
        logical_coherence_score: 50,
        key_findings: [],
        red_flags: ['Unable to parse LLM response'],
        recommendations: ['Please try again with a different input']
      };
    }
  }

  /**
   * Calculate the overall Truth Score (0-100)
   * @param {Object} analysis - The analysis results
   * @returns {number} - The Truth Score
   */
  calculateTruthScore(analysis) {
    const weights = {
      factual_specificity_score: 0.25,
      internal_consistency_score: 0.25,
      citation_structure_score: 0.25,
      logical_coherence_score: 0.25
    };

    let score = 0;
    for (const [key, weight] of Object.entries(weights)) {
      score += (analysis[key] || 50) * weight;
    }

    // Adjust for hallucination risk
    if (analysis.hallucination_risk === 'high') {
      score *= 0.7;
    } else if (analysis.hallucination_risk === 'medium') {
      score *= 0.85;
    }

    return Math.round(Math.max(0, Math.min(100, score)));
  }

  /**
   * Generate a detailed report
   * @param {string} inputText - The original input text
   * @param {Object} analysis - The analysis results
   * @param {number} truthScore - The calculated Truth Score
   * @returns {Object} - The detailed report
   */
  generateReport(inputText, analysis, truthScore) {
    return {
      summary: `This text received a Truth Score of ${truthScore}/100. ${
        truthScore >= 80
          ? 'The text demonstrates strong factual specificity and internal consistency.'
          : truthScore >= 60
          ? 'The text shows moderate consistency but may lack sufficient citations or specificity.'
          : 'The text exhibits significant concerns regarding factual accuracy and consistency.'
      }`,
      scores: {
        factual_specificity: analysis.factual_specificity_score,
        internal_consistency: analysis.internal_consistency_score,
        citation_structure: analysis.citation_structure_score,
        logical_coherence: analysis.logical_coherence_score
      },
      hallucination_risk: analysis.hallucination_risk,
      key_findings: analysis.key_findings || [],
      red_flags: analysis.red_flags || [],
      recommendations: analysis.recommendations || [],
      text_length: inputText.length,
      word_count: inputText.split(/\s+/).length
    };
  }
}

export default TruthScoreEngine;
