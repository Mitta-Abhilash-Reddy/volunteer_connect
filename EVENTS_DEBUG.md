# Events Display Debugging Guide

## Issues Fixed

### 1. Search Filter Refreshing
**Problem:** Page was refreshing when typing in search box

**Solution:**
- Added `e.preventDefault()` to prevent form submission
- Added `onKeyDown` handler to prevent Enter key from submitting
- Improved debouncing logic to wait 500ms after typing stops
- Separated initial load from search debouncing

### 2. Events Not Displaying
**Problem:** Events in database not showing up

**Possible Causes:**
1. Events don't have `status: 'published'` in database
2. Events are in `draft` status
3. MongoDB query not matching events
4. API not returning events correctly

## Debugging Steps

### Check Browser Console
1. Open Developer Tools (F12)
2. Go to Console tab
3. Look for:
   - "Fetching events with filters: ..."
   - "Events response: ..."
   - Any error messages

### Check Network Tab
1. Open Developer Tools (F12)
2. Go to Network tab
3. Look for `/api/events` request
4. Check:
   - Status code (should be 200)
   - Response data
   - Request parameters

### Check Server Console
1. Look at server terminal/console
2. Check for:
   - "Events query: ..."
   - "Found X events out of Y total"
   - Any error messages

### Check Database
Verify events have correct status:
```javascript
// In MongoDB shell or Compass
db.events.find({ status: "published" })
```

If no events found, update them:
```javascript
// Update all events to published (for testing)
db.events.updateMany({}, { $set: { status: "published" } })
```

## Common Issues

### Issue: Events exist but not showing
**Solution:** Check if events have `status: 'published'`

### Issue: Search causes page refresh
**Solution:** Already fixed with preventDefault - make sure you're using latest code

### Issue: No events in database
**Solution:** 
1. Create events through organization dashboard
2. Make sure to set status to "published" when creating
3. Or update existing events to published status

## Testing Checklist

- [ ] Events page loads without errors
- [ ] Initial events display on page load
- [ ] Search input doesn't cause page refresh
- [ ] Search waits 500ms before searching
- [ ] Other filters work immediately
- [ ] Console shows fetch logs
- [ ] Network tab shows successful API calls

## Next Steps

If events still don't show:
1. Check server console for query logs
2. Verify events in database have `status: 'published'`
3. Check browser console for errors
4. Verify API endpoint is accessible
5. Check MongoDB connection

