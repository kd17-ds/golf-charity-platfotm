import Charity from '../models/Charity.js';
import User from '../models/User.js';

// GET /api/charities
export const getCharities = async (req, res) => {
  try {
    const charities = await Charity.find({ isActive: true }).sort({ isFeatured: -1 });
    return res.json(charities);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch charities' });
  }
};

// GET /api/charities/:id
export const getCharity = async (req, res) => {
  try {
    const charity = await Charity.findById(req.params.id);
    if (!charity) return res.status(404).json({ message: 'Charity not found' });
    return res.json(charity);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch charity' });
  }
};

// PUT /api/user/charity  (auth required)
export const updateUserCharity = async (req, res) => {
  const { charityId, charityContributionPercent } = req.body;

  if (!charityId) {
    return res.status(400).json({ message: 'charityId is required' });
  }

  // Validate percent if provided
  if (charityContributionPercent !== undefined) {
    const pct = Number(charityContributionPercent);
    if (isNaN(pct) || pct < 10 || pct > 100) {
      return res.status(400).json({ message: 'Contribution percent must be between 10 and 100' });
    }
  }

  try {
    const charity = await Charity.findById(charityId);
    if (!charity || !charity.isActive) {
      return res.status(404).json({ message: 'Charity not found or inactive' });
    }

    const update = { charityId };
    if (charityContributionPercent !== undefined) {
      update.charityContributionPercent = Number(charityContributionPercent);
    }

    const user = await User.findByIdAndUpdate(req.user._id, update, { new: true })
      .select('-passwordHash')
      .populate('charityId');

    return res.json(user);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update charity' });
  }
};
