import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import User from './models/User.js';
import Charity from './models/Charity.js';

dotenv.config();

const charities = [
  {
    name: 'Green Fairways Foundation',
    description: 'Bringing golf therapy programs to children with disabilities across the UK.',
    imageUrl: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600',
    isFeatured: true,
    isActive: true,
  },
  {
    name: 'Caddie for a Cause',
    description: 'Supporting youth mental health through outdoor sports and mentorship.',
    imageUrl: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600',
    isFeatured: false,
    isActive: true,
  },
  {
    name: 'Links Against Hunger',
    description: 'Every swing funds a meal. Partnering with food banks across Scotland and Wales.',
    imageUrl: 'https://images.unsplash.com/photo-1576595580361-90a855b84b20?w=600',
    isFeatured: false,
    isActive: true,
  },
  {
    name: 'Eagle Eye Wildlife Trust',
    description: 'Protecting natural habitats on and around UK golf courses for native species.',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600',
    isFeatured: false,
    isActive: true,
  },
  {
    name: 'Par for Veterans',
    description: 'Funding golf-based rehabilitation programs for armed forces veterans.',
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600',
    isFeatured: false,
    isActive: true,
  },
];

const seed = async () => {
  await connectDB();

  // Clear existing data
  await User.deleteMany({});
  await Charity.deleteMany({});
  console.log('Cleared existing users and charities.');

  // Create charities
  const createdCharities = await Charity.insertMany(charities);
  console.log(`Created ${createdCharities.length} charities.`);

  const featuredCharity = createdCharities.find(c => c.isFeatured);

  // Create admin user
  const admin = new User({
    name: 'Admin',
    email: 'admin@golf.com',
    passwordHash: 'admin123',
    role: 'admin',
    subscriptionStatus: 'active',
    subscriptionPlan: 'yearly',
    charityId: featuredCharity._id,
  });
  await admin.save();
  console.log('Created admin: admin@golf.com / admin123');

  // Create test user
  const testUser = new User({
    name: 'Test User',
    email: 'user@golf.com',
    passwordHash: 'user123',
    role: 'user',
    subscriptionStatus: 'active',
    subscriptionPlan: 'monthly',
    charityId: featuredCharity._id,
  });
  await testUser.save();
  console.log('Created user: user@golf.com / user123');

  console.log('Seed complete.');
  process.exit(0);
};

seed().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});
