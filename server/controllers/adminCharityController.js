import Charity from '../models/Charity.js';

// GET /api/admin/charities — all charities, including inactive
export const getAllCharities = async (_req, res) => {
  try {
    const charities = await Charity.find().sort({ isFeatured: -1, createdAt: -1 });
    return res.json(charities);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch charities' });
  }
};

// POST /api/admin/charities
export const createCharity = async (req, res) => {
  const { name, description, imageUrl, isFeatured, isActive } = req.body;

  if (!name || !description) {
    return res.status(400).json({ message: 'name and description are required' });
  }

  try {
    const charity = await Charity.create({
      name,
      description,
      imageUrl: imageUrl ?? '',
      isFeatured: isFeatured ?? false,
      isActive: isActive ?? true,
    });
    return res.status(201).json(charity);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to create charity' });
  }
};

// PUT /api/admin/charities/:id
export const updateCharity = async (req, res) => {
  const allowed = ['name', 'description', 'imageUrl', 'isFeatured', 'isActive', 'totalContributed'];
  const update = {};
  for (const key of allowed) {
    if (req.body[key] !== undefined) update[key] = req.body[key];
  }

  try {
    const charity = await Charity.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!charity) return res.status(404).json({ message: 'Charity not found' });
    return res.json(charity);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update charity' });
  }
};

// DELETE /api/admin/charities/:id
export const deleteCharity = async (req, res) => {
  try {
    const charity = await Charity.findByIdAndDelete(req.params.id);
    if (!charity) return res.status(404).json({ message: 'Charity not found' });
    return res.json({ message: 'Charity deleted' });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete charity' });
  }
};
