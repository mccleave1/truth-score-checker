# Truth Score Checker

> **"How much truth can we restore to a world drowning in synthetic lies? As much as we dare to inscribe."**

A constitutional instrument for AI integrity. Detect hallucinations, anchor truth, and restore trust in machine-generated text.

## Overview

Truth Score Checker is a production-ready web application that analyzes text for AI-generated hallucinations, misinformation, and factual inconsistencies. It uses advanced algorithms to evaluate:

- **Factual Specificity**: Does the text provide concrete, verifiable claims?
- **Internal Consistency**: Are there contradictions or logical inconsistencies?
- **Citation Structure**: Are claims supported by evidence or sources?
- **Hallucination Risk**: Does the text show signs of AI-generated fabrications?

## Features

✅ **User Authentication**: Secure login and registration system  
✅ **Text Analysis**: Submit text for comprehensive truth scoring  
✅ **Truth Score**: Get a 0-100 score indicating text reliability  
✅ **Hallucination Detection**: Automatic flagging of potential hallucinations  
✅ **Analysis Dashboard**: View your analysis history and statistics  
✅ **Detailed Reports**: Comprehensive analysis reports with recommendations  
✅ **Responsive Design**: Works on desktop, tablet, and mobile devices  

## Tech Stack

### Frontend
- **React 18**: Modern UI library
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Axios**: HTTP client for API communication

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **PostgreSQL**: Relational database
- **JWT**: Secure authentication
- **OpenAI API**: LLM-based text analysis

### DevOps
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration

## Project Structure

```
truth_score_checker/
├── client/                      # React frontend
│   ├── src/
│   │   ├── pages/              # Page components
│   │   ├── components/         # Reusable components
│   │   ├── App.jsx             # Main app component
│   │   ├── main.jsx            # Entry point
│   │   └── index.css           # Global styles
│   ├── index.html              # HTML template
│   ├── package.json            # Frontend dependencies
│   ├── vite.config.js          # Vite configuration
│   ├── tailwind.config.js      # Tailwind configuration
│   └── postcss.config.js       # PostCSS configuration
│
├── server/                      # Express backend
│   ├── routes/
│   │   ├── auth.js             # Authentication routes
│   │   ├── analysis.js         # Analysis API routes
│   │   └── user.js             # User profile routes
│   ├── index.js                # Server entry point
│   ├── db.js                   # Database configuration
│   └── truthScoreEngine.js     # Truth scoring algorithm
│
├── scripts/
│   └── setup-db.mjs            # Database initialization script
│
├── .env.example                # Environment variables template
├── Dockerfile                  # Docker image configuration
├── docker-compose.yml          # Docker Compose configuration
├── package.json                # Root dependencies
└── README.md                   # This file
```

## Installation

### Prerequisites

