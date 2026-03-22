# Deployment Guide

## Quick Deployment Options

### 1. Railway (Recommended for beginners)
1. Connect your GitHub repository to Railway
2. Set environment variables in Railway dashboard:
   - `DATABASE_URL`: PostgreSQL connection string
   - `SESSION_SECRET`: Generate a random string
   - `ADMIN_USER`: Your admin username
   - `ADMIN_PASS`: Strong admin password
   - `NODE_ENV`: production
3. Railway will automatically detect and deploy your Node.js app

### 2. Render
1. Push your code to GitHub
2. Connect repository to Render
3. Create a "Web Service" with:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add environment variables

### 3. Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up -d

# Or build and run manually
docker build -t nthabeleng-tutor .
docker run -p 3000:3000 --env-file .env nthabeleng-tutor
```

### 4. Traditional VPS (DigitalOcean, AWS EC2)
```bash
# Clone repository
git clone <your-repo-url>
cd files

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your values

# Setup database (PostgreSQL)
sudo -u postgres createdb nthabeleng
psql -d nthabeleng -f db/schema.sql

# Start application
npm start
```

## Required Environment Variables

- `DATABASE_URL`: PostgreSQL connection string
- `SESSION_SECRET`: Random string for sessions
- `ADMIN_USER`: Admin username
- `ADMIN_PASS`: Strong admin password
- `NODE_ENV`: Set to `production`

## Optional Environment Variables

- `PORT`: Server port (default: 3000)
- `AWS_ACCESS_KEY_ID`: For S3 file storage
- `AWS_SECRET_ACCESS_KEY`: For S3 file storage
- `AWS_REGION`: AWS region
- `S3_BUCKET`: S3 bucket name

## Database Setup

### PostgreSQL Database Creation
```sql
-- Create database
CREATE DATABASE nthabeleng;

-- Create user (optional)
CREATE USER nthabeleng_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE nthabeleng TO nthabeleng_user;

-- Import schema
\c nthabeleng
\i db/schema.sql
```

## Security Notes

1. **Always use HTTPS in production**
2. **Generate a strong SESSION_SECRET**:
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```
3. **Use a production database** - don't use the local connection string
4. **Keep your .env file private** and never commit it
5. **Use strong admin credentials**

## Troubleshooting

### Database Connection Issues
- Verify DATABASE_URL format
- Check if database is running
- Ensure database user has correct permissions

### File Upload Issues
- Ensure submissions/ directory exists and is writable
- Check file permissions
- Consider using S3 for production file storage

### Session Issues
- Verify SESSION_SECRET is set
- Check if cookies are being set correctly
- Ensure your domain allows cookies

## Health Checks

Your app should respond to:
- `GET /` - Homepage
- `GET /health` - If you add a health check endpoint

## Monitoring

Consider setting up:
- Error tracking (Sentry)
- Uptime monitoring (UptimeRobot)
- Log aggregation
