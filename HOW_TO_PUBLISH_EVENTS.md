# How to Change Draft Events to Published

There are several ways to change draft events to published status. Choose the method that works best for you.

---

## Method 1: Using the Script (Easiest - Bulk Update)

**Update ALL draft events at once:**

```bash
cd server
node scripts/updateEventsToPublished.js
```

This will:
- Update all events with `status: 'draft'` to `status: 'published'`
- Set `isApproved: true` for all updated events
- Show you a summary of how many events were updated

---

## Method 2: Using MongoDB Directly

### Option A: MongoDB Shell

```javascript
// Connect to MongoDB
use volunteer-connect

// Update all draft events to published
db.events.updateMany(
  { status: "draft" },
  { $set: { status: "published", isApproved: true } }
)

// Check how many were updated
db.events.find({ status: "published" }).count()
```

### Option B: MongoDB Compass (GUI)

1. Open MongoDB Compass
2. Connect to your database
3. Navigate to `events` collection
4. Click **Filter** and enter: `{ status: "draft" }`
5. Click **Update** button
6. Enter update: `{ $set: { status: "published", isApproved: true } }`
7. Click **Update**

---

## Method 3: Using the API (Single Event)

**Update a specific event via API:**

```javascript
// Using fetch/axios
const eventId = 'your-event-id';

await fetch(`http://localhost:5000/api/events/${eventId}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer YOUR_TOKEN`
  },
  body: JSON.stringify({
    status: 'published',
    isApproved: true
  })
});
```

**Or using curl:**

```bash
curl -X PUT http://localhost:5000/api/events/EVENT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"status":"published","isApproved":true}'
```

---

## Method 4: Through Organization Dashboard (UI - Coming Soon)

The organization dashboard will have a "Publish" button for draft events. This is the easiest method for individual events.

---

## Method 5: Update Single Event in MongoDB

**Update one specific event:**

```javascript
// In MongoDB shell
db.events.updateOne(
  { _id: ObjectId("your-event-id") },
  { $set: { status: "published", isApproved: true } }
)
```

---

## Quick Reference

### Check Event Status

```javascript
// Count events by status
db.events.aggregate([
  { $group: { _id: "$status", count: { $sum: 1 } } }
])
```

### Find All Draft Events

```javascript
db.events.find({ status: "draft" })
```

### Find All Published Events

```javascript
db.events.find({ status: "published" })
```

---

## Recommended Approach

**For Development/Testing:**
- Use **Method 1** (Script) to update all at once

**For Production:**
- Use **Method 4** (UI Button) for individual events
- Or use **Method 2** (MongoDB) for bulk updates

**For Single Event:**
- Use **Method 3** (API) or **Method 5** (MongoDB)

---

## Troubleshooting

**Events still not showing?**
1. Check if status is actually "published": `db.events.findOne({ _id: ObjectId("id") })`
2. Verify the query in `event.controller.js` isn't filtering them out
3. Check browser console for errors
4. Restart the server after updating

**Script not working?**
1. Make sure you're in the `server` directory
2. Check MongoDB connection string in `.env`
3. Verify Node.js is installed: `node --version`

