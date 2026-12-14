const test = require("node:test");
const assert = require("node:assert");
const { countVotes, winner, isValidVote } = require("./vote");

test("empty votes give empty counts", () => {
  assert.deepStrictEqual(countVotes([]), {});
});

test("single vote is counted", () => {
  assert.deepStrictEqual(countVotes(["A"]), { A: 1 });
});

test("multiple votes are counted", () => {
  assert.deepStrictEqual(countVotes(["A", "B", "A"]), { A: 2, B: 1 });
});

test("countVotes does not change input", () => {
  const votes = ["A", "B"];
  countVotes(votes);
  assert.deepStrictEqual(votes, ["A", "B"]);
});

test("winner is the top candidate", () => {
  assert.strictEqual(winner(["A", "B", "B"]), "B");
});

test("winner of no votes is null", () => {
  assert.strictEqual(winner([]), null);
});

test("valid vote is accepted", () => {
  assert.strictEqual(isValidVote("A", ["A", "B"]), true);
});

test("invalid vote is rejected", () => {
  assert.strictEqual(isValidVote("Z", ["A", "B"]), false);
});
