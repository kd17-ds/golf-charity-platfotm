import User from '../models/User.js';
import Score from '../models/Score.js';
import Charity from '../models/Charity.js';
import Winner from '../models/Winner.js';
import Draw from '../models/Draw.js';

// GET /api/admin/users
export const getUsers = async (_req, res) => {
  try {
    const users = await User.find().select('-passwordHash').sort({ createdAt: -1 });
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch users' });
  }
};

// DELETE /api/admin/users/:id
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await Score.deleteMany({ userId: user._id });
    await User.findByIdAndDelete(user._id);

    return res.json({ message: 'User and their scores deleted' });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete user' });
  }
};

// PUT /api/admin/users/:id
export const updateUser = async (req, res) => {
  const { name, email, subscriptionStatus, role } = req.body;
  const allowed = {};
  if (name)               allowed.name = name;
  if (email)              allowed.email = email;
  if (subscriptionStatus) allowed.subscriptionStatus = subscriptionStatus;
  if (role)               allowed.role = role;

  try {
    const user = await User.findByIdAndUpdate(req.params.id, allowed, { new: true })
      .select('-passwordHash');
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json(user);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Email already in use' });
    return res.status(500).json({ message: 'Failed to update user' });
  }
};

// GET /api/admin/analytics
export const getAnalytics = async (_req, res) => {
  try {
    const [totalUsers, activeSubscribers, totalDraws, totalWinners, charities] =
      await Promise.all([
        User.countDocuments(),
        User.countDocuments({ subscriptionStatus: 'active' }),
        Draw.countDocuments({ status: 'published' }),
        Winner.countDocuments(),
        Charity.find().select('totalContributed'),
      ]);

    const totalCharityContributed = charities.reduce(
      (sum, c) => sum + (c.totalContributed || 0), 0
    );

    return res.json({
      totalUsers,
      activeSubscribers,
      totalDraws,
      totalWinners,
      totalCharityContributed,
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch analytics' });
  }
};
