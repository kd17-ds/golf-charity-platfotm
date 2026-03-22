import Winner from '../models/Winner.js';

// GET /api/admin/winners
export const getWinners = async (_req, res) => {
  try {
    const winners = await Winner.find()
      .populate('userId', 'name email')
      .populate('drawId', 'month year drawnNumbers')
      .sort({ createdAt: -1 });
    return res.json(winners);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch winners' });
  }
};

// PUT /api/admin/winners/:id/verify
export const verifyWinner = async (req, res) => {
  const { verificationStatus } = req.body;

  if (!['approved', 'rejected'].includes(verificationStatus)) {
    return res.status(400).json({ message: 'verificationStatus must be "approved" or "rejected"' });
  }

  try {
    const winner = await Winner.findByIdAndUpdate(
      req.params.id,
      { verificationStatus },
      { new: true }
    ).populate('userId', 'name email');

    if (!winner) return res.status(404).json({ message: 'Winner not found' });
    return res.json(winner);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to verify winner' });
  }
};

// PUT /api/admin/winners/:id/payout
export const payoutWinner = async (req, res) => {
  try {
    const winner = await Winner.findByIdAndUpdate(
      req.params.id,
      { paymentStatus: 'paid' },
      { new: true }
    ).populate('userId', 'name email');

    if (!winner) return res.status(404).json({ message: 'Winner not found' });
    return res.json(winner);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update payment status' });
  }
};
