# Troubleshooting Guide - Organization Dashboard

## Common Issues and Solutions

### 1. Dashboard Not Loading / Blank Screen

**Possible Causes:**
- User not authenticated
- User doesn't have organization role
- Backend server not running
- CORS issues
- API endpoint not accessible

**Solutions:**

1. **Check Browser Console:**
   - Open Developer Tools (F12)
   - Check Console tab for errors
   - Check Network tab for failed API calls

2. **Verify Authentication:**
   - Make sure you're logged in
   - Check localStorage for 'token'
   - Verify user role is 'organization' or 'admin'

3. **Check Backend:**
   - Ensure server is running on port 5000
   - Check server console for errors
   - Verify MongoDB connection

4. **Check API Endpoint:**
   - Open Network tab in browser
   - Look for `/api/org/dashboard` request
   - Check response status and error message

### 2. "Failed to load dashboard" Error

**Check:**
- User role in database (should be 'organization')
- Organization approval status (if required)
- JWT token validity
- Backend route is accessible

**Fix:**
```javascript
// In browser console, check:
localStorage.getItem('token')
// Should return a JWT token string
```

### 3. Empty Dashboard (No Events)

This is normal if:
- Organization hasn't created any events yet
- All events were deleted
- Events are in draft status

**Solution:** Click "Create Event" to add your first event

### 4. 401 Unauthorized Error

**Causes:**
- Token expired
- Invalid token
- User blocked

**Fix:**
- Logout and login again
- Clear localStorage and re-authenticate

### 5. 403 Forbidden Error

**Causes:**
- User role is not 'organization' or 'admin'
- Organization not approved (if approval required)

**Fix:**
- Verify user role in database
- Contact admin for approval

### 6. CORS Errors

**Check:**
- `FRONTEND_URL` in server `.env` matches your frontend URL
- Server CORS configuration

**Fix:**
```env
# In server/.env
FRONTEND_URL=http://localhost:5173
```

### 7. Network Errors

**Check:**
- Backend server is running
- `VITE_API_URL` in client `.env` is correct
- No firewall blocking requests

**Fix:**
```env
# In client/.env
VITE_API_URL=http://localhost:5000/api
```

## Debugging Steps

1. **Open Browser Console (F12)**
2. **Check Network Tab:**
   - Look for `/api/org/dashboard` request
   - Check status code (200 = success, 4xx/5xx = error)
   - View response for error messages

3. **Check Application Tab:**
   - Local Storage → verify 'token' exists
   - Session Storage → check for user data

4. **Check Server Logs:**
   - Look for error messages
   - Verify MongoDB connection
   - Check route handlers

5. **Test API Directly:**
   ```bash
   # Using curl (replace YOUR_TOKEN)
   curl http://localhost:5000/api/org/dashboard \
     -H "Authorization: Bearer YOUR_TOKEN"
   ```

## Quick Fixes

### Reset and Retry:
1. Clear browser cache
2. Logout and login again
3. Check server is running
4. Verify environment variables

### Verify User Role:
```javascript
// In browser console after login
JSON.parse(atob(localStorage.getItem('token').split('.')[1]))
// Check the 'role' field
```

## Still Not Working?

1. Check server console for detailed error messages
2. Verify all environment variables are set correctly
3. Ensure MongoDB is running and accessible
4. Check that user exists in database with correct role
5. Verify JWT_SECRET is set in server .env

