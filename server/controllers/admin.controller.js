import User from '../models/User.model.js';
import Event from '../models/Event.model.js';
import Registration from '../models/Registration.model.js';

// @desc    Get admin dashboard
// @route   GET /api/admin/dashboard
// @access  Private (Admin)
export const getAdminDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalVolunteers = await User.countDocuments({ role: 'volunteer' });
    const totalOrganizations = await User.countDocuments({ role: 'organization' });
    const pendingOrgs = await User.countDocuments({ role: 'organization', isApproved: false });
    
    const totalEvents = await Event.countDocuments();
    const publishedEvents = await Event.countDocuments({ status: 'published' });
    const pendingEvents = await Event.countDocuments({ isApproved: false, status: 'published' });

    const totalRegistrations = await Registration.countDocuments();
    const totalHours = await Registration.aggregate([
      {
        $match: { status: 'completed' }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$hours' }
        }
      }
    ]);

    res.json({
      stats: {
        totalUsers,
        totalVolunteers,
        totalOrganizations,
        pendingOrgs,
        totalEvents,
        publishedEvents,
        pendingEvents,
        totalRegistrations,
        totalHours: totalHours[0]?.total || 0
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin)
export const getUsers = async (req, res) => {
  try {
    const { role, page = 1, limit = 20 } = req.query;
    const query = role ? { role } : {};

    const skip = (page - 1) * limit;
    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(query);

    res.json({
      users,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve organization
// @route   PUT /api/admin/approveOrg/:id
// @access  Private (Admin)
export const approveOrganization = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user || user.role !== 'organization') {
      return res.status(404).json({ message: 'Organization not found' });
    }

    user.isApproved = true;
    await user.save();

    res.json({ message: 'Organization approved', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Block/Unblock user
// @route   PUT /api/admin/users/:id/block
// @access  Private (Admin)
export const blockUser = async (req, res) => {
  try {
    const { isBlocked } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.isBlocked = isBlocked;
    await user.save();

    res.json({ message: `User ${isBlocked ? 'blocked' : 'unblocked'}`, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all events
// @route   GET /api/admin/events
// @access  Private (Admin)
export const getAdminEvents = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = status ? { status } : {};

    const skip = (page - 1) * limit;
    const events = await Event.find(query)
      .populate('organizer', 'name email orgName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Event.countDocuments(query);

    res.json({
      events,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve event
// @route   PUT /api/admin/events/:id/approve
// @access  Private (Admin)
export const approveEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    event.isApproved = true;
    event.status = 'published';
    await event.save();

    res.json({ message: 'Event approved', event });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete event (admin)
// @route   DELETE /api/admin/events/:id
// @access  Private (Admin)
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    await Registration.deleteMany({ event: event._id });
    await event.deleteOne();

    res.json({ message: 'Event deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

