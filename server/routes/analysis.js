import express from 'express';
import pool from '../db.js';
import { TruthScoreEngine } from '../truthScoreEngine.js';
import jwt from 'jsonwebtoken';

const router = express.Router();
const truthScoreEngine = new TruthScoreEngine();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

/**
 * Middleware to verify JWT token
 */
const verifyToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

/**
 * Analyze text and generate Truth Score
 */
router.post('/analyze', verifyToken, async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    // Run analysis
    const analysisResult = await truthScoreEngine.analyze(text);

    // Store analysis in database
    const dbResult = await pool.query(
      `INSERT INTO analyses (user_id, input_text, truth_score, hallucination_flag, analysis_report)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, truth_score, hallucination_flag, analysis_report, created_at`,
      [
        req.userId,
        text,
        analysisResult.truthScore,
        analysisResult.hallucination_flag,
        JSON.stringify(analysisResult.report)
      ]
    );

    const analysis = dbResult.rows[0];

    res.json({
      id: analysis.id,
      truthScore: analysis.truth_score,
      hallucination_flag: analysis.hallucination_flag,
      report: JSON.parse(analysis.analysis_report),
      timestamp: analysis.created_at
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: error.message || 'Analysis failed' });
  }
});

/**
 * Get user's analysis history
 */
router.get('/history', verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, input_text, truth_score, hallucination_flag, created_at
       FROM analyses
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT 50`,
      [req.userId]
    );

    res.json({
      analyses: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    console.error('History fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

/**
 * Get a specific analysis
 */
router.get('/:analysisId', verifyToken, async (req, res) => {
  try {
    const { analysisId } = req.params;

    const result = await pool.query(
      `SELECT id, input_text, truth_score, hallucination_flag, analysis_report, created_at
       FROM analyses
       WHERE id = $1 AND user_id = $2`,
      [analysisId, req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Analysis not found' });
    }

    const analysis = result.rows[0];

    res.json({
      id: analysis.id,
      text: analysis.input_text,
      truthScore: analysis.truth_score,
      hallucination_flag: analysis.hallucination_flag,
      report: JSON.parse(analysis.analysis_report),
      timestamp: analysis.created_at
    });
  } catch (error) {
    console.error('Analysis fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch analysis' });
  }
});

/**
 * Delete an analysis
 */
router.delete('/:analysisId', verifyToken, async (req, res) => {
  try {
    const { analysisId } = req.params;

    const result = await pool.query(
      'DELETE FROM analyses WHERE id = $1 AND user_id = $2 RETURNING id',
      [analysisId, req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Analysis not found' });
    }

    res.json({ message: 'Analysis deleted successfully' });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: 'Failed to delete analysis' });
  }
});

export default router;
