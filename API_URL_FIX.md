# API URL 404 Error Fix

## 🔴 Problem
```
POST https://volunteer-connect-px86.onrender.com/auth/register 404 (Not Found)
```

The URL is missing `/api` prefix!

## ✅ Solution

### Option 1: Update Vercel Environment Variable (Recommended)

1. **Go to Vercel Dashboard**
   - Visit https://vercel.com/dashboard
   - Click on your project

2. **Go to Settings → Environment Variables**
   - Click "Settings" tab
   - Click "Environment Variables" in sidebar

3. **Update VITE_API_URL**
   - Find `VITE_API_URL`
   - Current (wrong): `https://volunteer-connect-px86.onrender.com`
   - Update to: `https://volunteer-connect-px86.onrender.com/api` ⚠️ **Add /api**
   - Or: `https://volunteer-connect-px86.onrender.com/api/` (with trailing slash)

4. **Redeploy**
   - Go to "Deployments" tab
   - Click "..." on latest deployment
   - Click "Redeploy"

### Option 2: Code Auto-Fix (Already Applied)

I've updated the code to automatically add `/api` if it's missing. But you still need to:

1. **Push updated code to GitHub:**
```bash
git add .
git commit -m "Fix API URL to auto-add /api prefix"
git push origin main
```

2. **Vercel will auto-deploy** the fix

---

## 📝 Correct Environment Variables

### Vercel (Frontend)
```
VITE_API_URL=https://volunteer-connect-px86.onrender.com/api
```

**OR** (code will auto-add /api):
```
VITE_API_URL=https://volunteer-connect-px86.onrender.com
```

### Render (Backend)
```
FRONTEND_URL=https://volunteer-connect-4l5wfmebm-abhilash-reddys-projects-9e12b159.vercel.app
```

---

## ✅ Quick Fix Steps

1. **Update Vercel Environment Variable:**
   - `VITE_API_URL` = `https://volunteer-connect-px86.onrender.com/api`

2. **Redeploy Frontend:**
   - Vercel → Deployments → Redeploy

3. **Test:**
   - Try registration/login
   - Check browser console for errors
   - Verify API calls work

---

## 🔍 Verify Your URLs

**Backend URL (Render):**
- Should be: `https://volunteer-connect-px86.onrender.com`
- API endpoint: `https://volunteer-connect-px86.onrender.com/api`

**Frontend URL (Vercel):**
- Should be: `https://volunteer-connect-4l5wfmebm-abhilash-reddys-projects-9e12b159.vercel.app`

**VITE_API_URL in Vercel:**
- Should be: `https://volunteer-connect-px86.onrender.com/api`

---

## 🧪 Test After Fix

1. Open browser console (F12)
2. Try to register
3. Check Network tab
4. Verify request goes to: `https://volunteer-connect-px86.onrender.com/api/auth/register`
5. Should get 200 or 400 (not 404)

---

## 🆘 Still Getting 404?

1. **Check Render Backend:**
   - Go to Render dashboard
   - Check if service is running
   - Check logs for errors

2. **Verify Backend Routes:**
   - Test: `https://volunteer-connect-px86.onrender.com/api/health`
   - Should return: `{ status: 'OK', message: 'Server is running' }`

3. **Check Environment Variable:**
   - Make sure `VITE_API_URL` includes `/api`
   - No trailing slash issues

