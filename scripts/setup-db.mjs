import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432
});

const SQL_SCHEMA = `
-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create analyses table
CREATE TABLE IF NOT EXISTS analyses (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  input_text TEXT NOT NULL,
  truth_score INT NOT NULL,
  hallucination_flag BOOLEAN NOT NULL DEFAULT FALSE,
  analysis_report JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create sources table (for future citation verification)
CREATE TABLE IF NOT EXISTS sources (
  id SERIAL PRIMARY KEY,
  analysis_id INT NOT NULL REFERENCES analyses(id) ON DELETE CASCADE,
  source_url VARCHAR(255),
  source_reliability_score DECIMAL(3,2),
  verification_status VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_analyses_user_id ON analyses(user_id);
CREATE INDEX IF NOT EXISTS idx_analyses_created_at ON analyses(created_at);
CREATE INDEX IF NOT EXISTS idx_sources_analysis_id ON sources(analysis_id);
`;

async function setupDatabase() {
  try {
    console.log('🔧 Setting up Truth Score Checker database...');

    // Create database if it doesn't exist
    const dbName = process.env.DB_NAME || 'truthscore_db';
    const checkDbQuery = `SELECT 1 FROM pg_database WHERE datname = '${dbName}'`;

    const checkResult = await pool.query(checkDbQuery);
    if (checkResult.rows.length === 0) {
      console.log(`📦 Creating database: ${dbName}`);
      await pool.query(`CREATE DATABASE ${dbName}`);
    }

    // Close the initial connection
    await pool.end();

    // Connect to the new database
    const dbPool = new Pool({
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      database: dbName
    });

    // Create tables
    console.log('📋 Creating tables...');
    await dbPool.query(SQL_SCHEMA);

    console.log('✅ Database setup complete!');
    console.log(`📊 Database: ${dbName}`);
    console.log('📝 Tables created: users, analyses, sources');

    await dbPool.end();
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    process.exit(1);
  }
}

setupDatabase();
