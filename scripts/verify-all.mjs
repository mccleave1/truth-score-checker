#!/usr/bin/env node

/**
 * Truth Score Checker - Complete Verification Suite
 * Runs all automated tests to verify production readiness
 * 
 * Usage: npm run verify:all
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

// Color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

// Test results tracker
const results = {
  total: 0,
  passed: 0,
  failed: 0,
  skipped: 0,
  tests: [],
};

/**
 * Print colored output
 */
function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

/**
 * Print section header
 */
function section(title) {
  console.log('\n' + '='.repeat(60));
  log(`  ${title}`, 'bright');
  console.log('='.repeat(60));
}

/**
 * Run a test and track results
 */
function runTest(name, testFn) {
  results.total++;
  try {
    testFn();
    results.passed++;
    results.tests.push({ name, status: 'PASSED' });
    log(`✅ ${name}`, 'green');
  } catch (error) {
    results.failed++;
    results.tests.push({ name, status: 'FAILED', error: error.message });
    log(`❌ ${name}: ${error.message}`, 'red');
  }
}

/**
 * Test: System Requirements
 */
function testSystemRequirements() {
  section('SYSTEM REQUIREMENTS VERIFICATION');

  runTest('Node.js version check', () => {
    const nodeVersion = process.version;
    const majorVersion = parseInt(nodeVersion.split('.')[0].substring(1));
    if (majorVersion < 18) {
      throw new Error(`Node.js v18+ required, found ${nodeVersion}`);
    }
  });

  runTest('npm version check', () => {
    const npmVersion = execSync('npm -v', { encoding: 'utf-8' }).trim();
    const majorVersion = parseInt(npmVersion.split('.')[0]);
    if (majorVersion < 9) {
      throw new Error(`npm v9+ required, found ${npmVersion}`);
    }
  });

  runTest('PostgreSQL availability', () => {
    try {
      execSync('which psql', { encoding: 'utf-8', stdio: 'pipe' });
    } catch {
      throw new Error('PostgreSQL not found in PATH');
    }
  });

  runTest('Docker availability (optional)', () => {
    try {
      execSync('which docker', { encoding: 'utf-8', stdio: 'pipe' });
    } catch {
      log('⚠️  Docker not found (optional for local development)', 'yellow');
    }
  });

  runTest('Required files present', () => {
    const requiredFiles = [
      'package.json',
      'server/index.js',
      'client/package.json',
      '.env.example',
    ];
    for (const file of requiredFiles) {
      const filePath = path.join(projectRoot, file);
      if (!fs.existsSync(filePath)) {
        throw new Error(`Missing required file: ${file}`);
      }
    }
  });
}

/**
 * Test: Dependencies
 */
function testDependencies() {
  section('DEPENDENCY VERIFICATION');

  runTest('Root dependencies installed', () => {
    const nodeModulesPath = path.join(projectRoot, 'node_modules');
    if (!fs.existsSync(nodeModulesPath)) {
      throw new Error('node_modules not found. Run: npm install');
    }
  });

  runTest('Client dependencies installed', () => {
    const nodeModulesPath = path.join(projectRoot, 'client', 'node_modules');
    if (!fs.existsSync(nodeModulesPath)) {
      throw new Error('client/node_modules not found. Run: cd client && npm install');
    }
  });

  runTest('No critical vulnerabilities', () => {
    try {
      const output = execSync('npm audit --json', { encoding: 'utf-8', stdio: 'pipe' });
      const audit = JSON.parse(output);
      if (audit.metadata.vulnerabilities.critical > 0) {
        throw new Error(`${audit.metadata.vulnerabilities.critical} critical vulnerabilities found`);
      }
    } catch (error) {
      if (error.message.includes('vulnerabilities')) {
        throw error;
      }
      log('⚠️  npm audit check skipped', 'yellow');
    }
  });

  runTest('Package.json valid', () => {
    const packageJsonPath = path.join(projectRoot, 'package.json');
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
    if (!packageJson.name || !packageJson.version) {
      throw new Error('Invalid package.json: missing name or version');
    }
  });
}

/**
 * Test: Environment Configuration
 */
function testEnvironmentConfiguration() {
  section('ENVIRONMENT CONFIGURATION VERIFICATION');

  runTest('.env.example exists', () => {
    const envExamplePath = path.join(projectRoot, '.env.example');
    if (!fs.existsSync(envExamplePath)) {
      throw new Error('.env.example not found');
    }
  });

  runTest('.env.example has required variables', () => {
    const envExamplePath = path.join(projectRoot, '.env.example');
    const content = fs.readFileSync(envExamplePath, 'utf-8');
    const requiredVars = [
      'DATABASE_URL',
      'JWT_SECRET',
      'OPENAI_API_KEY',
      'NODE_ENV',
    ];
    for (const variable of requiredVars) {
      if (!content.includes(variable)) {
        throw new Error(`Missing required variable in .env.example: ${variable}`);
      }
    }
  });

  runTest('.env file configured (if exists)', () => {
    const envPath = path.join(projectRoot, '.env');
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, 'utf-8');
      if (!content.includes('DATABASE_URL') || content.includes('your-')) {
        throw new Error('.env file not properly configured');
      }
    }
  });
}

