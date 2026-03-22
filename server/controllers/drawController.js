import Draw from '../models/Draw.js';
import Winner from '../models/Winner.js';
import User from '../models/User.js';
import { runDraw, matchUsers } from '../utils/drawEngine.js';

function calcPrizeAmounts(winnerPreviews, activeCount) {
  const pool        = activeCount * 9.99 * 0.90;
  const tierPool    = { 5: pool * 0.40, 4: pool * 0.35, 3: pool * 0.25 };
  const tierCount   = { 5: 0, 4: 0, 3: 0 };

  for (const w of winnerPreviews) tierCount[w.matchType] = (tierCount[w.matchType] ?? 0) + 1;

  return winnerPreviews.map(w => {
    const share = tierCount[w.matchType] > 0
      ? Math.round((tierPool[w.matchType] / tierCount[w.matchType]) * 100) / 100
      : 0;
    return { ...w, prizeAmount: share };
  });
}

// GET /api/draws  — public, published only
export const getDraws = async (_req, res) => {
  try {
    const draws = await Draw.find({ status: 'published' }).sort({ year: -1, month: -1 });
    return res.json(draws);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch draws' });
  }
};

// GET /api/draws/:id  — public
export const getDraw = async (req, res) => {
  try {
    const draw = await Draw.findById(req.params.id);
    if (!draw) return res.status(404).json({ message: 'Draw not found' });

    const winners = await Winner.find({ drawId: draw._id }).populate('userId', 'name');
    return res.json({ ...draw.toObject(), winners });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch draw' });
  }
};

// GET /api/admin/draws  — admin, all statuses
export const getAdminDraws = async (_req, res) => {
  try {
    const draws = await Draw.find().sort({ year: -1, month: -1 });
    return res.json(draws);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch draws' });
  }
};

// POST /api/admin/draws/simulate
export const simulateDraw = async (req, res) => {
  try {
    const now = new Date();
    const { drawnNumbers, winnerPreviews } = await runDraw();

    const draw = await Draw.create({
      month: now.getMonth() + 1,
      year: now.getFullYear(),
      drawnNumbers,
      status: 'simulated',
    });

    return res.status(201).json({ draw, winnerPreviews });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to simulate draw' });
  }
};

// POST /api/admin/draws/publish
export const publishDraw = async (req, res) => {
  const { drawId } = req.body;
  if (!drawId) return res.status(400).json({ message: 'drawId is required' });

  try {
    const draw = await Draw.findById(drawId);
    if (!draw) return res.status(404).json({ message: 'Draw not found' });
    if (draw.status !== 'simulated') {
      return res.status(400).json({ message: 'Only simulated draws can be published' });
    }

    // Match against THIS draw's saved numbers — not newly generated ones
    const rawPreviews  = await matchUsers(draw.drawnNumbers);
    const activeCount  = await User.countDocuments({ subscriptionStatus: 'active' });
    const winnerPreviews = calcPrizeAmounts(rawPreviews, activeCount);
    const winnerDocs   = winnerPreviews.map(w => ({ ...w, drawId: draw._id }));
    const savedWinners = await Winner.insertMany(winnerDocs);

    draw.status = 'published';
    await draw.save();

    return res.json({ draw, winners: savedWinners });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to publish draw' });
  }
};
