# Required Environment Variables

## 🔴 CRITICAL - Must Have (App Won't Work Without These)

### Backend (`server/.env`)

```env
# ⚠️ REQUIRED - Server Configuration
PORT=5000

# ⚠️ REQUIRED - MongoDB Database Connection
MONGODB_URI=mongodb://localhost:27017/volunteer-connect
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/volunteer-connect?retryWrites=true&w=majority

# ⚠️ REQUIRED - JWT Authentication Secret
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# ⚠️ REQUIRED - Frontend URL for CORS
FRONTEND_URL=http://localhost:5173
# For production: https://your-project.vercel.app
```

### Frontend (`client/.env`)

```env
# ⚠️ REQUIRED - Backend API URL
VITE_API_URL=http://localhost:5000/api
# For production: https://your-backend.onrender.com/api
```

---

## 🟡 IMPORTANT - Should Have (Features Won't Work Without These)

### Backend (`server/.env`)

```env
# Google OAuth Login (Optional but recommended)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Environment
NODE_ENV=development
# For production: NODE_ENV=production
```

### Frontend (`client/.env`)

```env
# Google OAuth (if using Google login button)
VITE_GOOGLE_CLIENT_ID=your_google_client_id

# Google Maps (if using map features)
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

---

## 🟢 OPTIONAL - Nice to Have (Advanced Features)

### Backend (`server/.env`)

```env
# Email Notifications (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Cloudinary for File Uploads (Optional)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

---

## 📋 Complete .env Files

### Backend `server/.env` (Minimum Required)

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/volunteer-connect

# Authentication
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d

# CORS
FRONTEND_URL=http://localhost:5173
```

### Frontend `client/.env` (Minimum Required)

```env
# API
VITE_API_URL=http://localhost:5000/api
```

---

## 🎯 Priority Levels

### 🔴 MUST HAVE (App breaks without these):
1. **Backend:**
   - `PORT` - Server port
   - `MONGODB_URI` - Database connection
   - `JWT_SECRET` - Token signing
   - `FRONTEND_URL` - CORS configuration

2. **Frontend:**
   - `VITE_API_URL` - Backend API endpoint

### 🟡 SHOULD HAVE (Features won't work):
1. **Backend:**
   - `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET` - For Google OAuth
   - `NODE_ENV` - Environment setting

2. **Frontend:**
   - `VITE_GOOGLE_CLIENT_ID` - For Google login button
   - `VITE_GOOGLE_MAPS_API_KEY` - For map features

### 🟢 OPTIONAL (Nice features):
- Email configuration
- Cloudinary for file uploads
- Other third-party services

---

## 🚀 Quick Setup

### For Local Development:

**Backend (`server/.env`):**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/volunteer-connect
JWT_SECRET=my_secret_key_12345
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

**Frontend (`client/.env`):**
```env
VITE_API_URL=http://localhost:5000/api
```

### For Production:

**Backend (`server/.env` on Render):**
```env
PORT=10000
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/volunteer-connect
JWT_SECRET=very_secure_random_string_here
JWT_EXPIRE=7d
FRONTEND_URL=https://your-project.vercel.app
```

**Frontend (`client/.env` on Vercel):**
```env
VITE_API_URL=https://your-backend.onrender.com/api
```

---

## ⚠️ Important Notes

1. **JWT_SECRET:**
   - Use a strong, random string
   - Never commit to GitHub
   - Different for production vs development

2. **MONGODB_URI:**
   - Local: `mongodb://localhost:27017/volunteer-connect`
   - Atlas: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`

3. **VITE_ Prefix:**
   - All frontend env vars MUST start with `VITE_`
   - Otherwise they won't be accessible in React

4. **Never Commit .env:**
   - Already in `.gitignore`
   - Use `.env.example` as template

---

## 🔐 Generate Secure JWT Secret

**On Windows (PowerShell):**
```powershell
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})
```

**On Linux/Mac:**
```bash
openssl rand -base64 32
```

**Or use online generator:**
- https://randomkeygen.com/

---

## ✅ Checklist

**Backend .env:**
- [ ] PORT set
- [ ] MONGODB_URI set (local or Atlas)
- [ ] JWT_SECRET set (strong random string)
- [ ] JWT_EXPIRE set
- [ ] FRONTEND_URL set

**Frontend .env:**
- [ ] VITE_API_URL set (points to backend)

**Optional:**
- [ ] Google OAuth credentials (if using)
- [ ] Google Maps API key (if using maps)
- [ ] Email config (if using notifications)

