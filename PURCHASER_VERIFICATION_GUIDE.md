# PURCHASER VERIFICATION GUIDE
## Truth Score Checker - Pre-Acquisition Testing & Verification

> **"How much truth can we restore to a world drowning in synthetic lies? As much as we dare to inscribe."**

**Purpose**: This guide enables purchasers to independently verify that the Truth Score Checker is production-ready, secure, and fully functional before acquisition.

**Estimated Time**: 2-3 hours for complete verification

---

## 📋 QUICK START VERIFICATION (15 minutes)

### Step 1: Extract and Setup
```bash
# Extract the package
tar -xzf truth_score_checker_COMPLETE_AUCTION_PACKAGE.tar.gz
cd truth_score_checker

# Install dependencies
npm install
cd client && npm install && cd ..
```

### Step 2: Run Automated Tests
```bash
# Run all verification tests
npm run verify:all
```

### Step 3: Check Results
- ✅ All tests pass
- ✅ No critical errors
- ✅ System ready for detailed verification

---

## 🔧 SYSTEM REQUIREMENTS

### Minimum Requirements

| Component | Requirement | Verified |
|-----------|-------------|----------|
| **Node.js** | v18.0.0+ | [ ] |
| **npm** | v9.0.0+ | [ ] |
| **PostgreSQL** | v12.0+ | [ ] |
| **Docker** | v20.10+ (optional) | [ ] |
| **RAM** | 4GB minimum | [ ] |
| **Disk Space** | 2GB available | [ ] |
| **Internet** | Required for OpenAI API | [ ] |

### Verification Script
```bash
npm run verify:requirements
```

**Expected Output**:
```
✅ Node.js: v18.0.0
✅ npm: v9.0.0
✅ PostgreSQL: v12.0
✅ Docker: v20.10.0
✅ RAM: 8GB available
✅ Disk Space: 50GB available
```

---

## 🚀 DEPLOYMENT VERIFICATION

### Option 1: Local Development (Fastest - 15 minutes)

```bash
# Start PostgreSQL (if not running)
# On macOS: brew services start postgresql
# On Linux: sudo service postgresql start
# On Windows: Use PostgreSQL installer

# Setup environment
cp .env.example .env
# Edit .env with your PostgreSQL credentials

# Setup database
npm run db:setup

# Start development server
npm run dev

# Expected: Server running on http://localhost:5000
# Expected: Client running on http://localhost:5173
```

### Option 2: Docker Deployment (Recommended - 10 minutes)

```bash
# Start with Docker Compose
docker-compose up -d

# Wait 30 seconds for services to start
sleep 30

# Verify containers are running
docker-compose ps

# Expected: All containers running (web, api, db)
```

### Option 3: Production Deployment (See DEPLOYMENT.md)

Supported platforms:
- Railway.app (15 minutes)
- Heroku (20 minutes)
- AWS EC2 + RDS (1-2 hours)
- DigitalOcean (30 minutes)
- Self-Hosted VPS (1-2 hours)

---

## ✅ AUTOMATED TEST SCRIPTS

### Running All Tests

```bash
# Run complete verification suite
npm run verify:all

# Or run individual test suites:
npm run verify:requirements      # System requirements
npm run verify:setup             # Database setup
npm run verify:api               # API endpoints
npm run verify:auth              # Authentication
npm run verify:analysis          # Analysis engine
npm run verify:security          # Security checks
npm run verify:performance       # Performance benchmarks
npm run verify:deployment        # Deployment readiness
```

### Test Scripts Location

All automated test scripts are located in: `scripts/verify/`

```
scripts/verify/
├── verify-requirements.js       # System requirements check
├── verify-setup.js              # Database setup verification
├── verify-api.js                # API endpoint testing
├── verify-auth.js               # Authentication testing
├── verify-analysis.js           # Analysis engine testing
├── verify-security.js           # Security verification
├── verify-performance.js        # Performance benchmarks
└── verify-deployment.js         # Deployment readiness
```

---

## 🔐 SECURITY VERIFICATION CHECKLIST

### Phase 1: Authentication & Authorization

#### Test 1.1: User Registration
```bash
npm run test:auth:register
```

