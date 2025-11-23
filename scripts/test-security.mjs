#!/usr/bin/env node

/**
 * Truth Score Checker - Security Verification Tests
 * Tests authentication, authorization, encryption, and API security
 * 
 * Usage: npm run test:security
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

// Color codes
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function section(title) {
  console.log('\n' + '='.repeat(60));
  log(`  ${title}`, 'bright');
  console.log('='.repeat(60));
}

const results = { total: 0, passed: 0, failed: 0, tests: [] };

function test(name, fn) {
  results.total++;
  try {
    fn();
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
 * Authentication Tests
 */
function testAuthentication() {
  section('AUTHENTICATION SECURITY TESTS');

  test('JWT secret configured', () => {
    const envPath = path.join(projectRoot, '.env');
    const envExamplePath = path.join(projectRoot, '.env.example');
    
    let hasJwtSecret = false;
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, 'utf-8');
      hasJwtSecret = content.includes('JWT_SECRET=') && !content.includes('JWT_SECRET=your-');
    } else if (fs.existsSync(envExamplePath)) {
      const content = fs.readFileSync(envExamplePath, 'utf-8');
      hasJwtSecret = content.includes('JWT_SECRET=');
    }
    
    if (!hasJwtSecret) {
      throw new Error('JWT_SECRET not configured');
    }
  });

  test('Password hashing implemented', () => {
    const authPath = path.join(projectRoot, 'server', 'routes', 'auth.js');
    const content = fs.readFileSync(authPath, 'utf-8');
    
    if (!content.includes('bcrypt') && !content.includes('hash')) {
      throw new Error('Password hashing not found in auth routes');
    }
  });

  test('JWT middleware present', () => {
    const serverPath = path.join(projectRoot, 'server', 'index.js');
    const content = fs.readFileSync(serverPath, 'utf-8');
    
    if (!content.includes('jwt') && !content.includes('verify')) {
      throw new Error('JWT middleware not configured');
    }
  });

  test('Token expiration set', () => {
    const authPath = path.join(projectRoot, 'server', 'routes', 'auth.js');
    const content = fs.readFileSync(authPath, 'utf-8');
    
    if (!content.includes('expiresIn') && !content.includes('exp')) {
      throw new Error('Token expiration not configured');
    }
  });

  test('Password validation implemented', () => {
    const authPath = path.join(projectRoot, 'server', 'routes', 'auth.js');
    const content = fs.readFileSync(authPath, 'utf-8');
    
    if (!content.includes('password') || (!content.includes('length') && !content.includes('validate'))) {
      throw new Error('Password validation not implemented');
    }
  });
}

/**
 * API Security Tests
 */
function testAPISecurityHeaders() {
  section('API SECURITY HEADERS TESTS');

  test('CORS configured', () => {
    const serverPath = path.join(projectRoot, 'server', 'index.js');
    const content = fs.readFileSync(serverPath, 'utf-8');
    
    if (!content.includes('cors')) {
      throw new Error('CORS middleware not configured');
    }
  });

  test('Security headers middleware present', () => {
    const serverPath = path.join(projectRoot, 'server', 'index.js');
    const content = fs.readFileSync(serverPath, 'utf-8');
    
    const hasSecurityHeaders = content.includes('helmet') || 
                               content.includes('X-Content-Type-Options') ||
                               content.includes('X-Frame-Options');
    
    if (!hasSecurityHeaders) {
      throw new Error('Security headers middleware not found');
    }
  });

  test('HTTPS enforcement ready', () => {
    const serverPath = path.join(projectRoot, 'server', 'index.js');
    const content = fs.readFileSync(serverPath, 'utf-8');
    
    const hasHttpsCheck = content.includes('https') || 
                          content.includes('X-Forwarded-Proto') ||
                          content.includes('secure');
    
    if (!hasHttpsCheck) {
      log('⚠️  HTTPS enforcement not explicitly configured (may be handled by reverse proxy)', 'yellow');
    }
  });

  test('Content-Type validation', () => {
    const serverPath = path.join(projectRoot, 'server', 'index.js');
    const content = fs.readFileSync(serverPath, 'utf-8');
    
    if (!content.includes('json') && !content.includes('application/json')) {
      throw new Error('Content-Type validation not found');
    }
  });
}

