# Quick Deploy Steps - GitHub to Vercel

Since your code is already on GitHub, follow these steps:

## 🚀 Step 1: Deploy Frontend to Vercel

### Via Vercel Website (Recommended)

1. **Go to Vercel**
   - Visit: https://vercel.com
   - Click "Sign Up" or "Log In"
   - Choose "Continue with GitHub"

2. **Import Your Project**
   - Click "Add New..." → "Project"
   - Find your GitHub repository in the list
   - Click "Import" next to your repository

3. **Configure Project Settings**
   - **Framework Preset:** Vite (auto-detected)
   - **Root Directory:** Click "Edit" and set to `client` ⚠️ **IMPORTANT**
   - **Build Command:** `npm run build` (auto-filled)
   - **Output Directory:** `dist` (auto-filled)
   - **Install Command:** `npm install` (auto-filled)

4. **Add Environment Variables**
   - Click "Environment Variables"
   - Add these variables:
     ```
     VITE_API_URL=https://your-backend-url.onrender.com/api
     ```
   - (You'll update this after deploying backend)

5. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes for deployment
   - Your frontend will be live! 🎉

---

## 🔧 Step 2: Deploy Backend to Render

1. **Go to Render**
   - Visit: https://render.com
   - Click "Get Started for Free"
   - Sign up with GitHub

2. **Create Web Service**
   - Click "New +" → "Web Service"
   - Click "Connect account" if needed
   - Find your GitHub repository
   - Click "Connect"

3. **Configure Service**
   - **Name:** `volunteer-connect-api` (or any name)
   - **Region:** Choose closest to you
   - **Branch:** `main` (or your main branch)
   - **Root Directory:** `server` ⚠️ **IMPORTANT**
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free

4. **Add Environment Variables**
   - Scroll down to "Environment Variables"
   - Click "Add Environment Variable"
   - Add these one by one:
     ```
     PORT=10000
     NODE_ENV=production
     MONGODB_URI=your_mongodb_atlas_connection_string
     JWT_SECRET=your_very_secure_random_string_here
     JWT_EXPIRE=7d
     FRONTEND_URL=https://your-project.vercel.app
     GOOGLE_CLIENT_ID=your_google_client_id
     GOOGLE_CLIENT_SECRET=your_google_client_secret
     ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait 5-10 minutes for first deployment
   - Your backend will be live! 🎉

---

## 🗄️ Step 3: Set Up MongoDB Atlas (If Not Done)

1. **Go to MongoDB Atlas**
   - Visit: https://www.mongodb.com/cloud/atlas
   - Sign up for free account

2. **Create Free Cluster**
   - Click "Build a Database"
   - Choose "FREE" (M0) tier
   - Select cloud provider and region
   - Click "Create"

3. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Authentication Method: Password
   - Username: `volunteerconnect`
   - Password: Click "Autogenerate Secure Password" (save it!)
   - Database User Privileges: "Read and write to any database"
   - Click "Add User"

4. **Whitelist IP Address**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

5. **Get Connection String**
   - Go to "Database" → Click "Connect"
   - Choose "Connect your application"
   - Driver: Node.js, Version: Latest
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Example: `mongodb+srv://volunteerconnect:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/volunteer-connect?retryWrites=true&w=majority`

---

## 🔄 Step 4: Update Environment Variables

### Update Backend (Render)
1. Go to Render dashboard
2. Click your service
3. Go to "Environment" tab
4. Update `MONGODB_URI` with your Atlas connection string
5. Update `FRONTEND_URL` with your Vercel frontend URL
6. Service will auto-restart

### Update Frontend (Vercel)
1. Go to Vercel dashboard
2. Click your project
3. Go to "Settings" → "Environment Variables"
4. Update `VITE_API_URL` with your Render backend URL
   - Example: `https://volunteer-connect-api.onrender.com/api`
5. Go to "Deployments" tab
6. Click "..." on latest deployment
7. Click "Redeploy"

---

## ✅ Step 5: Test Your Deployment

1. Visit your Vercel frontend URL
2. Test registration
3. Test login
4. Test event creation
5. Verify everything works!

---

## 📝 Quick Checklist

- [ ] Frontend deployed to Vercel
- [ ] Backend deployed to Render
- [ ] MongoDB Atlas cluster created
- [ ] Database user created
- [ ] IP whitelisted in MongoDB
- [ ] Environment variables set in Vercel
- [ ] Environment variables set in Render
- [ ] `VITE_API_URL` points to Render backend
- [ ] `FRONTEND_URL` points to Vercel frontend
- [ ] `MONGODB_URI` has correct connection string
- [ ] Tested registration/login
- [ ] Tested event creation

---

## 🎯 Your URLs

After deployment:
- **Frontend:** `https://your-project-name.vercel.app`
- **Backend:** `https://volunteer-connect-api.onrender.com` (or your custom name)

---

## 💡 Pro Tips

1. **Free Tier Limits:**
   - Render: Services sleep after 15 min inactivity (wakes on request)
   - Vercel: Unlimited deployments
   - MongoDB Atlas: 512MB storage free

2. **Custom Domain:**
   - Vercel: Add custom domain in project settings
   - Render: Upgrade to paid plan for custom domain

3. **Monitoring:**
   - Check Vercel/Render logs for errors
   - Monitor MongoDB Atlas for connection issues

---

## 🆘 Need Help?

If deployment fails:
1. Check build logs in Vercel/Render
2. Verify environment variables are set
3. Check MongoDB connection string format
4. Verify root directories are correct (`client` and `server`)

