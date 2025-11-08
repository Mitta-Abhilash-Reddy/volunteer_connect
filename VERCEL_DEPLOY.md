# Quick Vercel Deployment Guide

## 🚀 Deploy Frontend to Vercel (5 Minutes)

### Step 1: Push to GitHub

```bash
# If not already done
git init
git add .
git commit -m "Ready for deployment"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 2: Deploy to Vercel

**Option A: Via Vercel Website (Easiest)**

1. Go to https://vercel.com
2. Sign up/Login with GitHub
3. Click **"Add New Project"**
4. Import your GitHub repository
5. **Configure:**
   - **Framework Preset:** Vite
   - **Root Directory:** `client` ⚠️ **IMPORTANT**
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
6. Click **"Deploy"**

**Option B: Via Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Navigate to client folder
cd client

# Deploy
vercel

# Follow prompts, then:
vercel --prod
```

### Step 3: Add Environment Variables

In Vercel Dashboard → Your Project → Settings → Environment Variables:

```
VITE_API_URL=https://your-backend-url.onrender.com/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

**Important:** After adding env vars, redeploy:
- Go to Deployments tab
- Click "..." on latest deployment
- Click "Redeploy"

---

## 🔧 Deploy Backend (Render - Recommended)

### Step 1: Go to Render

1. Visit https://render.com
2. Sign up/Login with GitHub

### Step 2: Create Web Service

1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repository
3. **Configure:**
   - **Name:** `volunteer-connect-api`
   - **Root Directory:** `server` ⚠️ **IMPORTANT**
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free

### Step 3: Add Environment Variables

In Render Dashboard → Your Service → Environment:

```
PORT=10000
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/volunteer-connect
JWT_SECRET=your_very_secure_random_string
JWT_EXPIRE=7d
FRONTEND_URL=https://your-project.vercel.app
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### Step 4: Deploy

Click **"Create Web Service"** and wait for deployment.

**Your backend URL will be:** `https://volunteer-connect-api.onrender.com`

---

## 🗄️ Set Up MongoDB Atlas (Free)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a **FREE** cluster (M0)
4. Create database user (username + password)
5. Whitelist IP: Click "Allow Access from Anywhere" (0.0.0.0/0)
6. Get connection string:
   - Click "Connect" → "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your password
   - Example: `mongodb+srv://user:password@cluster0.xxxxx.mongodb.net/volunteer-connect?retryWrites=true&w=majority`

---

## ✅ Final Steps

1. **Update Frontend Environment Variable:**
   - In Vercel, update `VITE_API_URL` to your Render backend URL
   - Redeploy frontend

2. **Update Backend Environment Variable:**
   - In Render, update `FRONTEND_URL` to your Vercel frontend URL
   - Restart service

3. **Test:**
   - Visit your Vercel URL
   - Try registering a user
   - Create an event
   - Verify everything works

---

## 📝 Important Notes

### For Vercel Frontend:
- ✅ Root Directory must be: `client`
- ✅ Build Command: `npm run build`
- ✅ Output Directory: `dist`
- ✅ Framework: Vite

### For Render Backend:
- ✅ Root Directory must be: `server`
- ✅ Start Command: `npm start`
- ✅ Environment: Node

### Environment Variables:
- ⚠️ Never commit `.env` files to GitHub
- ⚠️ Add all env vars in Vercel/Render dashboards
- ⚠️ Redeploy after adding env vars

---

## 🔗 Your URLs

After deployment:
- **Frontend:** `https://your-project.vercel.app`
- **Backend:** `https://volunteer-connect-api.onrender.com`

---

## 🐛 Common Issues

**Frontend Build Fails:**
- Check Root Directory is `client`
- Verify all dependencies in `package.json`
- Check build logs in Vercel

**Backend Won't Start:**
- Check Root Directory is `server`
- Verify all env vars are set
- Check MongoDB connection string format

**CORS Errors:**
- Update `FRONTEND_URL` in backend env vars
- Restart backend service

**Database Connection Fails:**
- Verify MongoDB Atlas IP whitelist
- Check connection string has correct password
- Verify database user has read/write permissions

---

## 🎉 You're Done!

Your app should now be live! Share your Vercel URL with others.

