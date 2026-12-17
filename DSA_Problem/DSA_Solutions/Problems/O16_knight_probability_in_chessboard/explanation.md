# O16 · Knight Probability in Chessboard

## A. Problem Information
- **ID:** O16
- **Title:** Knight Probability in Chessboard
- **Platform:** LeetCode (Problem 688)
- **URL:** https://leetcode.com/problems/knight-probability-in-chessboard/
- **Topic(s):** Math and Number Theory, Probability, Dynamic Programming
- **Pattern:** P187 · Basic Probability (Secondary: P151 · Grid DP)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Count favourable/total, or DP over states carrying probabilities.
- **What You Learn (Hint / Learning):** Probability DP
- **Complexity:** O(states)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
On an `n x n` chessboard (`1 <= n <= 25`), a knight starts at `(row, column)` (`0 <= row, column < n`) and attempts to make exactly `k` moves (`0 <= k <= 100`).
- Each move chooses one of the 8 standard knight jumps uniformly at random (each with probability `1/8`), even if the move lands off the board.
- The knight stops moving immediately if it lands off the board.

Return the probability that the knight remains on the board after `k` moves.

### Key Observations
- Total move sequences of length `k` is $8^k$ (for `k = 100`, $8^{100} \approx 2 \times 10^{90}$, far too large to count paths with integers or simulate by recursion without memoization).
- Instead of counting paths and dividing by $8^k$ at the end (which overflows `long long` and even `double` for large `k`? Actually `double` handles $8^{100}$, but propagating probabilities directly in `[0.0, 1.0]` avoids all overflow/underflow issues).
- The state at step `t` depends only on `(r, c)` at step `t - 1` (Markov property).

---

## D. Intuition
Let `dp[t][r][c]` be the probability that the knight is at cell `(r, c)` after `t` moves (having never left the board).
- Initially, at `t = 0`: `dp[0][row][column] = 1.0`, and `0.0` everywhere else.
- From any in-bounds cell `(r, c)` with probability `p`, each of its 8 knight moves `(nr, nc)` receives `p / 8.0` if `(nr, nc)` is within `[0, n - 1] x [0, n - 1]`. Moves that land off-board are simply discarded (probability absorbed into the "off-board" state).
- After `k` steps, the probability of still being on the board is $\sum_{r=0}^{n-1} \sum_{c=0}^{n-1} \text{dp}[k][r][c]$.

Because step `t + 1` only depends on step `t`, we only need two `n x n` grids (`curr` and `next`), reducing space from $O(k \cdot n^2)$ to $O(n^2)$.

---

## E. Optimal Approach
1. Initialize `curr[n][n]` with `0.0` and set `curr[row][column] = 1.0`.
2. Repeat `k` times:
   - Allocate `next[n][n]` initialized to `0.0`.
   - For each `(r, c)` where `curr[r][c] > 0.0`:
     - Add `curr[r][c] / 8.0` to `next[nr][nc]` for each of the 8 knight offsets `(dr, dc)` that stays within `[0, n - 1]`.
   - Swap `curr` and `next`.
3. Sum all entries in `curr` and return the total.

### Alternatives / Trade-offs
- **Top-down Memoized DP (`dfs(r, c, rem)`):** Same $O(k \cdot n^2)$ time, but uses $O(k \cdot n^2)$ memo table space plus $O(k)$ recursion stack. Bottom-up rolling 2D DP uses only $O(n^2)$ space.

---

## F. C++ Solution
Uses space-optimized bottom-up 2D probability DP (`curr` and `next` grids of size `n x n`).

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O16_knight_probability_in_chessboard/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(k \cdot n^2)$ — `k` steps, each iterating over `n^2` cells and 8 constant knight moves. For `k <= 100, n <= 25`, at most `100 * 625 * 8 = 500,000` operations.
- **Auxiliary Space Complexity:** $O(n^2)$ — two `n x n` `double` grids.
- **Total Space Complexity:** $O(n^2)$.

---

## H. Dry Run
Let `n = 3, k = 2, row = 0, column = 0`:
- `step = 0`: `curr[0][0] = 1.0`.
- `step = 1`: From `(0, 0)`, only `(1, 2)` and `(2, 1)` are in bounds.
  - `next[1][2] = 1/8 = 0.125`, `next[2][1] = 1/8 = 0.125`.
- `step = 2`:
  - From `(1, 2)` (`0.125`), in-bounds moves are `(0, 0)` and `(2, 0)` -> each gets `0.125 / 8 = 0.015625`.
  - From `(2, 1)` (`0.125`), in-bounds moves are `(0, 0)` and `(0, 2)` -> each gets `0.125 / 8 = 0.015625`.
- Sum of `curr`: `0.015625 * 4 = 0.0625`.

---

## I. Edge Cases
- `k = 0`: Loop runs 0 times, `curr[row][column] = 1.0`, returns `1.0`.
- `n = 1, k >= 1`: All 8 knight moves land off-board -> returns `0.0`.
- `n = 2, k >= 1`: All 8 knight moves from any cell in a `2 x 2` board land off-board -> returns `0.0`.

---

## J. Correctness Explanation
By linearity of expectation / Law of Total Probability, the probability of being at `(nr, nc)` after `t + 1` steps without ever leaving the board is:
$$P_{t+1}(nr, nc) = \sum_{\substack{(r, c) \text{ valid} \\ (nr, nc) \text{ reachable from } (r, c)}} \frac{1}{8} P_t(r, c)$$
Since the events "knight is at `(r, c)` at step `t` and stays on board for `0..t`" are mutually exclusive across all `(r, c)`, summing `P_k(r, c)` over all on-board cells yields the exact probability of staying on the board for `k` moves.

---

## K. Additional Learning Information
- **Key Takeaway:** Propagate probabilities (`double`) directly at each DP transition rather than counting paths and dividing by $8^k$ at the end.
- **Pattern:** P187 · Basic Probability, P151 · Grid DP.
- **Common Mistakes:** Counting valid paths in `int`/`long long` and dividing by `pow(8, k)` (overflows `long long` for `k >= 22`), or forgetting to include `<utility>`/`<array>` for `std::pair`/`std::array` (note: `<utility>` is pulled in by `<vector>` in libstdc++ usually, let's verify compilation with `g++ -std=c++17`).
- **Interview Tips:** Mention why propagating probabilities avoids integer overflow and how rolling 2D arrays reduce space from $O(k n^2)$ to $O(n^2)$.
- **Related Concepts:** Out of Boundary Paths (LC 576), Knight Dialer (LC 935).
