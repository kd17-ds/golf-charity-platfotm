import User from '../models/User.js';
import Score from '../models/Score.js';

function generateNumbers() {
  const numbers = new Set();
  while (numbers.size < 5) {
    numbers.add(Math.floor(Math.random() * 45) + 1);
  }
  return [...numbers];
}

function countMatches(scoreValues, drawnNumbers) {
  return scoreValues.filter(v => drawnNumbers.includes(v)).length;
}

// Match active users against a known set of drawn numbers (used at publish time)
export async function matchUsers(drawnNumbers) {
  const activeUsers = await User.find({ subscriptionStatus: 'active' }).select('_id');
  const userIds = activeUsers.map(u => u._id);

  const allScores = await Score.find({ userId: { $in: userIds } }).select('userId value');

  const scoreMap = {};
  for (const score of allScores) {
    const key = score.userId.toString();
    if (!scoreMap[key]) scoreMap[key] = [];
    scoreMap[key].push(score.value);
  }

  const winnerPreviews = [];
  for (const user of activeUsers) {
    const scores = scoreMap[user._id.toString()] ?? [];
    const matches = countMatches(scores, drawnNumbers);
    if (matches >= 3) {
      winnerPreviews.push({
        userId: user._id,
        matchType: matches,
        prizeAmount: 0,
        verificationStatus: 'pending',
        paymentStatus: 'pending',
      });
    }
  }

  return winnerPreviews;
}

// Generate new numbers + run matching (used at simulate time)
export async function runDraw() {
  const drawnNumbers = generateNumbers();
  const winnerPreviews = await matchUsers(drawnNumbers);
  return { drawnNumbers, winnerPreviews };
}
