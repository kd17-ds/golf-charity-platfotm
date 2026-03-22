import Score from '../models/Score.js';

const MAX_SCORES = 5;

// GET /api/scores
export const getScores = async (req, res) => {
  try {
    const scores = await Score.find({ userId: req.user._id }).sort({ date: -1 });
    return res.json(scores);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch scores' });
  }
};

// POST /api/scores
export const addScore = async (req, res) => {
  const { value, date } = req.body;

  if (value === undefined || value === null) {
    return res.status(400).json({ message: 'Score value is required' });
  }

  const num = Number(value);
  if (!Number.isInteger(num) || num < 1 || num > 45) {
    return res.status(400).json({ message: 'Score value must be a whole number between 1 and 45' });
  }

  try {
    const count = await Score.countDocuments({ userId: req.user._id });

    // Rolling 5 — delete oldest if already at limit
    if (count >= MAX_SCORES) {
      const oldest = await Score.findOne({ userId: req.user._id }).sort({ date: 1 });
      if (oldest) await Score.findByIdAndDelete(oldest._id);
    }

    await Score.create({
      userId: req.user._id,
      value: num,
      date: date ? new Date(date) : new Date(),
    });

    const scores = await Score.find({ userId: req.user._id }).sort({ date: -1 });
    return res.status(201).json(scores);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to add score' });
  }
};

// PUT /api/scores/:id
export const updateScore = async (req, res) => {
  const { value, date } = req.body;

  if (value !== undefined) {
    const num = Number(value);
    if (!Number.isInteger(num) || num < 1 || num > 45) {
      return res.status(400).json({ message: 'Score value must be a whole number between 1 and 45' });
    }
  }

  try {
    const score = await Score.findById(req.params.id);

    if (!score) {
      return res.status(404).json({ message: 'Score not found' });
    }

    // Security: ensure score belongs to the requesting user
    if (score.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorised to edit this score' });
    }

    if (value !== undefined) score.value = Number(value);
    if (date !== undefined) score.date = new Date(date);

    await score.save();
    return res.json(score);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update score' });
  }
};

// DELETE /api/scores/:id
export const deleteScore = async (req, res) => {
  try {
    const score = await Score.findById(req.params.id);

    if (!score) {
      return res.status(404).json({ message: 'Score not found' });
    }

    // Security: ensure score belongs to the requesting user
    if (score.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorised to delete this score' });
    }

    await Score.findByIdAndDelete(score._id);
    return res.json({ message: 'Score deleted' });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete score' });
  }
};