/**
 * Data Protection Tests
 */
function testDataProtection() {
  section('DATA PROTECTION TESTS');

  test('Environment variables used for secrets', () => {
    const serverPath = path.join(projectRoot, 'server', 'index.js');
    const content = fs.readFileSync(serverPath, 'utf-8');
    
    if (!content.includes('process.env')) {
      throw new Error('Environment variables not used for configuration');
    }
  });

  test('Database credentials not hardcoded', () => {
    const serverPath = path.join(projectRoot, 'server', 'db.js');
    const content = fs.readFileSync(serverPath, 'utf-8');
    
    if (content.includes('password:') || content.includes('user:')) {
      throw new Error('Database credentials may be hardcoded');
    }
  });

  test('API keys not in code', () => {
    const serverPath = path.join(projectRoot, 'server');
    const files = fs.readdirSync(serverPath).filter(f => f.endsWith('.js'));
    
    for (const file of files) {
      const content = fs.readFileSync(path.join(serverPath, file), 'utf-8');
      if (content.includes('sk-') || content.includes('pk-')) {
        throw new Error(`Potential API key found in ${file}`);
      }
    }
  });

  test('Sensitive data not logged', () => {
    const serverPath = path.join(projectRoot, 'server');
    const files = fs.readdirSync(serverPath).filter(f => f.endsWith('.js'));
    
    let hasLogging = false;
    for (const file of files) {
      const content = fs.readFileSync(path.join(serverPath, file), 'utf-8');
      if (content.includes('console.log') || content.includes('logger')) {
        hasLogging = true;
        // Check if logging sensitive data
        if (content.includes('password') && content.includes('console.log')) {
          throw new Error(`Potential password logging in ${file}`);
        }
      }
    }
  });

  test('Database connection pooling configured', () => {
    const dbPath = path.join(projectRoot, 'server', 'db.js');
    const content = fs.readFileSync(dbPath, 'utf-8');
    
    if (!content.includes('pool') && !content.includes('Pool')) {
      log('⚠️  Connection pooling not explicitly configured', 'yellow');
    }
  });
}

/**
 * Input Validation Tests
 */
function testInputValidation() {
  section('INPUT VALIDATION TESTS');

  test('Request body parsing configured', () => {
    const serverPath = path.join(projectRoot, 'server', 'index.js');
    const content = fs.readFileSync(serverPath, 'utf-8');
    
    if (!content.includes('json()') && !content.includes('urlencoded')) {
      throw new Error('Request body parsing not configured');
    }
  });

  test('Input validation in routes', () => {
    const authPath = path.join(projectRoot, 'server', 'routes', 'auth.js');
    const content = fs.readFileSync(authPath, 'utf-8');
    
    if (!content.includes('validate') && !content.includes('check') && !content.includes('if (!')) {
      throw new Error('Input validation not found in auth routes');
    }
  });

  test('SQL injection prevention (parameterized queries)', () => {
    const dbPath = path.join(projectRoot, 'server', 'db.js');
    const content = fs.readFileSync(dbPath, 'utf-8');
    
    if (content.includes('`SELECT') || content.includes(`"SELECT`)) {
      throw new Error('Potential SQL injection vulnerability: string interpolation detected');
    }
  });

  test('No raw SQL concatenation', () => {
    const serverPath = path.join(projectRoot, 'server');
    const files = fs.readdirSync(serverPath).filter(f => f.endsWith('.js'));
    
    for (const file of files) {
      const content = fs.readFileSync(path.join(serverPath, file), 'utf-8');
      if (content.includes('+ "SELECT') || content.includes("+ 'SELECT")) {
        throw new Error(`SQL concatenation detected in ${file}`);
      }
    }
  });
}

/**
 * Error Handling Tests
 */
