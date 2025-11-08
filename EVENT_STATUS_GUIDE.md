# Event Status Guide - Draft vs Published

## 📋 Event Status Types

Events in the Volunteer Connect platform can have one of four statuses:

1. **Draft** - Work in progress, not visible to public
2. **Published** - Live and visible to volunteers
3. **Cancelled** - Event was cancelled
4. **Completed** - Event has finished

---

## 🔍 Draft vs Published - Key Differences

### **DRAFT Status**

**What it means:**
- Event is still being created/edited
- **NOT visible** to volunteers on the public events page
- Only the organization that created it can see it
- Can be edited freely
- Volunteers **CANNOT** register for draft events

**When to use:**
- Creating an event but not ready to publish yet
- Need to save progress and finish later
- Want to review before making it public
- Testing event details before going live

**Visibility:**
- ❌ **NOT** shown on `/events` page (public browsing)
- ✅ Visible in organization dashboard
- ✅ Can be edited by the organizer
- ❌ Volunteers cannot see or register

**Example Use Case:**
```
Organization creates event → Saves as DRAFT → 
Reviews details → Changes to PUBLISHED → 
Now volunteers can see and register
```

---

### **PUBLISHED Status**

**What it means:**
- Event is **live and active**
- **Visible** to all volunteers on the events page
- Volunteers can browse, view details, and register
- Event appears in search results
- Can still be edited by the organizer

**When to use:**
- Event details are complete
- Ready for volunteers to see and register
- Want to start accepting registrations
- Event is confirmed and happening

**Visibility:**
- ✅ **Shown** on `/events` page (public browsing)
- ✅ Visible in organization dashboard
- ✅ Volunteers can see and register
- ✅ Appears in search and filters
- ✅ Can be shared with others

**Example Use Case:**
```
Organization creates event → Publishes immediately → 
Volunteers see it → Start registering → 
Event fills up → Happens on scheduled date
```

---

## 🔄 Status Workflow

```
DRAFT → PUBLISHED → COMPLETED
         ↓
      CANCELLED
```

### Typical Flow:
1. **Create Event** → Status: `DRAFT` (or `PUBLISHED` if set)
2. **Review & Edit** → Keep as `DRAFT` or change to `PUBLISHED`
3. **Publish** → Change to `PUBLISHED` → Volunteers can see it
4. **Event Happens** → Change to `COMPLETED`
5. **If Cancelled** → Change to `CANCELLED`

---

## 🎯 Current Implementation

### **In Your System:**

**Event Creation:**
- New events are created with `status: 'published'` by default
- Events are automatically approved (`isApproved: true`)
- This means events are immediately visible to volunteers

**Event Query:**
- Currently shows **ALL events** (including drafts) for development
- In production, typically only `published` events are shown
- Draft events are hidden from public view

---

## 📊 Comparison Table

| Feature | DRAFT | PUBLISHED |
|---------|-------|-----------|
| **Visible to Volunteers** | ❌ No | ✅ Yes |
| **Appears in Search** | ❌ No | ✅ Yes |
| **Can Register** | ❌ No | ✅ Yes |
| **Visible in Org Dashboard** | ✅ Yes | ✅ Yes |
| **Can Be Edited** | ✅ Yes | ✅ Yes |
| **Can Be Deleted** | ✅ Yes | ⚠️ Yes (but notify registrants) |
| **Default Status** | ✅ Yes (model default) | ✅ Yes (current implementation) |

---

## 💡 Best Practices

### **Use DRAFT when:**
- Event details are incomplete
- Need to coordinate with team before publishing
- Waiting for confirmation of venue/time
- Want to review before going live

### **Use PUBLISHED when:**
- All event details are confirmed
- Ready to accept volunteer registrations
- Want maximum visibility
- Event is definitely happening

---

## 🔧 Changing Event Status

### **From Organization Dashboard:**
Organizations can:
- Create events (automatically `published` now)
- Edit events (change status if needed)
- View all their events regardless of status

### **From Admin Panel:**
Admins can:
- Approve events (changes to `published`)
- Moderate events
- Change status as needed

---

## 🚀 Quick Reference

**DRAFT = Private, Work in Progress**
- Only organizer sees it
- Not searchable
- No registrations

**PUBLISHED = Public, Live Event**
- Everyone sees it
- Searchable
- Accepts registrations

---

## 📝 Notes

- In the current implementation, events are created as `published` by default
- The query currently shows all events (including drafts) for development
- For production, you may want to filter to only show `published` events
- Draft events are useful for organizations that want to prepare events in advance