**Verification Points**:
- [ ] User can register with valid email
- [ ] Password is hashed (not stored in plain text)
- [ ] Duplicate email rejected
- [ ] Weak password rejected
- [ ] Response doesn't expose sensitive data

**Expected Response**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "userId": "uuid-here"
}
```

#### Test 1.2: User Login
```bash
npm run test:auth:login
```

**Verification Points**:
- [ ] Valid credentials accepted
- [ ] Invalid credentials rejected
- [ ] JWT token issued on success
- [ ] Token contains correct claims
- [ ] Token expiration set (24 hours)
- [ ] Password never logged

**Expected Response**:
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "expiresIn": 86400
}
```

#### Test 1.3: JWT Token Validation
```bash
npm run test:auth:jwt
```

**Verification Points**:
- [ ] Valid token accepted
- [ ] Expired token rejected
- [ ] Tampered token rejected
- [ ] Missing token rejected
- [ ] Invalid signature rejected

#### Test 1.4: Password Security
```bash
npm run test:auth:password
```

**Verification Points**:
- [ ] Passwords hashed with bcrypt
- [ ] Salt rounds: 10+
- [ ] Password never logged
- [ ] Password never sent in responses
- [ ] Password never sent in URLs

---

### Phase 2: API Security

#### Test 2.1: CORS Protection
```bash
npm run test:security:cors
```

**Verification Points**:
- [ ] Only allowed origins accepted
- [ ] Preflight requests handled
- [ ] Credentials properly handled
- [ ] Unauthorized origins rejected

#### Test 2.2: SQL Injection Prevention
```bash
npm run test:security:sql-injection
```

**Verification Points**:
- [ ] Parameterized queries used
- [ ] SQL injection attempts blocked
- [ ] Error messages don't expose schema
- [ ] No raw SQL concatenation

#### Test 2.3: XSS Protection
```bash
npm run test:security:xss
```

**Verification Points**:
- [ ] HTML entities escaped
- [ ] Script tags sanitized
- [ ] Event handlers removed
- [ ] Content Security Policy set

#### Test 2.4: CSRF Protection
```bash
npm run test:security:csrf
```

**Verification Points**:
- [ ] CSRF tokens generated
- [ ] Tokens validated on POST/PUT/DELETE
- [ ] Token rotation implemented
- [ ] SameSite cookie set

#### Test 2.5: Rate Limiting
```bash
npm run test:security:rate-limiting
```

**Verification Points**:
- [ ] Rate limits enforced
- [ ] Limits reset properly
- [ ] Burst protection active
- [ ] IP-based tracking working

---

### Phase 3: Data Security

#### Test 3.1: HTTPS/SSL
```bash
npm run test:security:https
```

**Verification Points**:
- [ ] HTTPS enforced
- [ ] Valid SSL certificate
- [ ] Certificate not expired
- [ ] HSTS headers set
- [ ] Mixed content blocked

#### Test 3.2: Data Encryption
```bash
npm run test:security:encryption
```

**Verification Points**:
- [ ] Sensitive data encrypted at rest
- [ ] Encryption keys secured
- [ ] Encryption algorithm: AES-256
- [ ] IV properly generated
- [ ] Decryption working correctly

#### Test 3.3: Database Security
```bash
npm run test:security:database
```

**Verification Points**:
- [ ] Database credentials not in code
- [ ] Environment variables used
- [ ] Connection pooling enabled
- [ ] Prepared statements used
- [ ] Least privilege database user

#### Test 3.4: API Key Security
```bash
npm run test:security:api-keys
```

**Verification Points**:
- [ ] API keys not in code
- [ ] Environment variables used
- [ ] Keys never logged
- [ ] Keys never sent in responses
- [ ] Key rotation possible

---

### Phase 4: Application Security

#### Test 4.1: Input Validation
```bash
npm run test:security:input-validation
```

**Verification Points**:
- [ ] All inputs validated
- [ ] Type checking enforced
- [ ] Length limits enforced
- [ ] Format validation working
- [ ] Whitelist approach used

#### Test 4.2: Error Handling
```bash
npm run test:security:error-handling
```

