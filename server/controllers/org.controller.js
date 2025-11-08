import Event from '../models/Event.model.js';
import Registration from '../models/Registration.model.js';
import User from '../models/User.model.js';

// @desc    Get organization dashboard
// @route   GET /api/org/dashboard
// @access  Private (Organization)
export const getOrgDashboard = async (req, res) => {
  try {
    const events = await Event.find({ organizer: req.user._id })
      .sort({ createdAt: -1 });

    const totalVolunteers = await Registration.distinct('volunteer', {
      event: { $in: events.map(e => e._id) }
    });

    const totalHours = await Registration.aggregate([
      {
        $match: {
          event: { $in: events.map(e => e._id) },
          status: 'completed'
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$hours' }
        }
      }
    ]);

    const upcomingEvents = events.filter(e => 
      new Date(e.date) >= new Date() && e.status === 'published'
    );

    const registrations = await Registration.find({
      event: { $in: events.map(e => e._id) }
    })
      .populate('volunteer', 'name email avatar skills')
      .populate('event', 'title date')
      .sort({ createdAt: -1 });

    res.json({
      user: req.user,
      events,
      upcomingEvents,
      totalVolunteers: totalVolunteers.length,
      totalHours: totalHours[0]?.total || 0,
      registrations
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get event registrations
// @route   GET /api/org/events/:id/registrations
// @access  Private (Organization)
export const getEventRegistrations = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const registrations = await Registration.find({ event: event._id })
      .populate('volunteer', 'name email avatar skills interests location')
      .sort({ createdAt: -1 });

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update registration status
// @route   PUT /api/org/registrations/:id
// @access  Private (Organization)
export const updateRegistrationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const registration = await Registration.findById(req.params.id)
      .populate('event');

    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    const event = registration.event;
    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    registration.status = status;
    await registration.save();

    const updatedRegistration = await Registration.findById(registration._id)
      .populate('volunteer', 'name email avatar');

    res.json(updatedRegistration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Track attendance
// @route   PUT /api/org/registrations/:id/attendance
// @access  Private (Organization)
export const trackAttendance = async (req, res) => {
  try {
    const { attended, hours } = req.body;
    const registration = await Registration.findById(req.params.id)
      .populate('event')
      .populate('volunteer');

    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    const event = registration.event;
    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    registration.attended = attended;
    if (hours) registration.hours = hours;
    if (attended) {
      registration.status = 'completed';
      registration.checkedInAt = new Date();
      
      // Update volunteer total hours
      const volunteer = registration.volunteer;
      volunteer.totalHours = (volunteer.totalHours || 0) + (hours || 0);
      await volunteer.save();
    }

    await registration.save();

    res.json(registration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Export registrations CSV
// @route   GET /api/org/events/:id/export
// @access  Private (Organization)
export const exportRegistrations = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const registrations = await Registration.find({ event: event._id })
      .populate('volunteer', 'name email phone location');

    // Generate CSV
    const csvHeader = 'Name,Email,Phone,Status,Hours,Attended\n';
    const csvRows = registrations.map(reg => {
      const volunteer = reg.volunteer;
      return `${volunteer.name},${volunteer.email},${volunteer.phone || ''},${reg.status},${reg.hours || 0},${reg.attended ? 'Yes' : 'No'}`;
    }).join('\n');

    const csv = csvHeader + csvRows;

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=event-${event._id}-registrations.csv`);
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

