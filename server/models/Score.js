import mongoose from 'mongoose';

const scoreSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  value: {
    type: Number,
    required: true,
    min: 1,
    max: 45,
  },
  date: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

scoreSchema.index({ userId: 1, date: -1 });

export default mongoose.model('Score', scoreSchema);
