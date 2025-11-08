// Script to update all draft events to published
// Run with: node server/scripts/updateEventsToPublished.js

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Event from '../models/Event.model.js';

dotenv.config();

const updateEvents = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/volunteer-connect');
    console.log('MongoDB Connected');

    // Update all draft events to published
    const result = await Event.updateMany(
      { status: 'draft' },
      { 
        $set: { 
          status: 'published',
          isApproved: true 
        } 
      }
    );

    console.log(`Updated ${result.modifiedCount} events from draft to published`);

    // Count events by status
    const draftCount = await Event.countDocuments({ status: 'draft' });
    const publishedCount = await Event.countDocuments({ status: 'published' });
    const totalCount = await Event.countDocuments({});

    console.log('\nEvent Status Summary:');
    console.log(`Total events: ${totalCount}`);
    console.log(`Published: ${publishedCount}`);
    console.log(`Draft: ${draftCount}`);

    process.exit(0);
  } catch (error) {
    console.error('Error updating events:', error);
    process.exit(1);
  }
};

updateEvents();

