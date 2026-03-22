import Winner from '../models/Winner.js';

// GET /api/user/winnings
export const getUserWinnings = async (req, res) => {
  try {
    const winnings = await Winner.find({ userId: req.user._id })
      .populate('drawId', 'month year drawnNumbers')
      .sort({ createdAt: -1 });
    return res.json(winnings);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch winnings' });
  }
};