- **Node.js 18+**: Download from [nodejs.org](https://nodejs.org)
- **PostgreSQL 14+**: Download from [postgresql.org](https://www.postgresql.org)
- **Docker** (optional): Download from [docker.com](https://www.docker.com)
- **OpenAI API Key**: Get from [platform.openai.com](https://platform.openai.com)

### Local Development Setup

#### 1. Clone the Repository

```bash
git clone <repository-url>
cd truth_score_checker
```

#### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..

# Install backend dependencies
npm install
```

#### 3. Set Up Environment Variables

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your configuration
# Required variables:
# - DB_PASSWORD: PostgreSQL password
# - JWT_SECRET: Random string for JWT signing
# - OPENAI_API_KEY: Your OpenAI API key
```

#### 4. Initialize Database

```bash
# Create database and tables
node scripts/setup-db.mjs
```

#### 5. Start the Application

```bash
# Terminal 1: Start the backend server
npm start

# Terminal 2: Start the frontend development server
cd client
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Docker Deployment

### Using Docker Compose (Recommended for Local Development)

```bash
# Build and start all services
docker-compose up --build

# The application will be available at http://localhost:5000
```

### Using Docker (Production)

```bash
# Build the image
docker build -t truth-score-checker:latest .

# Run the container
docker run -p 5000:5000 \
  -e DB_HOST=your-db-host \
  -e DB_USER=your-db-user \
  -e DB_PASSWORD=your-db-password \
  -e DB_NAME=truthscore_db \
  -e JWT_SECRET=your-jwt-secret \
  -e OPENAI_API_KEY=your-openai-key \
  truth-score-checker:latest
```

## Deployment to Production

### Option 1: Railway.app (Recommended)

Railway provides easy deployment with PostgreSQL support:

1. **Create a Railway account**: https://railway.app
2. **Connect your GitHub repository**
3. **Add PostgreSQL plugin**
4. **Set environment variables** in Railway dashboard
5. **Deploy** (automatic on push to main branch)

### Option 2: Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create a new app
heroku create your-app-name

# Add PostgreSQL addon
heroku addons:create heroku-postgresql:standard-0

# Set environment variables
heroku config:set JWT_SECRET=your-secret
heroku config:set OPENAI_API_KEY=your-key

# Deploy
git push heroku main
```

### Option 3: AWS EC2 + RDS

1. **Launch an EC2 instance** (Ubuntu 22.04)
2. **Create an RDS PostgreSQL database**
3. **SSH into the instance** and clone the repository
4. **Install Node.js and dependencies**
5. **Set environment variables**
6. **Use PM2** to manage the Node.js process
7. **Configure Nginx** as a reverse proxy
8. **Set up SSL** with Let's Encrypt

### Option 4: DigitalOcean App Platform

1. **Connect your GitHub repository**
2. **Create a PostgreSQL database**
3. **Set environment variables**
4. **Deploy** (automatic on push)

## API Documentation

### Authentication Endpoints

#### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure_password"
}

Response:
{
  "token": "jwt_token_here",
  "user": { "id": 1, "email": "john@example.com", "name": "John Doe" }
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "secure_password"
}

Response:
{
  "token": "jwt_token_here",
  "user": { "id": 1, "email": "john@example.com", "name": "John Doe" }
}
```

### Analysis Endpoints

#### Analyze Text
```
POST /api/analysis/analyze
Authorization: Bearer <token>
Content-Type: application/json

{
  "text": "Your text to analyze here..."
}

Response:
{
  "id": 1,
  "truthScore": 75,
  "hallucination_flag": false,
  "report": {
    "summary": "Analysis summary...",
    "red_flags": ["Flag 1", "Flag 2"],
    "recommendations": ["Recommendation 1", "Recommendation 2"]
  }
}
```

#### Get Analysis History
```
GET /api/analysis/history
Authorization: Bearer <token>

Response:
{
  "analyses": [
    {
      "id": 1,
      "input_text": "...",
      "truth_score": 75,
      "hallucination_flag": false,
      "created_at": "2025-01-01T00:00:00Z"
    }
  ]
}
```

#### Delete Analysis
```
DELETE /api/analysis/:id
Authorization: Bearer <token>

Response:
{
  "message": "Analysis deleted successfully"
}
```

### User Endpoints

#### Get Profile
```
GET /api/user/profile
Authorization: Bearer <token>

Response:
{
  "user": {
    "id": 1,
    "email": "john@example.com",
    "name": "John Doe",
    "created_at": "2025-01-01T00:00:00Z"
  },
  "statistics": {
    "total_analyses": 10,
    "average_truth_score": 72
  }
}
```

#### Update Profile
```
PUT /api/user/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Doe"
}

Response:
{
  "message": "Profile updated successfully",
  "user": { "id": 1, "email": "john@example.com", "name": "Jane Doe" }
}
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `production` |
| `DB_HOST` | Database host | `localhost` |
| `DB_PORT` | Database port | `5432` |
| `DB_USER` | Database user | `truthscore_user` |
| `DB_PASSWORD` | Database password | `secure_password` |
| `DB_NAME` | Database name | `truthscore_db` |
| `JWT_SECRET` | JWT signing secret | `random_secret_key` |
| `OPENAI_API_KEY` | OpenAI API key | `sk-...` |
| `VITE_API_URL` | API URL (frontend) | `http://localhost:5000/api` |

## Development

### Running Tests

```bash
# Frontend tests
cd client
npm run test

# Backend tests
npm run test
```

### Building for Production

```bash
# Build frontend
cd client
npm run build

# Build Docker image
docker build -t truth-score-checker:latest .
```

### Code Style

This project uses ESLint for code quality:

```bash
# Check code style
npm run lint

# Fix code style issues
npm run lint:fix
```

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Check `DB_HOST`, `DB_USER`, `DB_PASSWORD` in `.env`
- Verify database exists: `psql -U postgres -l`

### OpenAI API Error
- Verify `OPENAI_API_KEY` is correct
- Check API key has sufficient credits
- Ensure API key has appropriate permissions

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### CORS Error
- Ensure `VITE_API_URL` in frontend matches backend URL
- Check backend CORS configuration in `server/index.js`

## Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/your-feature`
3. **Commit your changes**: `git commit -m 'Add your feature'`
4. **Push to the branch**: `git push origin feature/your-feature`
5. **Open a Pull Request**

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Support

For issues, questions, or suggestions:

- **GitHub Issues**: https://github.com/your-repo/issues
- **Email**: support@truthscorechecker.com
- **Documentation**: https://docs.truthscorechecker.com

## Acknowledgments

Truth Score Checker is built on the foundation of the **AI Integrity and Governance Program (AI-IGP)**, a comprehensive framework for combating unlawful AI use and ensuring the integrity of machine-generated content.

---

**Truth Score Checker © 2025** | A Constitutional Instrument for AI Integrity
