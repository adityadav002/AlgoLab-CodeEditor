# O07 · Nim Game

## A. Problem Information
- **ID:** O07
- **Title:** Nim Game
- **Platform:** LeetCode (Problem 292)
- **URL:** https://leetcode.com/problems/nim-game/
- **Topic(s):** Math and Number Theory, Game Theory
- **Pattern:** P203 · Game Theory Basics
- **Difficulty:** Easy

---

## B. Original Information from Excel
- **Approach:** Minimax with memoisation, or parity/invariant arguments. Nim = XOR of pile sizes.
- **What You Learn (Hint / Learning):** Invariant reasoning
- **Complexity:** varies
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are playing the Nim Game with a friend:
- Initially, there is a heap of `n` stones on the table.
- You and your friend alternate turns, and **you go first**.
- On each turn, the current player removes `1`, `2`, or `3` stones from the heap.
- The player who removes the **last stone** wins the game.

Given `n` (`1 <= n <= 2^31 - 1`), return `true` if you can win the game assuming both you and your friend play optimally; otherwise return `false`.

### Key Observations
- Each move reduces `n` by `1`, `2`, or `3`.
- A position is a **losing position (P-position)** if every valid move leads to a winning position (N-position) for the opponent.
- A position is a **winning position (N-position)** if there exists at least one valid move that leaves the opponent in a losing position.

---

## D. Intuition
Let's evaluate small values of `n` from the perspective of the player about to move:
- `n = 1, 2, 3`: Take all `n` stones and win immediately. (**Win**)
- `n = 4`: Whether you take `1`, `2`, or `3` stones, you leave `3`, `2`, or `1` stones respectively—all of which are winning positions for your opponent. (**Lose**)
- `n = 5, 6, 7`: Take `1`, `2`, or `3` stones respectively to leave `4` stones for your opponent. Since `4` is a losing position for them, you win. (**Win**)
- `n = 8`: Taking `1`, `2`, or `3` leaves `7`, `6`, or `5`, all winning positions for the opponent. (**Lose**)

The pattern repeats with period `4`: multiples of `4` are losing positions, and all other `n` are winning positions.

---

## E. Optimal Approach
1. Check whether `n % 4 != 0`.
2. If `n % 4 != 0`, take `n % 4` stones on the very first turn, leaving a multiple of `4` for the opponent.
3. Thereafter, whenever the opponent takes `k` stones (`1 <= k <= 3`), take `4 - k` stones. This maintains the invariant that the opponent always starts their turn with a multiple of `4`, until you take the last stone(s) from `4` (or `1..3` at the start) and win.

### Alternatives / Trade-offs
- **DP / Memoized Minimax:** `dp[i] = !dp[i-1] || !dp[i-2] || !dp[i-3]` takes $O(n)$ time and space, which fails with TLE/MLE since `n` can be up to $2^{31} - 1$.
- **Modular Invariant:** $O(1)$ time and $O(1)$ space.

---

## F. C++ Solution
The solution simply returns `(n % 4) != 0` in constant time.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O07_nim_game/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(1)$ — a single modulo operation.
- **Auxiliary Space Complexity:** $O(1)$ — no extra memory used.
- **Total Space Complexity:** $O(1)$.

---

## H. Dry Run
- **Example 1 (`n = 4`):**
  - `4 % 4 == 0` -> returns `false`.
  - If you take `1`, `2`, or `3`, opponent sees `3`, `2`, or `1` and takes the rest to win.
- **Example 2 (`n = 1`):**
  - `1 % 4 == 1 != 0` -> returns `true`. You take `1` stone and win.
- **Example 3 (`n = 7`):**
  - `7 % 4 == 3 != 0` -> returns `true`. Take `3` stones -> `4` remain for opponent -> whatever `k in {1,2,3}` they take, you take `4 - k` and win.

---

## I. Edge Cases
- `n = 1, 2, 3`: Immediate win (`true`).
- `n = 4`: Smallest losing position (`false`).
- `n = 2^31 - 1` (`2147483647`): `2147483647 % 4 == 3 != 0` -> returns `true`. No arithmetic overflow occurs since only `% 4` is computed.

---

## J. Correctness Explanation
**Proof by Strong Induction on `n >= 1`:**
- **Base cases:** For `n in {1, 2, 3}`, the first player takes `n` stones and wins. For `n = 4`, any move leaves `1`, `2`, or `3` stones, so the second player wins.
- **Inductive step:** Assume the claim holds for all `1 <= m < n` (where `n > 4`).
  - If `n % 4 == 0`, any move `k in {1, 2, 3}` leaves `n - k`, where `(n - k) % 4 != 0`. By the inductive hypothesis, `n - k` is a winning position for the next player, so `n` is a losing position.
  - If `n % 4 != 0`, let `k = n % 4 in {1, 2, 3}`. Removing `k` stones leaves `n - k`, which is a positive multiple of `4`. By the inductive hypothesis, `n - k` is a losing position for the next player, so `n` is a winning position.

---

## K. Additional Learning Information
- **Key Takeaway:** In impartial take-away games where players can remove `1..m` stones, the losing positions are precisely the multiples of `m + 1`.
- **Pattern:** P203 · Game Theory Basics (N-positions / P-positions, invariant strategy).
- **Common Mistakes:** Attempting an $O(n)$ DP solution without noticing `n <= 2^31 - 1`.
- **Interview Tips:** State the small cases (`n = 1..8`), identify the period `m + 1 = 4`, and explain the pairing strategy (`4 - k`) as a constructive invariant.
- **Related Concepts:** Sprague-Grundy theorem, Nim-sum (XOR of multiple piles), Divisor Game (LC 1025).