**Verification Points**:
- [ ] Generic error messages to users
- [ ] Detailed errors in logs only
- [ ] Stack traces not exposed
- [ ] Sensitive data not in errors
- [ ] Error logging working

#### Test 4.3: Dependency Security
```bash
npm run test:security:dependencies
```

**Verification Points**:
- [ ] No known vulnerabilities
- [ ] Dependencies up to date
- [ ] npm audit passes
- [ ] Lock file present
- [ ] Supply chain risks assessed

#### Test 4.4: Secrets Management
```bash
npm run test:security:secrets
```

**Verification Points**:
- [ ] Secrets not in repository
- [ ] .env.example provided
- [ ] Secrets in environment variables
- [ ] Secrets not logged
- [ ] Rotation mechanism available

---

## 🧪 FUNCTIONAL VERIFICATION

### Test Suite 1: Core Features

#### Test 1.1: Text Analysis
```bash
npm run test:features:analysis
```

**Test Cases**:
- [ ] Submit valid text for analysis
- [ ] Analysis completes successfully
- [ ] Truth score calculated
- [ ] Hallucination score calculated
- [ ] Consistency score calculated
- [ ] Results returned within 5 seconds

**Expected Output**:
```json
{
  "analysisId": "uuid",
  "text": "...",
  "truthScore": 0.85,
  "hallucination": {
    "score": 0.15,
    "factors": [...]
  },
  "consistency": {
    "score": 0.92,
    "factors": [...]
  },
  "timestamp": "2025-11-19T..."
}
```

#### Test 1.2: User Dashboard
```bash
npm run test:features:dashboard
```

**Test Cases**:
- [ ] Dashboard loads
- [ ] Analysis history displayed
- [ ] Statistics calculated correctly
- [ ] Filters working
- [ ] Export functionality working

#### Test 1.3: Analysis History
```bash
npm run test:features:history
```

**Test Cases**:
- [ ] History retrieves all analyses
- [ ] Pagination working
- [ ] Sorting working
- [ ] Filtering working
- [ ] Delete functionality working

---

### Test Suite 2: API Endpoints

#### Test 2.1: Authentication Endpoints
```bash
npm run test:api:auth
```

**Endpoints Tested**:
- [ ] POST /api/auth/register
- [ ] POST /api/auth/login
- [ ] POST /api/auth/logout
- [ ] POST /api/auth/refresh
- [ ] GET /api/auth/me

#### Test 2.2: Analysis Endpoints
```bash
npm run test:api:analysis
```

**Endpoints Tested**:
- [ ] POST /api/analysis/submit
- [ ] GET /api/analysis/:id
- [ ] GET /api/analysis/history
- [ ] DELETE /api/analysis/:id
- [ ] GET /api/analysis/stats

#### Test 2.3: User Endpoints
```bash
npm run test:api:user
```

**Endpoints Tested**:
- [ ] GET /api/user/profile
- [ ] PUT /api/user/profile
- [ ] POST /api/user/change-password
- [ ] DELETE /api/user/account

---

## ⚡ PERFORMANCE VERIFICATION

### Test 1: Response Time Benchmarks
```bash
npm run test:performance:response-time
```

**Benchmarks**:
- [ ] API response time: < 500ms (p95)
- [ ] Analysis completion: < 5 seconds
- [ ] Database queries: < 100ms (p95)
- [ ] Frontend load time: < 2 seconds
- [ ] Dashboard render: < 1 second

**Expected Output**:
```
API Response Times:
  POST /api/auth/login: 145ms (p95)
  POST /api/analysis/submit: 3200ms (p95)
  GET /api/analysis/history: 85ms (p95)

✅ All response times within acceptable ranges
```

### Test 2: Concurrent User Load
```bash
npm run test:performance:load
```

**Load Test Parameters**:
- [ ] 100 concurrent users
- [ ] 10 requests per user
- [ ] 60-second duration
- [ ] Error rate: < 1%
- [ ] Response time degradation: < 20%

**Expected Output**:
```
Load Test Results:
  Total Requests: 1000
  Successful: 995 (99.5%)
  Failed: 5 (0.5%)
  Average Response Time: 250ms
  p95 Response Time: 450ms
  p99 Response Time: 850ms

✅ System handles 100 concurrent users
```

