# Linchpin Backend - Cloud Deployment Guide

## Quick Deploy to Railway.app (FREE)

Railway.app offers $5 free credit per month - perfect for this API.

### Step-by-Step Deployment:

#### 1. Create Railway Account
1. Go to https://railway.app
2. Click "Login" → Sign up with GitHub
3. Authorize Railway to access your repositories

#### 2. Deploy Backend

**Option A: Deploy from GitHub (Recommended)**
1. Push your backend folder to GitHub:
   ```bash
   cd backend
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/linchpin-backend.git
   git push -u origin main
   ```

2. In Railway dashboard:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your `linchpin-backend` repository
   - Railway will auto-detect Node.js and deploy

**Option B: Deploy with Railway CLI**
1. Install Railway CLI:
   ```bash
   npm install -g @railway/cli
   ```

2. Deploy:
   ```bash
   cd D:\linchpin_new\backend
   railway login
   railway init
   railway up
   ```

#### 3. Get Your API URL

After deployment completes:
1. Go to your Railway project dashboard
2. Click on your service
3. Go to "Settings" tab
4. Click "Generate Domain" under "Domains"
5. Copy the URL (e.g., `https://linchpin-backend-production.up.railway.app`)

#### 4. Update Flutter App

Copy your Railway URL and give it to me. I'll update the Flutter app to use it.

Example:
```
My Railway URL is: https://linchpin-backend-production-abc123.up.railway.app
```

---

## Alternative: Deploy to Render.com (FREE)

Render offers free hosting with some limitations.

### Quick Deploy:

1. Go to https://render.com
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repo (or upload backend folder)
5. Configure:
   - **Name:** linchpin-backend
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Plan:** Free
6. Click "Create Web Service"
7. Wait for deployment (~5 minutes)
8. Copy your URL: `https://linchpin-backend.onrender.com`

---

## Alternative: Deploy to Heroku

1. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli
2. Deploy:
   ```bash
   cd D:\linchpin_new\backend
   heroku login
   heroku create linchpin-backend
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```
3. Get URL: `https://linchpin-backend.herokuapp.com`

---

## After Deployment

Once you have your cloud URL, I will:
1. ✅ Update both Flutter service files to use your cloud URL
2. ✅ Rebuild the APK with cloud storage enabled
3. ✅ Your friends can install and all data syncs to cloud

**Next: Deploy to Railway or Render, then share the URL with me!**