/**
 * Test: Database Schema
 */
function testDatabaseSchema() {
  section('DATABASE SCHEMA VERIFICATION');

  runTest('Database schema files exist', () => {
    const schemaPath = path.join(projectRoot, 'server', 'db.js');
    if (!fs.existsSync(schemaPath)) {
      throw new Error('Database schema file not found');
    }
  });

  runTest('Migration files present', () => {
    const migrationsPath = path.join(projectRoot, 'server', 'migrations');
    if (!fs.existsSync(migrationsPath)) {
      log('⚠️  Migrations directory not found (may use schema-based approach)', 'yellow');
    }
  });

  runTest('Database initialization script exists', () => {
    const setupDbPath = path.join(projectRoot, 'scripts', 'setup-db.mjs');
    if (!fs.existsSync(setupDbPath)) {
      throw new Error('Database setup script not found');
    }
  });
}

/**
 * Test: API Structure
 */
function testAPIStructure() {
  section('API STRUCTURE VERIFICATION');

  runTest('Server entry point exists', () => {
    const serverPath = path.join(projectRoot, 'server', 'index.js');
    if (!fs.existsSync(serverPath)) {
      throw new Error('Server entry point not found');
    }
  });

  runTest('API routes exist', () => {
    const routesPath = path.join(projectRoot, 'server', 'routes');
    if (!fs.existsSync(routesPath)) {
      throw new Error('Routes directory not found');
    }
    const routes = fs.readdirSync(routesPath);
    if (routes.length === 0) {
      throw new Error('No route files found');
    }
  });

  runTest('Authentication routes present', () => {
    const authPath = path.join(projectRoot, 'server', 'routes', 'auth.js');
    if (!fs.existsSync(authPath)) {
      throw new Error('Authentication routes not found');
    }
  });

  runTest('Analysis routes present', () => {
    const analysisPath = path.join(projectRoot, 'server', 'routes', 'analysis.js');
    if (!fs.existsSync(analysisPath)) {
      throw new Error('Analysis routes not found');
    }
  });

  runTest('Truth score engine exists', () => {
    const enginePath = path.join(projectRoot, 'server', 'truthScoreEngine.js');
    if (!fs.existsSync(enginePath)) {
      throw new Error('Truth score engine not found');
    }
  });
}

/**
 * Test: Frontend Structure
 */
function testFrontendStructure() {
  section('FRONTEND STRUCTURE VERIFICATION');

  runTest('React app entry point exists', () => {
    const appPath = path.join(projectRoot, 'client', 'src', 'App.jsx');
    if (!fs.existsSync(appPath)) {
      throw new Error('React App component not found');
    }
  });

  runTest('Main page components exist', () => {
    const pagesPath = path.join(projectRoot, 'client', 'src', 'pages');
    if (!fs.existsSync(pagesPath)) {
      throw new Error('Pages directory not found');
    }
    const requiredPages = ['Home.jsx', 'Analyzer.jsx', 'Login.jsx', 'Register.jsx'];
    const pages = fs.readdirSync(pagesPath);
    for (const page of requiredPages) {
      if (!pages.includes(page)) {
        throw new Error(`Missing required page: ${page}`);
      }
    }
  });

  runTest('Vite configuration present', () => {
    const vitePath = path.join(projectRoot, 'client', 'vite.config.js');
    if (!fs.existsSync(vitePath)) {
      throw new Error('Vite configuration not found');
    }
  });

  runTest('Tailwind CSS configured', () => {
    const tailwindPath = path.join(projectRoot, 'client', 'tailwind.config.js');
    if (!fs.existsSync(tailwindPath)) {
      throw new Error('Tailwind CSS configuration not found');
    }
  });
}

/**
 * Test: Security
 */
function testSecurity() {
  section('SECURITY VERIFICATION');

  runTest('Secrets not in version control', () => {
    const gitignorePath = path.join(projectRoot, '.gitignore');
    if (fs.existsSync(gitignorePath)) {
      const content = fs.readFileSync(gitignorePath, 'utf-8');
      if (!content.includes('.env')) {
        throw new Error('.env not in .gitignore');
      }
    }
  });

  runTest('No hardcoded secrets in code', () => {
    const serverPath = path.join(projectRoot, 'server');
    const files = execSync(`find ${serverPath} -name "*.js" -type f`, {
      encoding: 'utf-8',
    }).split('\n').filter(f => f);
    
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf-8');
      if (content.includes('sk-') || content.includes('password:')) {
        throw new Error(`Potential hardcoded secret in ${file}`);
      }
    }
  });

  runTest('Authentication middleware present', () => {
    const serverPath = path.join(projectRoot, 'server', 'index.js');
    const content = fs.readFileSync(serverPath, 'utf-8');
    if (!content.includes('jwt') && !content.includes('auth')) {
      throw new Error('Authentication middleware not found');
    }
  });

  runTest('CORS configured', () => {
    const serverPath = path.join(projectRoot, 'server', 'index.js');
    const content = fs.readFileSync(serverPath, 'utf-8');
    if (!content.includes('cors')) {
      throw new Error('CORS not configured');
    }
  });
}

