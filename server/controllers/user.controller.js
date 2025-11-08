import User from '../models/User.model.js';
import Registration from '../models/Registration.model.js';
import Event from '../models/Event.model.js';

// @desc    Get volunteer dashboard
// @route   GET /api/users/volunteer/dashboard
// @access  Private (Volunteer)
export const getVolunteerDashboard = async (req, res) => {
  try {
    const registrations = await Registration.find({ volunteer: req.user._id })
      .populate('event', 'title date type causeArea image status cancellationReason cancelledAt')
      .sort({ createdAt: -1 });

    const upcomingEvents = registrations.filter(
      reg => reg.status === 'approved' && 
      new Date(reg.event.date) >= new Date() &&
      reg.event.status === 'published'
    );

    const cancelledEvents = registrations.filter(
      reg => reg.event.status === 'cancelled' &&
      new Date(reg.event.date) >= new Date()
    );

    const pastEvents = registrations.filter(
      reg => reg.status === 'completed' || 
      (new Date(reg.event.date) < new Date() && reg.attended)
    );

    const totalHours = req.user.totalHours || 0;

    res.json({
      user: req.user,
      upcomingEvents: upcomingEvents.map(r => r.event),
      cancelledEvents: cancelledEvents.map(r => r.event),
      pastEvents: pastEvents.map(r => r.event),
      totalHours,
      registrations
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get saved events
// @route   GET /api/users/saved
// @access  Private
export const getSavedEvents = async (req, res) => {
  try {
    // For now, we'll use registrations as saved events
    // You can add a separate SavedEvent model if needed
    const registrations = await Registration.find({ 
      volunteer: req.user._id,
      status: { $in: ['pending', 'approved'] }
    })
      .populate('event')
      .sort({ createdAt: -1 });

    res.json(registrations.map(r => r.event));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user certificates
// @route   GET /api/users/certificates
// @access  Private (Volunteer)
export const getCertificates = async (req, res) => {
  try {
    const registrations = await Registration.find({
      volunteer: req.user._id,
      status: 'completed',
      certificateGenerated: true
    })
      .populate('event', 'title date causeArea')
      .sort({ 'event.date': -1 });

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

