import Event from '../models/Event.model.js';
import Registration from '../models/Registration.model.js';
import User from '../models/User.model.js';

// @desc    Get all events with filters
// @route   GET /api/events
// @access  Public
export const getEvents = async (req, res) => {
  try {
    const {
      search,
      type,
      causeArea,
      city,
      skills,
      dateFrom,
      dateTo,
      status = 'published',
      page = 1,
      limit = 12
    } = req.query;

    // For public viewing, only show published events
    // Draft events are hidden from public view
    const query = {
      status: 'published'
    };
    
    // Log query for debugging
    console.log('Public events query - showing only published events');
    console.log('Query filters:', { search, type, causeArea, city });

    // Search filter - use regex if text search index not available
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Type filter
    if (type) {
      query.type = type;
    }

    // Cause area filter
    if (causeArea) {
      query.causeArea = causeArea;
    }

    // Location filter
    if (city) {
      query['location.city'] = new RegExp(city, 'i');
    }

    // Skills filter
    if (skills) {
      const skillsArray = skills.split(',');
      query.skillsRequired = { $in: skillsArray };
    }

    // Date range filter
    if (dateFrom || dateTo) {
      query.date = {};
      if (dateFrom) query.date.$gte = new Date(dateFrom);
      if (dateTo) query.date.$lte = new Date(dateTo);
    }

    const skip = (page - 1) * limit;

    const events = await Event.find(query)
      .populate('organizer', 'name email orgName avatar')
      .sort({ date: 1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Event.countDocuments(query);

    console.log(`Found ${events.length} events out of ${total} total`);
    
    // Log first event if exists for debugging
    if (events.length > 0) {
      console.log('First event sample:', {
        id: events[0]._id,
        title: events[0].title,
        status: events[0].status,
        isApproved: events[0].isApproved
      });
    } else {
      console.log('No events found. Check database for events.');
      // Check total events in database
      const totalInDB = await Event.countDocuments({});
      console.log(`Total events in database: ${totalInDB}`);
      const publishedCount = await Event.countDocuments({ status: 'published' });
      console.log(`Published events: ${publishedCount}`);
    }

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

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
export const getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('organizer', 'name email orgName orgDescription avatar');

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if user is registered
    let registration = null;
    if (req.user) {
      registration = await Registration.findOne({
        event: event._id,
        volunteer: req.user._id
      });
    }

    res.json({ event, registration });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create event
// @route   POST /api/events
// @access  Private (Organization)
export const createEvent = async (req, res) => {
  try {
    const eventData = {
      ...req.body,
      organizer: req.user._id,
      // Set status to published by default for organizations
      status: req.body.status || 'published'
    };

    // Auto-approve if user is admin
    if (req.user.role === 'admin') {
      eventData.isApproved = true;
      eventData.status = 'published';
    } else {
      // For organizations, set status to published but may need admin approval
      eventData.status = 'published';
      // You can set isApproved to false if you want admin approval workflow
      // For now, auto-approve organization events
      eventData.isApproved = true;
    }

    console.log('Creating event with data:', {
      title: eventData.title,
      status: eventData.status,
      isApproved: eventData.isApproved,
      organizer: eventData.organizer
    });

    const event = await Event.create(eventData);
    const populatedEvent = await Event.findById(event._id)
      .populate('organizer', 'name email orgName avatar');

    console.log('Event created successfully:', event._id);

    res.status(201).json(populatedEvent);
  } catch (error) {
    console.error('Error creating event:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private (Organization/Owner or Admin)
export const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if user is organizer or admin
    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    Object.assign(event, req.body);
    const updatedEvent = await event.save();
    const populatedEvent = await Event.findById(updatedEvent._id)
      .populate('organizer', 'name email orgName avatar');

    res.json(populatedEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private (Organization/Owner or Admin)
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Delete related registrations
    await Registration.deleteMany({ event: event._id });

    await event.deleteOne();
    res.json({ message: 'Event deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Register for event
// @route   POST /api/events/:id/register
// @access  Private (Volunteer)
export const registerForEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.status !== 'published') {
      return res.status(400).json({ message: 'Event is not available for registration' });
    }

    if (event.registeredCount >= event.capacity) {
      return res.status(400).json({ message: 'Event is full' });
    }

    // Check if already registered
    const existingRegistration = await Registration.findOne({
      event: event._id,
      volunteer: req.user._id
    });

    if (existingRegistration) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    const registration = await Registration.create({
      volunteer: req.user._id,
      event: event._id,
      status: 'pending'
    });

    event.registeredCount += 1;
    await event.save();

    const populatedRegistration = await Registration.findById(registration._id)
      .populate('volunteer', 'name email avatar')
      .populate('event', 'title date');

    res.status(201).json(populatedRegistration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel registration
// @route   DELETE /api/events/:id/register
// @access  Private (Volunteer)
export const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findOne({
      event: req.params.id,
      volunteer: req.user._id
    });

    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    const event = await Event.findById(req.params.id);
    if (event) {
      event.registeredCount = Math.max(0, event.registeredCount - 1);
      await event.save();
    }

    registration.status = 'cancelled';
    await registration.save();

    res.json({ message: 'Registration cancelled' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

