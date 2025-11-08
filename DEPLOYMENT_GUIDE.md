# Deployment Guide - Vercel (Frontend) + Backend

This guide will help you deploy the Volunteer Connect platform to production.

## 📋 Prerequisites

1. GitHub account
2. Vercel account (free tier available)
3. MongoDB Atlas account (free tier available)
4. Render/Railway account (for backend - free tier available)

---

## 🚀 Step 1: Prepare Your Code

### 1.1 Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Volunteer Connect Platform"

# Add your GitHub repository
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🌐 Step 2: Deploy Frontend to Vercel

### Option A: Deploy via Vercel Dashboard

1. **Go to [Vercel](https://vercel.com)**
   - Sign up/Login with GitHub

2. **Import Your Project**
   - Click "Add New Project"
   - Import your GitHub repository
   - Select the repository

3. **Configure Project**
   - **Root Directory:** `client`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

4. **Environment Variables**
   Add these in Vercel dashboard:
   ```
   VITE_API_URL=https://your-backend-url.vercel.app/api
   VITE_GOOGLE_CLIENT_ID=your_google_client_id
   VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
   ```

5. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Your frontend will be live at `https://your-project.vercel.app`

### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Navigate to client directory
cd client

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? volunteer-connect-client
# - Directory? ./
# - Override settings? No

# Add environment variables
vercel env add VITE_API_URL
vercel env add VITE_GOOGLE_CLIENT_ID
vercel env add VITE_GOOGLE_MAPS_API_KEY

# Deploy to production
vercel --prod
```

---

## 🔧 Step 3: Deploy Backend

### Option A: Deploy to Render (Recommended)

1. **Go to [Render](https://render.com)**
   - Sign up/Login with GitHub

2. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository

3. **Configure Service**
   - **Name:** `volunteer-connect-api`
   - **Root Directory:** `server`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free

4. **Environment Variables**
   Add these in Render dashboard:
   ```
   PORT=10000
   NODE_ENV=production
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_super_secret_jwt_key
   JWT_EXPIRE=7d
   FRONTEND_URL=https://your-frontend.vercel.app
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment
   - Your backend will be at `https://volunteer-connect-api.onrender.com`

### Option B: Deploy to Railway

1. **Go to [Railway](https://railway.app)**
   - Sign up/Login with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure Service**
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

4. **Add Environment Variables**
   - Same as Render (see above)

5. **Deploy**
   - Railway auto-deploys on push
   - Get your backend URL from the dashboard

### Option C: Deploy Backend to Vercel (Serverless)

Vercel can host Express apps as serverless functions, but requires some setup:

1. **Create `vercel.json` in root:**
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server/server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "server/server.js"
    }
  ]
}
```

2. **Update `server/server.js` for serverless:**
```javascript
// Export for Vercel serverless
export default app;
```

3. **Deploy to Vercel:**
   - Same process as frontend
   - Root directory: `server`
   - Build command: `npm install`

---

## 🗄️ Step 4: Set Up MongoDB Atlas

1. **Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)**
   - Sign up for free account

2. **Create Cluster**
   - Click "Build a Database"
   - Choose FREE tier (M0)
   - Select cloud provider and region
   - Click "Create"

3. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Username: `volunteerconnect`
   - Password: Generate secure password
   - Database User Privileges: "Read and write to any database"
   - Click "Add User"

4. **Whitelist IP Address**
   - Go to "Network Access"
   - Click "Add IP Address"
   - For development: Click "Allow Access from Anywhere" (0.0.0.0/0)
   - For production: Add specific IPs

5. **Get Connection String**
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your database user password
   - Example: `mongodb+srv://volunteerconnect:password@cluster0.xxxxx.mongodb.net/volunteer-connect?retryWrites=true&w=majority`

---

## ⚙️ Step 5: Update Environment Variables

### Frontend (Vercel)
```
VITE_API_URL=https://your-backend-url.onrender.com/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### Backend (Render/Railway)
```
PORT=10000
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/volunteer-connect
JWT_SECRET=your_very_secure_random_string_here
JWT_EXPIRE=7d
FRONTEND_URL=https://your-frontend.vercel.app
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

---

## 🔄 Step 6: Update CORS Settings

Make sure your backend allows requests from your Vercel frontend:

In `server/server.js`, the CORS is already configured to use `FRONTEND_URL` from environment variables.

---

## 📝 Step 7: Update package.json Scripts

### Backend `server/package.json`
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

### Frontend `client/package.json`
Already configured correctly for Vercel.

---

## 🚀 Step 8: Deploy!

1. **Push latest code to GitHub:**
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

2. **Vercel will auto-deploy frontend** (if connected to GitHub)

3. **Render/Railway will auto-deploy backend** (if connected to GitHub)

4. **Update environment variables** in both platforms

5. **Test your deployment:**
   - Visit your Vercel frontend URL
   - Test registration/login
   - Test event creation
   - Verify API calls work

---

## 🔍 Troubleshooting

### Frontend Issues

**Build Fails:**
- Check build logs in Vercel
- Ensure all dependencies are in `package.json`
- Check for TypeScript/ESLint errors

**API Calls Fail:**
- Verify `VITE_API_URL` is correct
- Check CORS settings in backend
- Verify backend is deployed and running

### Backend Issues

**Server Won't Start:**
- Check environment variables are set
- Verify MongoDB connection string
- Check server logs in Render/Railway

**Database Connection Fails:**
- Verify MongoDB Atlas IP whitelist
- Check connection string format
- Verify database user credentials

**CORS Errors:**
- Update `FRONTEND_URL` in backend env vars
- Restart backend service

---

## 📊 Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] MongoDB Atlas cluster created
- [ ] Database user created
- [ ] IP whitelisted in MongoDB Atlas
- [ ] Frontend deployed to Vercel
- [ ] Backend deployed to Render/Railway
- [ ] Environment variables set in Vercel
- [ ] Environment variables set in Render/Railway
- [ ] CORS configured correctly
- [ ] Test registration/login
- [ ] Test event creation
- [ ] Test event browsing
- [ ] Verify all features work

---

## 🔗 Quick Links

- **Vercel:** https://vercel.com
- **Render:** https://render.com
- **Railway:** https://railway.app
- **MongoDB Atlas:** https://www.mongodb.com/cloud/atlas

---

## 💡 Pro Tips

1. **Use Environment Variables:** Never commit secrets to GitHub
2. **Enable Auto-Deploy:** Connect GitHub for automatic deployments
3. **Monitor Logs:** Check Vercel/Render logs for errors
4. **Test Locally First:** Use production environment variables locally
5. **Database Backups:** MongoDB Atlas free tier includes backups

---

## 🎉 After Deployment

Your app will be live at:
- **Frontend:** `https://your-project.vercel.app`
- **Backend:** `https://your-api.onrender.com` or Railway URL

Share your deployed app and start connecting volunteers with organizations!

