import express from 'express';
import {
  getAdminDashboard,
  getUsers,
  approveOrganization,
  blockUser,
  getAdminEvents,
  approveEvent,
  deleteEvent
} from '../controllers/admin.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

// All admin routes require admin role
router.use(protect, authorize('admin'));

router.get('/dashboard', getAdminDashboard);
router.get('/users', getUsers);
router.put('/approveOrg/:id', approveOrganization);
router.put('/users/:id/block', blockUser);
router.get('/events', getAdminEvents);
router.put('/events/:id/approve', approveEvent);
router.delete('/events/:id', deleteEvent);

export default router;