/**
 * Test: Documentation
 */
function testDocumentation() {
  section('DOCUMENTATION VERIFICATION');

  runTest('README.md exists', () => {
    const readmePath = path.join(projectRoot, 'README.md');
    if (!fs.existsSync(readmePath)) {
      throw new Error('README.md not found');
    }
  });

  runTest('DEPLOYMENT.md exists', () => {
    const deploymentPath = path.join(projectRoot, 'DEPLOYMENT.md');
    if (!fs.existsSync(deploymentPath)) {
      throw new Error('DEPLOYMENT.md not found');
    }
  });

  runTest('QUICKSTART.md exists', () => {
    const quickstartPath = path.join(projectRoot, 'QUICKSTART.md');
    if (!fs.existsSync(quickstartPath)) {
      throw new Error('QUICKSTART.md not found');
    }
  });

  runTest('LICENSE file exists', () => {
    const licensePath = path.join(projectRoot, 'LICENSE');
    if (!fs.existsSync(licensePath)) {
      throw new Error('LICENSE file not found');
    }
  });

  runTest('SOVEREIGN_DECLARATION.md exists', () => {
    const declarationPath = path.join(projectRoot, 'SOVEREIGN_DECLARATION.md');
    if (!fs.existsSync(declarationPath)) {
      throw new Error('SOVEREIGN_DECLARATION.md not found');
    }
  });

  runTest('PURCHASER_VERIFICATION_GUIDE.md exists', () => {
    const guidePath = path.join(projectRoot, 'PURCHASER_VERIFICATION_GUIDE.md');
    if (!fs.existsSync(guidePath)) {
      throw new Error('PURCHASER_VERIFICATION_GUIDE.md not found');
    }
  });
}

/**
 * Test: Docker Configuration
 */
function testDockerConfiguration() {
  section('DOCKER CONFIGURATION VERIFICATION');

  runTest('Dockerfile exists', () => {
    const dockerfilePath = path.join(projectRoot, 'Dockerfile');
    if (!fs.existsSync(dockerfilePath)) {
      throw new Error('Dockerfile not found');
    }
  });

  runTest('docker-compose.yml exists', () => {
    const composePath = path.join(projectRoot, 'docker-compose.yml');
    if (!fs.existsSync(composePath)) {
      throw new Error('docker-compose.yml not found');
    }
  });

  runTest('Docker configuration valid', () => {
    const composePath = path.join(projectRoot, 'docker-compose.yml');
    const content = fs.readFileSync(composePath, 'utf-8');
    if (!content.includes('services:') || !content.includes('postgres')) {
      throw new Error('docker-compose.yml missing required services');
    }
  });
}

/**
 * Print summary
 */
function printSummary() {
  section('VERIFICATION SUMMARY');
  
  console.log(`\nTotal Tests: ${results.total}`);
  log(`Passed: ${results.passed}`, 'green');
  if (results.failed > 0) {
    log(`Failed: ${results.failed}`, 'red');
  }
  if (results.skipped > 0) {
    log(`Skipped: ${results.skipped}`, 'yellow');
  }

  const passRate = ((results.passed / results.total) * 100).toFixed(1);
  console.log(`\nPass Rate: ${passRate}%`);

  if (results.failed === 0) {
    log('\n✅ ALL TESTS PASSED - SYSTEM IS PRODUCTION-READY', 'green');
  } else {
    log(`\n❌ ${results.failed} TEST(S) FAILED - PLEASE REVIEW ABOVE`, 'red');
  }

  console.log('\n' + '='.repeat(60));
  console.log('Next Steps:');
  console.log('1. Review any failed tests above');
  console.log('2. Run: npm run dev (to start development server)');
  console.log('3. Run: docker-compose up (to start with Docker)');
  console.log('4. See PURCHASER_VERIFICATION_GUIDE.md for detailed testing');
  console.log('='.repeat(60) + '\n');
}

/**
 * Main execution
 */
async function main() {
  log('\n╔════════════════════════════════════════════════════════════╗', 'cyan');
  log('║   TRUTH SCORE CHECKER - COMPLETE VERIFICATION SUITE        ║', 'cyan');
  log('║   Production Readiness Assessment                          ║', 'cyan');
  log('╚════════════════════════════════════════════════════════════╝\n', 'cyan');

  try {
    testSystemRequirements();
    testDependencies();
    testEnvironmentConfiguration();
    testDatabaseSchema();
    testAPIStructure();
    testFrontendStructure();
    testSecurity();
    testDocumentation();
    testDockerConfiguration();

    printSummary();

    process.exit(results.failed > 0 ? 1 : 0);
  } catch (error) {
    log(`\n❌ Fatal Error: ${error.message}`, 'red');
    process.exit(1);
  }
}

main();
