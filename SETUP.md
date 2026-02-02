# 🚀 Complete Setup & Deployment Guide

## Table of Contents
1. [Local Development Setup](#local-development-setup)
2. [Environment Configuration](#environment-configuration)
3. [Running the Application](#running-the-application)
4. [Production Deployment](#production-deployment)
5. [Docker Deployment](#docker-deployment)
6. [Troubleshooting](#troubleshooting)

---

## Local Development Setup

### Prerequisites

Ensure you have the following installed:
- **Node.js** >= 18.0.0 ([Download](https://nodejs.org/))
- **npm** >= 9.0.0 (comes with Node.js)
- **MongoDB** (Optional - app uses in-memory fallback)
- **Git** ([Download](https://git-scm.com/))

### Quick Installation

```bash
# Clone the repository
git clone <your-repository-url>
cd PROJECT....2

# Option 1: Install all dependencies at once
npm run install:all

# Option 2: Install manually
cd server && npm install
cd ../client && npm install
cd ..
```

---

## Environment Configuration

### Backend Configuration

1. Navigate to the server directory:
```bash
cd server
```

2. Copy the example environment file:
```bash
cp .env.example .env
```

3. Edit `.env` with your configuration:
```env
# Server Port
PORT=4000

# Environment
NODE_ENV=development

# Database (Optional - uses in-memory fallback if not set)
MONGO_URI=mongodb://localhost:27017/ai_portfolio

# JWT Secret (REQUIRED - change in production!)
JWT_SECRET=your-super-secret-jwt-key-min-32-chars

# OpenAI API Key (Optional - for AI features)
OPENAI_API_KEY=sk-your-openai-api-key
```

### Frontend Configuration

The frontend uses Vite and automatically proxies `/api` requests to `http://localhost:4000`.

To customize, edit `client/vite.config.js`:
```javascript
export default defineConfig({
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:4000', // Change if needed
        changeOrigin: true,
      }
    }
  }
})
```

---

## Running the Application

### Option 1: Manual (Recommended for Development)

**Terminal 1 - Start Backend:**
```bash
cd server
npm run dev
# Server starts on http://localhost:4000
```

**Terminal 2 - Start Frontend:**
```bash
cd client
npm run dev
# App starts on http://localhost:5173
```

### Option 2: Production Mode

**Backend:**
```bash
cd server
npm start
```

**Frontend (build and serve):**
```bash
cd client
npm run build
npm run preview
```

### Verify Installation

Open your browser and navigate to:
- **Frontend**: http://localhost:5173
- **Backend Health**: http://localhost:4000/api/health

You should see:
- Frontend: Landing page with "AI Portfolio Generator"
- Backend: `{"ok":true,"dbConnected":false}` (or `true` if MongoDB is running)

---

## Production Deployment

### Frontend Deployment (Vercel/Netlify)

#### Vercel Deployment

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Build and deploy:**
```bash
cd client
npm run build
vercel --prod
```

3. **Set environment variables in Vercel dashboard:**
   - `VITE_API_URL` → Your backend URL (e.g., `https://api.yourapp.com`)

#### Netlify Deployment

1. **Build the app:**
```bash
cd client
npm run build
```

2. **Deploy via Netlify CLI or drag & drop `dist/` folder**

3. **Set environment variables:**
   - `VITE_API_URL` → Your backend URL

### Backend Deployment (Heroku/Railway/Render)

#### Heroku Deployment

1. **Install Heroku CLI and login:**
```bash
heroku login
```

2. **Create app and deploy:**
```bash
cd server
heroku create your-app-name
git push heroku main
```

3. **Set environment variables:**
```bash
heroku config:set NODE_ENV=production
heroku config:set MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
heroku config:set JWT_SECRET=your-super-secret-key
heroku config:set OPENAI_API_KEY=sk-your-key
```

#### Railway Deployment

1. **Install Railway CLI:**
```bash
npm install -g @railway/cli
railway login
```

2. **Deploy:**
```bash
cd server
railway init
railway up
```

3. **Set variables in Railway dashboard**

#### Render Deployment

1. Connect your GitHub repository
2. Create a new Web Service
3. Set:
   - **Build Command**: `cd server && npm install`
   - **Start Command**: `cd server && npm start`
4. Add environment variables in Render dashboard

### Database Setup (MongoDB Atlas)

1. **Create account**: https://www.mongodb.com/cloud/atlas
2. **Create cluster** (free tier available)
3. **Get connection string**:
   - Click "Connect" → "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password
4. **Update MONGO_URI** in your deployment platform

Example:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ai_portfolio?retryWrites=true&w=majority
```

---

## Docker Deployment

### Backend Dockerfile

Create `server/Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 4000

CMD ["node", "index.js"]
```

### Frontend Dockerfile

Create `client/Dockerfile`:
```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose

Create `docker-compose.yml` in project root:
```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db
    environment:
      MONGO_INITDB_DATABASE: ai_portfolio

  backend:
    build: ./server
    ports:
      - "4000:4000"
    environment:
      - NODE_ENV=production
      - PORT=4000
      - MONGO_URI=mongodb://mongodb:27017/ai_portfolio
      - JWT_SECRET=${JWT_SECRET}
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    depends_on:
      - mongodb

  frontend:
    build: ./client
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mongo-data:
```

**Run with Docker Compose:**
```bash
docker-compose up -d
```

---

## Troubleshooting

### Common Issues

#### 1. "Cannot connect to backend"
**Symptoms**: Frontend shows errors, network requests fail

**Solutions**:
- Ensure backend is running: `curl http://localhost:4000/api/health`
- Check ports aren't blocked by firewall
- Verify proxy configuration in `client/vite.config.js`
- Check backend logs: `cd server && tail -f server.log`

#### 2. "MongoDB connection failed"
**Symptoms**: Backend logs show "MongoDB connection failed"

**Solutions**:
- **Development**: Ignore - app uses in-memory fallback
- **Production**: Verify `MONGO_URI` is correct
- Test connection: `mongosh "your-connection-string"`
- Check MongoDB Atlas IP whitelist (allow 0.0.0.0/0 for testing)

#### 3. "Port already in use"
**Symptoms**: "EADDRINUSE: address already in use"

**Solutions**:
```bash
# Find and kill process using port 4000
lsof -ti:4000 | xargs kill -9

# Or change port in server/.env
PORT=4001
```

#### 4. "AI features not working"
**Symptoms**: "AI not configured" error

**Solutions**:
- Set `OPENAI_API_KEY` in `server/.env`
- Verify API key is valid: https://platform.openai.com/api-keys
- Check OpenAI account has credits
- AI features are optional - app works without them

#### 5. "Module not found" errors
**Symptoms**: Import errors, missing dependencies

**Solutions**:
```bash
# Reinstall dependencies
cd server && rm -rf node_modules package-lock.json && npm install
cd ../client && rm -rf node_modules package-lock.json && npm install
```

#### 6. Build fails on frontend
**Symptoms**: `npm run build` fails

**Solutions**:
- Clear Vite cache: `rm -rf client/.vite`
- Check Node version: `node --version` (should be >= 18)
- Update dependencies: `npm update`

### Debug Mode

Enable verbose logging:

**Backend:**
```bash
DEBUG=* node server/index.js
```

**Frontend:**
Check browser console (F12) for errors

### Getting Help

If you're still stuck:
1. Check existing GitHub issues
2. Open a new issue with:
   - Error message (full stack trace)
   - Steps to reproduce
   - Environment (OS, Node version, etc.)
3. Include relevant logs from `server/server.log` or browser console

---

## Performance Optimization

### Frontend

1. **Enable compression** in production:
```bash
npm install compression
```

2. **Optimize images**: Use WebP format

3. **Code splitting**: Already enabled via Vite

### Backend

1. **Enable clustering** for multi-core CPUs:
```javascript
// server/index.js
const cluster = require('cluster');
const os = require('os');

if (cluster.isMaster) {
  const cpus = os.cpus().length;
  for (let i = 0; i < cpus; i++) {
    cluster.fork();
  }
} else {
  // Your Express app here
}
```

2. **Add caching** (Redis):
```bash
npm install redis
```

3. **Rate limiting**:
```bash
npm install express-rate-limit
```

---

## Security Checklist

- [ ] Change `JWT_SECRET` to a strong random string (32+ characters)
- [ ] Never commit `.env` files to Git
- [ ] Use HTTPS in production
- [ ] Enable CORS only for trusted origins
- [ ] Validate all user inputs
- [ ] Keep dependencies updated: `npm audit fix`
- [ ] Use helmet.js for Express security headers
- [ ] Enable rate limiting on API endpoints
- [ ] Use strong MongoDB passwords
- [ ] Enable MongoDB authentication in production

---

## Monitoring & Logging

### Recommended Tools

- **Frontend**: Sentry, LogRocket
- **Backend**: PM2, Winston, Logtail
- **Database**: MongoDB Atlas monitoring
- **Uptime**: UptimeRobot, Pingdom

### PM2 Setup (Production)

```bash
npm install -g pm2

# Start backend with PM2
cd server
pm2 start index.js --name portfolio-backend

# Monitor
pm2 monit

# View logs
pm2 logs

# Restart
pm2 restart portfolio-backend
```

---

**Need more help?** Open an issue on GitHub or contact support.
