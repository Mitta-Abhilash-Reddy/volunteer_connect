# CORS Error Fix Guide

## 🔴 Problem
```
Access to XMLHttpRequest blocked by CORS policy
No 'Access-Control-Allow-Origin' header is present
```

## ✅ Solution

### Step 1: Update Backend Environment Variable in Render

1. **Go to Render Dashboard**
   - Visit https://dashboard.render.com
   - Click on your backend service

2. **Go to Environment Tab**
   - Click "Environment" in the left sidebar

3. **Update FRONTEND_URL**
   - Find `FRONTEND_URL` variable
   - Update it to your **actual Vercel frontend URL**:
     ```
     FRONTEND_URL=https://volunteer-connect-4l5wfmebm-abhilash-reddys-projects-9e12b159.vercel.app
     ```
   - Or if you have a custom domain:
     ```
     FRONTEND_URL=https://your-custom-domain.vercel.app
     ```

4. **Save Changes**
   - Render will automatically restart the service
   - Wait 2-3 minutes for restart

### Step 2: Verify Environment Variable

Make sure `FRONTEND_URL` in Render matches **exactly** your Vercel frontend URL:
- ✅ Correct: `https://volunteer-connect-4l5wfmebm-abhilash-reddys-projects-9e12b159.vercel.app`
- ❌ Wrong: `https://your-backend-url.onrender.com`
- ❌ Wrong: `http://localhost:5173`

### Step 3: Check Your Vercel URL

1. Go to Vercel Dashboard
2. Click on your project
3. Check the deployment URL
4. Copy the **exact URL** (including https://)
5. Use this in Render's `FRONTEND_URL`

---

## 🔧 Code Fix Applied

I've updated the CORS configuration to:
- ✅ Allow all Vercel domains (any `*.vercel.app`)
- ✅ Allow your specific Vercel URL
- ✅ Support preflight OPTIONS requests
- ✅ Allow all necessary HTTP methods (GET, POST, PUT, DELETE)

**After updating the code, you need to:**
1. Push the updated code to GitHub
2. Render will auto-deploy the changes
3. Update `FRONTEND_URL` in Render environment variables

---

## 📝 Quick Checklist

- [ ] Updated `FRONTEND_URL` in Render to your Vercel URL
- [ ] Pushed updated `server.js` to GitHub
- [ ] Render service restarted
- [ ] Tested API call from frontend
- [ ] CORS error resolved

---

## 🧪 Test After Fix

1. Go to your Vercel frontend URL
2. Open browser console (F12)
3. Try to register/login
4. Check if CORS error is gone
5. Verify API calls work

---

## 🆘 Still Not Working?

1. **Check Render Logs:**
   - Go to Render dashboard
   - Click "Logs" tab
   - Look for CORS or connection errors

2. **Verify Environment Variable:**
   - Make sure `FRONTEND_URL` has no trailing slash
   - Make sure it starts with `https://`
   - Make sure it matches your Vercel URL exactly

3. **Clear Browser Cache:**
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

4. **Check Network Tab:**
   - Open browser DevTools → Network tab
   - Try API call
   - Check if OPTIONS request succeeds
   - Check response headers for CORS headers

---

## 💡 Pro Tip

For production, you can also allow multiple origins:
```
FRONTEND_URL=https://your-app.vercel.app,https://your-custom-domain.com
```

But the code I updated will automatically allow all `*.vercel.app` domains, so you just need to set one.

