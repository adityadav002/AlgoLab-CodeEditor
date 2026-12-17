# M07: Unique Paths

## A. Problem Information
- **ID:** M07 (No. 259)
- **Title:** Unique Paths
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/unique-paths/
- **Topic(s):** Dynamic Programming, Math, Combinatorics
- **Pattern:** P151 · Grid DP
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `dp[i][j]` from top/left neighbours; handle obstacles and borders; sometimes iterate in reverse.
- **What You Learn:** Grid recurrence
- **Complexity:** `O(m*n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
A robot is located at the top-left corner `(0, 0)` of an `m x n` grid. It can only move either **down** or **right** at any point in time. Return the number of possible unique paths to reach the bottom-right corner `(m - 1, n - 1)`.

- **Input:** `int m, int n`
- **Output:** `int` — number of unique paths.
- **Constraints:**
  - `1 <= m, n <= 100`
  - Answer is guaranteed to be `<= 2 * 10^9`.
- **Key Observations:**
  1. Every cell in the first row (`i == 0`) or first column (`j == 0`) has exactly `1` way to be reached.
  2. Any other cell `(i, j)` can only be entered from `(i - 1, j)` (top) or `(i, j - 1)` (left), so `dp[i][j] = dp[i - 1][j] + dp[i][j - 1]`.
  3. Since `dp[i][j]` only depends on the current row's left cell and the previous row's same column, we can compress the 2D table to a 1D array of size `min(m, n)`.

---

## D. Intuition
To reach `(i, j)`, the robot's last move was either down from `(i - 1, j)` or right from `(i, j - 1)`. Summing the paths to those two cells gives the paths to `(i, j)`. When updating a 1D row left-to-right, `dp[j]` before the update holds `dp[i - 1][j]` (top) and `dp[j - 1]` already holds `dp[i][j - 1]` (left).

---

## E. Optimal Approach
1. **Grid DP (Space-Optimized):**
   - Swap `m` and `n` if `m < n` so the DP array has length `min(m, n)`.
   - Initialize `vector<int> dp(n, 1)` (represents row `0`, where every cell has `1` path).
   - For each row `i` from `1` to `m - 1`:
     - For each column `j` from `1` to `n - 1`:
       - `dp[j] += dp[j - 1]` (column `0` stays `1`).
   - Return `dp[n - 1]`.

**Alternative (Combinatorics in `O(min(m, n))` time, `O(1)` space):**
Any valid path takes exactly `m - 1` down moves and `n - 1` right moves, for a total of `m + n - 2` moves. The number of paths is `C(m + n - 2, min(m - 1, n - 1))`, computable iteratively using `long long` multiplication/division. Grid DP is highlighted here because it generalizes directly to grids with obstacles (M08) and path costs.

---

## F. C++ Solution
1D space-optimized Grid DP in `O(m * n)` time and `O(min(m, n))` space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M07_unique_paths/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(m * n)` — nested loops over `(m - 1) * (n - 1)` cells.
- **Auxiliary Space:** `O(min(m, n))` — single 1D array of size `min(m, n)`.
- **Total Space:** `O(min(m, n))`.

---

## H. Dry Run
For `m = 3, n = 3`:
- Initial `dp = [1, 1, 1]` (row `0`).
- `i = 1`:
  - `j = 1`: `dp[1] = 1 + 1 = 2`
  - `j = 2`: `dp[2] = 1 + 2 = 3` -> `dp = [1, 2, 3]`
- `i = 2`:
  - `j = 1`: `dp[1] = 2 + 1 = 3`
  - `j = 2`: `dp[2] = 3 + 3 = 6` -> `dp = [1, 3, 6]`
- Return `6`.

---

## I. Edge Cases
1. **`m = 1` or `n = 1`:** Loop over `i` or `j` does not execute; returns `1`.
2. **`m = 1, n = 1`:** Returns `1`.
3. **Asymmetric grid (e.g., `m = 2, n = 100`):** Swapping ensures `dp` has size `2` instead of `100`.

---

## J. Correctness Explanation
By induction on `(i, j)`:
- Base case: `dp[0][j] = 1` and `dp[i][0] = 1` since there is only one straight path along the top/left border.
- Inductive step: For `i, j >= 1`, paths to `(i, j)` partition into those arriving from `(i - 1, j)` and those arriving from `(i, j - 1)`. Because `dp[j]` holds `dp[i - 1][j]` before update and `dp[j - 1]` already holds `dp[i][j - 1]`, `dp[j] += dp[j - 1]` computes `dp[i][j]` exactly.

---

## K. Additional Learning Information
- **Key Takeaway:** 2D Grid DP `dp[i][j] = dp[i-1][j] + dp[i][j-1]` compresses to a 1D rolling row `dp[j] += dp[j-1]`.
- **Pattern:** Grid DP (Top + Left).
- **Common Mistakes:**
  - Computing `C(m+n-2, m-1)` with naive factorials (overflows `long long` for `m+n-2 > 20`).
  - Forgetting that `1 x 1` grid has `1` path, not `0`.
- **Interview Tips:** Present the 2D DP recurrence, optimize it to 1D `O(min(m, n))` space, and mention the `O(min(m, n))` combinatorics formula as a follow-up.
- **Related Concepts:** Unique Paths II (M08), Minimum Path Sum, Pascal's Triangle.
