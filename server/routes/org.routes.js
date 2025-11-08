import express from 'express';
import {
  getOrgDashboard,
  getEventRegistrations,
  updateRegistrationStatus,
  trackAttendance,
  exportRegistrations
} from '../controllers/org.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/dashboard', protect, authorize('organization', 'admin'), getOrgDashboard);
router.get('/events/:id/registrations', protect, authorize('organization', 'admin'), getEventRegistrations);
router.put('/registrations/:id', protect, authorize('organization', 'admin'), updateRegistrationStatus);
router.put('/registrations/:id/attendance', protect, authorize('organization', 'admin'), trackAttendance);
router.get('/events/:id/export', protect, authorize('organization', 'admin'), exportRegistrations);

export default router;

