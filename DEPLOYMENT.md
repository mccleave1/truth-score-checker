# Truth Score Checker - Production Deployment Guide

This guide provides step-by-step instructions for deploying the Truth Score Checker to production environments.

## Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Railway.app Deployment](#railwayapp-deployment)
3. [Heroku Deployment](#heroku-deployment)
4. [AWS EC2 + RDS Deployment](#aws-ec2--rds-deployment)
5. [DigitalOcean Deployment](#digitalocean-deployment)
6. [VPS/Self-Hosted Deployment](#vpsself-hosted-deployment)
7. [Post-Deployment Configuration](#post-deployment-configuration)
8. [Monitoring and Maintenance](#monitoring-and-maintenance)

## Pre-Deployment Checklist

Before deploying to production, ensure the following:

- [ ] All environment variables are configured correctly
- [ ] Database is initialized and accessible
- [ ] OpenAI API key is valid and has sufficient credits
- [ ] SSL/TLS certificate is obtained (for HTTPS)
- [ ] Domain name is registered and DNS is configured
- [ ] Backup strategy is in place
- [ ] Monitoring and logging are configured
- [ ] Security best practices are implemented

## Railway.app Deployment

Railway.app is the easiest way to deploy the Truth Score Checker with automatic PostgreSQL setup.

### Step 1: Create a Railway Account

1. Visit [railway.app](https://railway.app)
2. Sign up with GitHub or email
3. Create a new project

### Step 2: Connect Your Repository

1. Click **"New Project"**
2. Select **"Deploy from GitHub"**
3. Authorize Railway to access your GitHub account
4. Select the `truth_score_checker` repository
5. Click **"Deploy"**

### Step 3: Add PostgreSQL Database

1. In your Railway project, click **"+ Add"**
2. Select **"PostgreSQL"**
3. Railway will automatically create a database and provide connection details

### Step 4: Configure Environment Variables

1. In the Railway dashboard, go to **"Variables"**
2. Add the following environment variables:

```
PORT=5000
NODE_ENV=production
JWT_SECRET=<generate-a-random-secret>
OPENAI_API_KEY=<your-openai-api-key>
VITE_API_URL=https://your-domain.railway.app/api
```

3. Railway automatically provides `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME`

### Step 5: Deploy

1. Push your code to GitHub
2. Railway will automatically build and deploy
3. Your application will be available at `https://your-app-name.railway.app`

### Step 6: Configure Custom Domain (Optional)

1. In Railway, go to **"Settings"**
2. Click **"Custom Domain"**
3. Enter your domain name
4. Update your DNS records as instructed

## Heroku Deployment

### Step 1: Install Heroku CLI

```bash
# macOS
brew tap heroku/brew && brew install heroku

# Windows
# Download from https://devcenter.heroku.com/articles/heroku-cli

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

### Step 2: Login to Heroku

```bash
heroku login
```

### Step 3: Create a Heroku App

```bash
heroku create your-app-name
```

### Step 4: Add PostgreSQL Database

```bash
heroku addons:create heroku-postgresql:standard-0 --app your-app-name
```

### Step 5: Set Environment Variables

```bash
heroku config:set NODE_ENV=production --app your-app-name
heroku config:set JWT_SECRET=<generate-a-random-secret> --app your-app-name
heroku config:set OPENAI_API_KEY=<your-openai-api-key> --app your-app-name
heroku config:set VITE_API_URL=https://your-app-name.herokuapp.com/api --app your-app-name
```

### Step 6: Deploy

```bash
git push heroku main
```

### Step 7: Initialize Database

```bash
heroku run "node scripts/setup-db.mjs" --app your-app-name
```

### Step 8: View Logs

```bash
heroku logs --tail --app your-app-name
```

## AWS EC2 + RDS Deployment

### Step 1: Launch an EC2 Instance

1. Go to [AWS Console](https://console.aws.amazon.com)
2. Navigate to **EC2 Dashboard**
3. Click **"Launch Instances"**
4. Select **Ubuntu 22.04 LTS**
5. Choose instance type: **t3.medium** (recommended for production)
6. Configure security group:
   - Allow SSH (port 22) from your IP
   - Allow HTTP (port 80) from anywhere
   - Allow HTTPS (port 443) from anywhere
7. Launch the instance

### Step 2: Create RDS PostgreSQL Database

1. Go to **RDS Dashboard**
2. Click **"Create Database"**
3. Select **PostgreSQL**
4. Configure:
   - DB instance identifier: `truthscore-db`
   - Master username: `truthscore_user`
   - Master password: `<strong-password>`
   - DB instance class: `db.t3.micro` (free tier eligible)
   - Storage: `20 GB`
5. Create the database

### Step 3: SSH into EC2 Instance

```bash
ssh -i your-key.pem ubuntu@your-ec2-ip
```

### Step 4: Install Dependencies

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install Git
sudo apt install -y git

# Install PM2 (process manager)
sudo npm install -g pm2

# Install Nginx (reverse proxy)
sudo apt install -y nginx

# Install Certbot (SSL certificates)
sudo apt install -y certbot python3-certbot-nginx
```

### Step 5: Clone Repository

```bash
cd /home/ubuntu
git clone <your-repository-url>
cd truth_score_checker
npm install
cd client && npm install && npm run build && cd ..
```

### Step 6: Configure Environment Variables

```bash
cp .env.example .env
nano .env
```

Update with your RDS connection details:

```
DB_HOST=<your-rds-endpoint>
DB_PORT=5432
DB_USER=truthscore_user
DB_PASSWORD=<your-rds-password>
DB_NAME=truthscore_db
JWT_SECRET=<generate-a-random-secret>
OPENAI_API_KEY=<your-openai-api-key>
NODE_ENV=production
```

### Step 7: Initialize Database

```bash
node scripts/setup-db.mjs
```

### Step 8: Start Application with PM2

```bash
pm2 start npm --name "truth-score-checker" -- start
pm2 save
pm2 startup
```

### Step 9: Configure Nginx

```bash
sudo nano /etc/nginx/sites-available/default
```

Replace with:

```nginx
server {
    listen 80 default_server;
    listen [::]:80 default_server;

    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Step 10: Enable SSL with Let's Encrypt

```bash
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

### Step 11: Restart Nginx

```bash
sudo systemctl restart nginx
```

## DigitalOcean Deployment

### Step 1: Create a DigitalOcean Account

1. Visit [digitalocean.com](https://www.digitalocean.com)
2. Sign up and create a new project

### Step 2: Connect GitHub Repository

1. Go to **App Platform**
2. Click **"Create App"**
3. Select **"GitHub"**
4. Authorize DigitalOcean
5. Select your repository

### Step 3: Configure Build Settings

1. Set **Build Command**: `npm install && cd client && npm install && npm run build`
2. Set **Run Command**: `npm start`

### Step 4: Add Database

1. Click **"Add Component"**
2. Select **"PostgreSQL"**
3. Configure database name: `truthscore_db`

### Step 5: Set Environment Variables

1. Go to **"App Settings"**
2. Add environment variables:

```
NODE_ENV=production
JWT_SECRET=<generate-a-random-secret>
OPENAI_API_KEY=<your-openai-api-key>
VITE_API_URL=https://your-app.ondigitalocean.app/api
```

### Step 6: Deploy

1. Click **"Deploy"**
2. DigitalOcean will build and deploy your application
3. Your app will be available at `https://your-app.ondigitalocean.app`

## VPS/Self-Hosted Deployment

For complete control over your infrastructure, deploy to a VPS provider like Linode, Vultr, or DigitalOcean Droplets.

### Step 1: Provision a VPS

1. Choose a VPS provider (Linode, Vultr, etc.)
2. Create a new instance with Ubuntu 22.04 LTS
3. Minimum specs: 2 GB RAM, 2 vCPU, 50 GB storage

### Step 2: Initial Server Setup

```bash
# SSH into your server
ssh root@your-server-ip

# Create a non-root user
adduser truthscore
usermod -aG sudo truthscore
su - truthscore

# Update system
sudo apt update && sudo apt upgrade -y
```

### Step 3: Install Docker (Recommended)

```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Add user to docker group
sudo usermod -aG docker truthscore

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### Step 4: Clone Repository and Deploy with Docker

```bash
cd /home/truthscore
git clone <your-repository-url>
cd truth_score_checker

# Create .env file
cp .env.example .env
nano .env  # Configure your environment variables

# Start with Docker Compose
docker-compose up -d
```

### Step 5: Configure Nginx Reverse Proxy

```bash
sudo apt install -y nginx certbot python3-certbot-nginx

# Create Nginx configuration
sudo nano /etc/nginx/sites-available/truthscore
```

Add:

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/truthscore /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 6: Enable HTTPS

```bash
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

## Post-Deployment Configuration

### 1. Verify Application Health

```bash
# Check if application is running
curl https://your-domain.com/api/health

# Expected response:
# {"status":"ok"}
```

### 2. Test Authentication

```bash
# Register a new user
curl -X POST https://your-domain.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "testpassword123"
  }'
```

### 3. Configure Backups

**For AWS RDS:**
```bash
# Enable automated backups in RDS console
# Set backup retention period to 30 days
```

**For Docker/Self-Hosted:**
```bash
# Create backup script
sudo nano /usr/local/bin/backup-truthscore.sh
```

Add:

```bash
#!/bin/bash
BACKUP_DIR="/backups/truthscore"
mkdir -p $BACKUP_DIR
docker exec truthscore_postgres pg_dump -U truthscore_user truthscore_db > $BACKUP_DIR/backup-$(date +%Y%m%d-%H%M%S).sql
```

Make it executable and schedule with cron:

```bash
sudo chmod +x /usr/local/bin/backup-truthscore.sh
sudo crontab -e

# Add: 0 2 * * * /usr/local/bin/backup-truthscore.sh
```

## Monitoring and Maintenance

### 1. Set Up Logging

**For Heroku:**
```bash
heroku logs --tail
```

**For Railway/DigitalOcean:**
Use the built-in logging dashboard

**For Self-Hosted:**
```bash
# View Docker logs
docker logs -f truthscore_app

# Or use PM2 logs
pm2 logs truth-score-checker
```

### 2. Monitor Application Performance

- Set up uptime monitoring with [UptimeRobot](https://uptimerobot.com)
- Configure error tracking with [Sentry](https://sentry.io)
- Monitor database performance with native tools

### 3. Regular Maintenance

- **Weekly**: Check logs for errors
- **Monthly**: Review database performance
- **Quarterly**: Update dependencies
- **Annually**: Review security settings

### 4. Update the Application

```bash
# Pull latest changes
git pull origin main

# Install dependencies
npm install
cd client && npm install && npm run build && cd ..

# Restart application
pm2 restart truth-score-checker
# or
docker-compose restart
```

## Troubleshooting

### Application Won't Start

```bash
# Check logs
pm2 logs truth-score-checker
# or
docker logs truthscore_app

# Verify environment variables
echo $OPENAI_API_KEY
echo $JWT_SECRET
```

### Database Connection Error

```bash
# Test database connection
psql -h <DB_HOST> -U <DB_USER> -d <DB_NAME>

# Verify connection string in .env
cat .env | grep DB_
```

### High Memory Usage

```bash
# Check memory usage
docker stats
# or
pm2 monit

# Restart application
docker-compose restart
# or
pm2 restart truth-score-checker
```

## Security Best Practices

1. **Use HTTPS**: Always use SSL/TLS certificates
2. **Secure Secrets**: Never commit `.env` files to version control
3. **Database Access**: Restrict database access to application server only
4. **API Keys**: Rotate OpenAI API keys regularly
5. **Backups**: Test backup restoration procedures regularly
6. **Updates**: Keep dependencies and system packages updated
7. **Monitoring**: Set up alerts for errors and performance issues

## Support

For deployment issues, refer to:
- [Railway Documentation](https://docs.railway.app)
- [Heroku Documentation](https://devcenter.heroku.com)
- [AWS Documentation](https://docs.aws.amazon.com)
- [Docker Documentation](https://docs.docker.com)
- [Nginx Documentation](https://nginx.org/en/docs)

---

**Truth Score Checker © 2025** | A Constitutional Instrument for AI Integrity
