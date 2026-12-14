function countVotes(votes) {
  const result = {};
  for (const v of votes) result[v] = (result[v] || 0) + 1;
  return result;
}

function winner(votes) {
  const counts = countVotes(votes);
  let best = null;
  let max = 0;
  for (const k in counts) {
    if (counts[k] > max) { max = counts[k]; best = k; }
  }
  return best;
}

function isValidVote(vote, candidates) {
  return candidates.includes(vote);
}

module.exports = { countVotes, winner, isValidVote };