### Test 3: Database Performance
```bash
npm run test:performance:database
```

**Tests**:
- [ ] Query performance: < 100ms
- [ ] Index usage verified
- [ ] Connection pooling working
- [ ] No N+1 queries
- [ ] Slow query log clean

### Test 4: Memory Usage
```bash
npm run test:performance:memory
```

**Benchmarks**:
- [ ] Initial memory: < 100MB
- [ ] After 1000 requests: < 200MB
- [ ] No memory leaks detected
- [ ] Garbage collection working

---

## 🚀 DEPLOYMENT READINESS

### Pre-Deployment Checklist

```bash
npm run verify:deployment
```

**Verification Points**:
- [ ] All dependencies installed
- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] SSL certificate valid
- [ ] Secrets properly secured
- [ ] Logging configured
- [ ] Monitoring configured
- [ ] Backups configured
- [ ] Disaster recovery plan documented
- [ ] Performance baseline established

### Production Deployment Verification

After deploying to production:

```bash
npm run verify:production
```

**Verification Points**:
- [ ] Application accessible
- [ ] HTTPS working
- [ ] Database connected
- [ ] API responding
- [ ] Authentication working
- [ ] Analysis engine working
- [ ] Monitoring active
- [ ] Logging active
- [ ] Backups running
- [ ] Error tracking working

---

## 🐛 TROUBLESHOOTING GUIDE

### Issue 1: Database Connection Failed

**Symptoms**:
- Error: "Cannot connect to PostgreSQL"
- Application won't start

**Solutions**:
```bash
# Check PostgreSQL is running
sudo service postgresql status

# Check credentials in .env
cat .env | grep DATABASE

# Test connection directly
psql -h localhost -U postgres -d truth_score_checker

# Verify database exists
psql -h localhost -U postgres -l | grep truth_score_checker

# Reset database
npm run db:reset
```

### Issue 2: OpenAI API Key Invalid

**Symptoms**:
- Error: "Invalid API key"
- Analysis fails

**Solutions**:
```bash
# Verify API key in .env
echo $OPENAI_API_KEY

# Test API key directly
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer $OPENAI_API_KEY"

# Update API key if needed
# Edit .env and restart server
npm run dev
```

### Issue 3: Port Already in Use

**Symptoms**:
- Error: "EADDRINUSE: address already in use :::5000"

**Solutions**:
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or use different port
PORT=5001 npm run dev
```

### Issue 4: Authentication Token Expired

**Symptoms**:
- Error: "Token expired"
- User logged out unexpectedly

**Solutions**:
```bash
# Clear browser cache and cookies
# Log in again

# Or use refresh token
# POST /api/auth/refresh

# Check token expiration in .env
echo $JWT_EXPIRATION
```

### Issue 5: Analysis Engine Timeout

**Symptoms**:
- Analysis takes > 10 seconds
- Timeout error

**Solutions**:
```bash
# Check OpenAI API status
# https://status.openai.com/

# Increase timeout in config
# Edit server/config.js
# Set ANALYSIS_TIMEOUT = 30000

# Check text length
# Limit to 5000 characters

# Restart server
npm run dev
```

### Issue 6: Memory Leak

**Symptoms**:
- Memory usage keeps increasing
- Application crashes after hours

**Solutions**:
```bash
# Monitor memory usage
npm run test:performance:memory

# Check for event listener leaks
# Review server/index.js

# Restart application daily
# Add cron job: 0 3 * * * systemctl restart truth-score-checker

# Update dependencies
npm update
```

### Issue 7: SSL Certificate Error

**Symptoms**:
- Error: "SSL certificate problem"
- HTTPS not working

**Solutions**:
```bash
# Check certificate expiration
openssl x509 -in /path/to/cert.pem -noout -dates

# Renew certificate
# For Let's Encrypt: certbot renew

# Update certificate path in config
# Restart server
```

### Issue 8: Docker Container Won't Start

**Symptoms**:
- Docker container exits immediately
- Error in logs

**Solutions**:
```bash
# Check logs
docker-compose logs api

# Check environment variables
docker-compose config

# Rebuild image
docker-compose build --no-cache

# Start with verbose output
docker-compose up --verbose

