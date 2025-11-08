# Environment Variables Setup Guide

## 📝 Server `.env` File (`server/.env`)

Create a file named `.env` in the `server/` folder with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Database
MONGODB_URI=mongodb://localhost:27017/volunteer-connect
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/volunteer-connect?retryWrites=true&w=majority

# JWT Authentication
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Google OAuth (Optional - for Google login)
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

### 🔑 Required Variables (Minimum to run):

1. **PORT** - Server port (default: 5000)
2. **MONGODB_URI** - MongoDB connection string
3. **JWT_SECRET** - Secret key for JWT tokens (use a strong random string)
4. **FRONTEND_URL** - Your frontend URL for CORS

### 📌 Optional Variables:

- **NODE_ENV** - Set to `production` when deploying
- **GOOGLE_CLIENT_ID** & **GOOGLE_CLIENT_SECRET** - Only needed if using Google OAuth

---

## 📝 Client `.env` File (`client/.env`)

Create a file named `.env` in the `client/` folder with the following variables:

```env
# Backend API URL
VITE_API_URL=http://localhost:5000/api

# Google OAuth (Optional - for Google login button)
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here

# Google Maps API (Optional - for map features)
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

### 🔑 Required Variables (Minimum to run):

1. **VITE_API_URL** - Backend API URL (default: http://localhost:5000/api)

### 📌 Optional Variables:

- **VITE_GOOGLE_CLIENT_ID** - Only needed if using Google OAuth login
- **VITE_GOOGLE_MAPS_API_KEY** - Only needed for map integration features

---

## 🚀 Quick Setup

### Step 1: Create Server `.env`
```bash
cd server
touch .env
# Then copy the content above
```

### Step 2: Create Client `.env`
```bash
cd client
touch .env
# Then copy the content above
```

### Step 3: Generate JWT Secret
You can generate a secure JWT secret using:
```bash
# On Linux/Mac:
openssl rand -base64 32

# Or use an online generator, or just use a long random string
```

---

## 📋 Example `.env` Files

### Minimal Server `.env` (to get started):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/volunteer-connect
JWT_SECRET=my_super_secret_key_12345_change_this
FRONTEND_URL=http://localhost:5173
```

### Minimal Client `.env` (to get started):
```env
VITE_API_URL=http://localhost:5000/api
```

---

## ⚠️ Important Notes

1. **Never commit `.env` files** - They're already in `.gitignore`
2. **JWT_SECRET** - Use a strong, random string in production
3. **MONGODB_URI** - 
   - Local: `mongodb://localhost:27017/volunteer-connect`
   - Atlas: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`
4. **VITE_ prefix** - All client env variables must start with `VITE_` to be accessible in React
5. **Restart servers** - After changing `.env` files, restart both servers

---

## 🔧 For Production

When deploying, update these values:

**Server:**
- `NODE_ENV=production`
- `MONGODB_URI` - Your production MongoDB connection
- `JWT_SECRET` - Strong production secret
- `FRONTEND_URL` - Your deployed frontend URL (e.g., `https://your-app.vercel.app`)

**Client:**
- `VITE_API_URL` - Your deployed backend URL (e.g., `https://your-api.render.com/api`)

