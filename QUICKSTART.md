# Truth Score Checker - Quick Start Guide

Get up and running with the Truth Score Checker in 5 minutes.

## Prerequisites

- Node.js 18+ ([Download](https://nodejs.org))
- PostgreSQL 14+ ([Download](https://www.postgresql.org))
- OpenAI API Key ([Get one](https://platform.openai.com/api-keys))

## Option 1: Docker (Recommended - Easiest)

### 1. Install Docker

- **macOS**: [Docker Desktop](https://www.docker.com/products/docker-desktop)
- **Windows**: [Docker Desktop](https://www.docker.com/products/docker-desktop)
- **Linux**: `curl -fsSL https://get.docker.com -o get-docker.sh && sudo sh get-docker.sh`

### 2. Clone the Repository

```bash
git clone <your-repository-url>
cd truth_score_checker
```

### 3. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:

```
OPENAI_API_KEY=sk-your-key-here
```

### 4. Start the Application

```bash
docker-compose up --build
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Option 2: Local Development (Manual Setup)

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd truth_score_checker
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 3. Set Up PostgreSQL

```bash
# macOS (using Homebrew)
brew install postgresql
brew services start postgresql

# Linux (Ubuntu/Debian)
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql

# Windows
# Download and install from https://www.postgresql.org/download/windows/
```

Create a database user:

```bash
psql -U postgres
CREATE USER truthscore_user WITH PASSWORD 'your_password';
CREATE DATABASE truthscore_db OWNER truthscore_user;
\q
```

### 4. Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:

```
DB_HOST=localhost
DB_PORT=5432
DB_USER=truthscore_user
DB_PASSWORD=your_password
DB_NAME=truthscore_db
JWT_SECRET=your-random-secret-key
OPENAI_API_KEY=sk-your-key-here
```

### 5. Initialize Database

```bash
node scripts/setup-db.mjs
```

### 6. Start the Application

**Terminal 1 - Backend:**

```bash
npm start
```

**Terminal 2 - Frontend:**

```bash
cd client
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## First Steps

### 1. Create an Account

1. Go to http://localhost:3000
2. Click **"Register"**
3. Enter your name, email, and password
4. Click **"Create Account"**

### 2. Analyze Your First Text

1. Click **"Analyzer"** in the navigation
2. Paste some text you want to analyze
3. Click **"Analyze Text"**
4. View your Truth Score and detailed report

### 3. View Your Dashboard

1. Click **"Dashboard"** to see your analysis history
2. View statistics about your analyses
3. Delete analyses you no longer need

### 4. Update Your Profile

1. Click **"Profile"** to view your account information
2. Update your name if desired
3. View your analysis statistics

## Common Commands

### Development

```bash
# Start backend server
npm start

# Start frontend development server
cd client && npm run dev

# Run with Docker Compose
docker-compose up

# View Docker logs
docker logs truthscore_app
```

### Database

```bash
# Initialize database
node scripts/setup-db.mjs

# Connect to PostgreSQL
psql -U truthscore_user -d truthscore_db

# Backup database
pg_dump -U truthscore_user truthscore_db > backup.sql

# Restore database
psql -U truthscore_user truthscore_db < backup.sql
```

### Building

```bash
# Build frontend
cd client && npm run build

# Build Docker image
docker build -t truth-score-checker:latest .
```

## Troubleshooting

### "Cannot connect to database"

1. Ensure PostgreSQL is running
2. Check database credentials in `.env`
3. Verify database exists: `psql -U postgres -l`

### "OpenAI API Error"

1. Verify your API key is correct in `.env`
2. Check your OpenAI account has sufficient credits
3. Ensure the API key has appropriate permissions

### "Port 5000 already in use"

```bash
# Find the process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### "Port 3000 already in use"

```bash
# Find the process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

## Next Steps

1. **Explore the Code**: Check out the project structure in `README.md`
2. **Deploy to Production**: Follow the deployment guide in `DEPLOYMENT.md`
3. **Customize**: Modify the UI, add features, or integrate with other services
4. **Contribute**: Submit issues and pull requests on GitHub

## Getting Help

- **Documentation**: See `README.md` for comprehensive documentation
- **Deployment Guide**: See `DEPLOYMENT.md` for production deployment
- **API Documentation**: See `README.md` for API endpoints
- **Issues**: Report bugs on GitHub

## Key Features

✅ **User Authentication**: Secure login and registration  
✅ **Text Analysis**: Comprehensive truth scoring  
✅ **Hallucination Detection**: Automatic AI hallucination flagging  
✅ **Analysis History**: View all your past analyses  
✅ **Responsive Design**: Works on all devices  
✅ **Production Ready**: Docker, environment configuration, and deployment guides included  

---

**Truth Score Checker © 2025** | A Constitutional Instrument for AI Integrity

Happy analyzing! 🎉
