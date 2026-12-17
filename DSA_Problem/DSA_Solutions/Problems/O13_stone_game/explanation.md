# O13 · Stone Game

## A. Problem Information
- **ID:** O13
- **Title:** Stone Game
- **Platform:** LeetCode (Problem 877)
- **URL:** https://leetcode.com/problems/stone-game/
- **Topic(s):** Math and Number Theory, Game Theory, Dynamic Programming
- **Pattern:** P203 · Game Theory Basics (Secondary: P150 · 1D DP)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Minimax with memoisation, or parity/invariant arguments. Nim = XOR of pile sizes.
- **What You Learn (Hint / Learning):** Game DP + a parity trick
- **Complexity:** varies
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Alice and Bob play a game with an even number of piles `piles` (`2 <= piles.length <= 500`, `piles.length` is even).
- Each pile `piles[i]` has `1 <= piles[i] <= 500` stones, and `sum(piles)` is **odd** (so there are no ties).
- Alice goes first. On each turn, a player takes an entire pile from either the **beginning** or the **end** of the row.
- The player with the most stones wins. Return `true` if Alice wins assuming both play optimally, or `false` if Bob wins.

### Key Observations
- The number of piles `n` is **even**, and the total number of stones is **odd**.
- Index the piles `0, 1, 2, ..., n - 1` (0-indexed).
- Let $E = \sum_{i \text{ even}} \text{piles}[i]$ and $O = \sum_{i \text{ odd}} \text{piles}[i]$.
- Since $E + O = \text{sum}(\text{piles})$ is odd, $E \ne O$: either $E > O$ or $O > E$.

---

## D. Intuition
Alice can **force** herself to take **all** even-indexed piles OR **all** odd-indexed piles:
- Suppose $E > O$. On turn 1, Alice takes `piles[0]` (even index). The remaining row `[1 .. n - 1]` has odd indices at both ends (`1` and `n - 1`, since `n` is even). Whatever Bob takes (either `1` or `n - 1`), he exposes an even-indexed pile at that end! Alice simply takes the exposed even-indexed pile every turn, collecting all even-indexed piles and finishing with total $E > O$.
- Suppose $O > E$. On turn 1, Alice takes `piles[n - 1]` (odd index). The remaining row `[0 .. n - 2]` has even indices at both ends. Whatever Bob takes, he exposes an odd-indexed pile, so Alice collects all odd-indexed piles and finishes with total $O > E$.

In both cases, Alice is guaranteed to win!

---

## E. Optimal Approach
1. Return `true` directly in $O(1)$ time and $O(1)$ space.

### Alternatives / Trade-offs
- **Interval DP (General Solution):** If `n` were allowed to be odd or ties were possible, we define `dp[l][r]` = maximum `(current player score - opponent score)` on subarray `piles[l..r]`:
  `dp[l][r] = max(piles[l] - dp[l+1][r], piles[r] - dp[l][r-1])`.
  This takes $O(n^2)$ time and $O(n)$ space (with 1D rolling DP). For the exact constraints of LC 877, the parity invariant makes $O(1)$ possible.

---

## F. C++ Solution
Returns `true` immediately based on the even/odd index parity invariant.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O13_stone_game/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(1)$.
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(1)$.

---

## H. Dry Run
Let `piles = [5, 3, 4, 5]` (`n = 4`):
- Even indices sum: `piles[0] + piles[2] = 5 + 4 = 9`.
- Odd indices sum: `piles[1] + piles[3] = 3 + 5 = 8`.
- Since `9 > 8`, Alice takes `piles[0] = 5`.
- Remaining: `[3, 4, 5]` (indices `1, 2, 3`).
- If Bob takes `3` (index 1), Alice takes `4` (index 2) and Bob gets `5` (index 3) -> Alice: `9`, Bob: `8`.
- If Bob takes `5` (index 3), Alice takes `4` (index 2) and Bob gets `3` (index 1) -> Alice: `9`, Bob: `8`.
- Alice always wins (`true`).

---

## I. Edge Cases
- `n = 2`, e.g., `[3, 7]`: Alice picks `7` (`O > E`) and wins.
- `piles` with equal values except one, e.g., `[1, 1, 2, 1]`: Total is odd, so $E \ne O$ still holds; Alice wins.

---

## J. Correctness Explanation
**Invariant:** On any subarray `piles[l..r]` of even length `r - l + 1`, the endpoints `l` and `r` have **opposite** parity (one even, one odd).
- On Alice's turn, the subarray always has even length, so she can pick whichever endpoint matches her chosen parity (`even` if $E > O$, `odd` if $O > E$).
- After Alice's move, the remaining subarray has odd length, so both endpoints have the **opposite** parity to Alice's chosen parity.
- Thus Bob is forced to pick a pile of the opposite parity, restoring an even-length subarray for Alice.
By induction, Alice collects all piles of the larger-sum parity and wins.

---

## K. Additional Learning Information
- **Key Takeaway:** Always check parity and invariants in two-player games before writing $O(n^2)$ minimax DP.
- **Pattern:** P203 · Game Theory Basics (Parity Strategy), P150 · 1D DP (for the generalized version).
- **Common Mistakes:** Writing `return true;` in an interview without explaining *why* it's true (always explain the parity coloring proof and offer to code the $O(n^2)$ DP for the general case).
- **Interview Tips:** State the parity proof first, then mention the interval DP `dp[l][r] = max(piles[l] - dp[l+1][r], piles[r] - dp[l][r-1])` in case the interviewer removes the "even length" or "odd sum" constraint.
- **Related Concepts:** Predict the Winner (LC 486 — general case where `n` can be odd and ties are possible, requiring $O(n^2)$ DP).
