# Volunteer Connect - Setup Guide

## Quick Start

### 1. Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### 2. Environment Variables

**Backend (`server/.env`):**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/volunteer-connect
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
FRONTEND_URL=http://localhost:5173
```

**Frontend (`client/.env`):**
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### 3. Start MongoDB

Make sure MongoDB is running locally, or use MongoDB Atlas connection string.

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### 5. Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## Creating Your First Admin User

To create an admin user, you can either:

1. **Use MongoDB directly:**
   - Connect to your MongoDB database
   - Insert a user document with `role: 'admin'`

2. **Modify the registration temporarily:**
   - Register normally, then update the user in MongoDB to have `role: 'admin'`

## Google OAuth Setup (Optional)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs
6. Copy Client ID and Secret to `.env` files

## Features Checklist

✅ JWT Authentication
✅ Role-based Access Control (Volunteer, Organization, Admin)
✅ Event CRUD Operations
✅ Event Registration System
✅ Search and Filter Events
✅ Volunteer Dashboard
✅ Organization Dashboard
✅ Admin Panel
✅ Real-time Messaging (Socket.io)
✅ Profile Management

## Next Steps

- [ ] Set up Google OAuth
- [ ] Configure email notifications
- [ ] Set up file upload (Cloudinary/AWS S3)
- [ ] Deploy to production

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check MONGODB_URI in `.env`
- Verify network connectivity

**CORS Errors:**
- Check FRONTEND_URL in server `.env`
- Ensure frontend URL matches exactly

**Authentication Issues:**
- Verify JWT_SECRET is set
- Check token expiration settings
- Clear localStorage and try again