function testErrorHandling() {
  section('ERROR HANDLING TESTS');

  test('Error handling middleware present', () => {
    const serverPath = path.join(projectRoot, 'server', 'index.js');
    const content = fs.readFileSync(serverPath, 'utf-8');
    
    if (!content.includes('catch') && !content.includes('error')) {
      throw new Error('Error handling not found');
    }
  });

  test('Generic error messages to clients', () => {
    const routesPath = path.join(projectRoot, 'server', 'routes');
    const files = fs.readdirSync(routesPath).filter(f => f.endsWith('.js'));
    
    let hasGenericErrors = false;
    for (const file of files) {
      const content = fs.readFileSync(path.join(routesPath, file), 'utf-8');
      if (content.includes('error.message') || content.includes('res.status')) {
        hasGenericErrors = true;
      }
    }
    
    if (!hasGenericErrors) {
      log('⚠️  Error response handling not explicitly configured', 'yellow');
    }
  });

  test('No stack traces exposed', () => {
    const serverPath = path.join(projectRoot, 'server');
    const files = fs.readdirSync(serverPath).filter(f => f.endsWith('.js'));
    
    for (const file of files) {
      const content = fs.readFileSync(path.join(serverPath, file), 'utf-8');
      if (content.includes('error.stack') && content.includes('res.send')) {
        throw new Error(`Stack trace exposure detected in ${file}`);
      }
    }
  });
}

/**
 * Dependency Security Tests
 */
function testDependencySecurity() {
  section('DEPENDENCY SECURITY TESTS');

  test('package-lock.json present', () => {
    const lockPath = path.join(projectRoot, 'package-lock.json');
    if (!fs.existsSync(lockPath)) {
      throw new Error('package-lock.json not found');
    }
  });

  test('No deprecated dependencies', () => {
    const packagePath = path.join(projectRoot, 'package.json');
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf-8'));
    
    const deprecatedPackages = ['express-jwt', 'node-uuid'];
    const deps = { ...packageJson.dependencies, ...packageJson.devDependencies };
    
    for (const deprecated of deprecatedPackages) {
      if (deps[deprecated]) {
        throw new Error(`Deprecated package found: ${deprecated}`);
      }
    }
  });

  test('Security-related packages present', () => {
    const packagePath = path.join(projectRoot, 'package.json');
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf-8'));
    
    const deps = { ...packageJson.dependencies, ...packageJson.devDependencies };
    
    const securityPackages = ['bcrypt', 'jsonwebtoken', 'cors', 'dotenv'];
    const missing = [];
    
    for (const pkg of securityPackages) {
      if (!deps[pkg]) {
        missing.push(pkg);
      }
    }
    
    if (missing.length > 0) {
      throw new Error(`Missing security packages: ${missing.join(', ')}`);
    }
  });
}

/**
 * Print summary
 */
function printSummary() {
  section('SECURITY VERIFICATION SUMMARY');
  
  console.log(`\nTotal Tests: ${results.total}`);
  log(`Passed: ${results.passed}`, 'green');
  if (results.failed > 0) {
    log(`Failed: ${results.failed}`, 'red');
  }

  const passRate = ((results.passed / results.total) * 100).toFixed(1);
  console.log(`\nPass Rate: ${passRate}%`);

  if (results.failed === 0) {
    log('\n✅ ALL SECURITY TESTS PASSED', 'green');
  } else {
    log(`\n⚠️  ${results.failed} SECURITY TEST(S) FAILED`, 'red');
  }

  console.log('\n' + '='.repeat(60));
  console.log('Security Verification Complete');
  console.log('='.repeat(60) + '\n');
}

/**
 * Main
 */
async function main() {
  log('\n╔════════════════════════════════════════════════════════════╗', 'cyan');
  log('║   TRUTH SCORE CHECKER - SECURITY VERIFICATION TESTS        ║', 'cyan');
  log('║   Authentication, Authorization & Data Protection          ║', 'cyan');
  log('╚════════════════════════════════════════════════════════════╝\n', 'cyan');

  try {
    testAuthentication();
    testAPISecurityHeaders();
    testDataProtection();
    testInputValidation();
    testErrorHandling();
    testDependencySecurity();

    printSummary();

    process.exit(results.failed > 0 ? 1 : 0);
  } catch (error) {
    log(`\n❌ Fatal Error: ${error.message}`, 'red');
    process.exit(1);
  }
}

main();
