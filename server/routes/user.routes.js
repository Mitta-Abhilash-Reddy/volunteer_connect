import express from 'express';
import {
  getVolunteerDashboard,
  getSavedEvents,
  getCertificates
} from '../controllers/user.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/volunteer/dashboard', protect, authorize('volunteer', 'admin'), getVolunteerDashboard);
router.get('/saved', protect, getSavedEvents);
router.get('/certificates', protect, authorize('volunteer', 'admin'), getCertificates);

export default router;