# Check resource limits
docker stats
```

---

## 📊 VERIFICATION REPORT TEMPLATE

Use this template to document your verification:

```markdown
# Truth Score Checker - Verification Report

**Date**: [Date]
**Verifier**: [Name]
**Environment**: [Local/Docker/Cloud]

## System Requirements
- [ ] Node.js v18+: ✅/❌
- [ ] PostgreSQL v12+: ✅/❌
- [ ] Docker v20+: ✅/❌
- [ ] RAM 4GB+: ✅/❌

## Security Verification
- [ ] Authentication: ✅/❌
- [ ] Authorization: ✅/❌
- [ ] HTTPS/SSL: ✅/❌
- [ ] SQL Injection Prevention: ✅/❌
- [ ] XSS Protection: ✅/❌
- [ ] CSRF Protection: ✅/❌
- [ ] Rate Limiting: ✅/❌

## Functional Verification
- [ ] User Registration: ✅/❌
- [ ] User Login: ✅/❌
- [ ] Text Analysis: ✅/❌
- [ ] Dashboard: ✅/❌
- [ ] History: ✅/❌

## Performance Verification
- [ ] API Response Time: ✅/❌
- [ ] Analysis Speed: ✅/❌
- [ ] Load Handling: ✅/❌
- [ ] Memory Usage: ✅/❌

## Deployment Readiness
- [ ] Production Ready: ✅/❌
- [ ] Scalable: ✅/❌
- [ ] Maintainable: ✅/❌
- [ ] Documented: ✅/❌

## Issues Found
1. [Issue 1]
2. [Issue 2]
3. [Issue 3]

## Recommendations
1. [Recommendation 1]
2. [Recommendation 2]

## Overall Assessment
**Status**: ✅ READY FOR ACQUISITION / ⚠️ NEEDS FIXES / ❌ NOT READY

**Comments**: [Your assessment]

**Signature**: [Your name]
**Date**: [Date]
```

---

## 📞 SUPPORT & ESCALATION

### If Tests Fail

1. **Check logs**: `npm run logs`
2. **Review troubleshooting**: See section above
3. **Run diagnostic**: `npm run verify:diagnostic`
4. **Contact THE**: Provide diagnostic output

### Diagnostic Command

```bash
npm run verify:diagnostic
```

This generates a comprehensive diagnostic report including:
- System information
- Dependency versions
- Configuration status
- Error logs
- Performance metrics
- Recommendations

---

## ✅ FINAL VERIFICATION CHECKLIST

Before acquisition, ensure all items are verified:

### Phase 1: Requirements (15 minutes)
- [ ] System requirements met
- [ ] All dependencies installed
- [ ] Environment configured
- [ ] Database accessible

### Phase 2: Security (30 minutes)
- [ ] All security tests pass
- [ ] No vulnerabilities found
- [ ] SSL/TLS configured
- [ ] Secrets properly managed

### Phase 3: Functionality (45 minutes)
- [ ] All features working
- [ ] API endpoints responding
- [ ] Analysis engine accurate
- [ ] Dashboard functional

### Phase 4: Performance (30 minutes)
- [ ] Response times acceptable
- [ ] Load handling adequate
- [ ] Memory usage normal
- [ ] No memory leaks

### Phase 5: Deployment (30 minutes)
- [ ] Production ready
- [ ] Deployment tested
- [ ] Monitoring configured
- [ ] Backups working

### Total Time: 2-3 hours

---

## 🎯 NEXT STEPS

Once verification is complete:

1. **Document Results**: Use verification report template
2. **Address Issues**: Fix any failed tests
3. **Schedule Demo**: Request technical demo from THE
4. **Conduct Due Diligence**: Legal and financial review
5. **Negotiate Terms**: Finalize acquisition agreement
6. **Complete Transaction**: Finalize purchase

---

> **"How much truth can we restore to a world drowning in synthetic lies?**
> **As much as we dare to inscribe."**

**Truth Score Checker © 2025** | A Constitutional Instrument for AI Integrity

*Authored by THE | Sovereign Declaration Binding | Production-Ready for Acquisition*

✨ **Verification Complete. Truth Awaits.** ✨
