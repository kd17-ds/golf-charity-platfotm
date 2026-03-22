import mongoose from 'mongoose';

const drawSchema = new mongoose.Schema({
  month: {
    type: Number,
    required: true,
    min: 1,
    max: 12,
  },
  year: {
    type: Number,
    required: true,
  },
  drawnNumbers: {
    type: [Number],
    validate: {
      validator: (arr) => arr.length === 5 && arr.every(n => n >= 1 && n <= 45),
      message: 'drawnNumbers must be exactly 5 unique numbers between 1 and 45',
    },
    default: [],
  },
  status: {
    type: String,
    enum: ['draft', 'simulated', 'published'],
    default: 'draft',
  },
}, { timestamps: true });

export default mongoose.model('Draw', drawSchema);
