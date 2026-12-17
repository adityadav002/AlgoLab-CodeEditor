# M09 — Minimum Path Sum

## A. Problem Information
- **ID:** M09 (Num ID: 261)
- **Title:** Minimum Path Sum
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/minimum-path-sum/
- **Topic(s):** Dynamic Programming, Array, Matrix
- **Primary Pattern:** P151 · Grid DP
- **Secondary Patterns:** -
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `dp[i][j] from top/left neighbours; handle obstacles and borders; sometimes iterate in reverse.`
- **What You Learn:** `Min transitions`
- **Complexity:** `O(m*n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an `m x n` grid filled with non-negative numbers, find a path from the top-left cell `(0, 0)` to the bottom-right cell `(m - 1, n - 1)` which minimizes the sum of all numbers along its path.

- **Allowed moves:** You can only move either **down** or **right** at any point in time.
- **Input:** `vector<vector<int>>& grid` of size `m x n`.
- **Output:** `int` representing the minimum possible path sum.
- **Constraints:**
  - `1 <= m, n <= 200`
  - `0 <= grid[i][j] <= 200`
- **Key Observations:**
  - Because you can only move down or right, the grid forms a Directed Acyclic Graph (DAG). Every cell `(i, j)` can only be entered from `(i - 1, j)` (top) or `(i, j - 1)` (left).
  - The maximum possible path sum is `(200 + 200 - 1) * 200 = 79,800`, which easily fits in a standard 32-bit signed `int`.

---

## D. Intuition
To reach cell `(i, j)` with the minimum possible sum, we must have arrived from either `(i - 1, j)` or `(i, j - 1)` via their respective minimum-sum paths. This gives the optimal substructure:
$$\text{dp}[i][j] = \text{grid}[i][j] + \min(\text{dp}[i - 1][j], \text{dp}[i][j - 1])$$
Notice that computing row `i` only requires values from row `i - 1` and the already-computed left neighbor in row `i`. Therefore, we can compress the 2D DP table into a single 1D array of size `n` and update it in-place from left to right.

---

## E. Optimal Approach
1. Let `m = grid.size()` and `n = grid[0].size()`.
2. Create a 1D array `dp` of size `n`, representing the minimum path sums for the current row.
3. Initialize the first row (`i = 0`):
   - `dp[0] = grid[0][0]`
   - For `j = 1` to `n - 1`: `dp[j] = dp[j - 1] + grid[0][j]` (can only come from the left).
4. For each subsequent row `i = 1` to `m - 1`:
   - Update column `0`: `dp[0] += grid[i][0]` (can only come from above).
   - For `j = 1` to `n - 1`:
     - Before updating `dp[j]`, `dp[j]` holds the value from row `i - 1` (top neighbor), while `dp[j - 1]` already holds the updated value for row `i` (left neighbor).
     - Set `dp[j] = min(dp[j], dp[j - 1]) + grid[i][j]`.
5. Return `dp[n - 1]`.

**Trade-offs:**
- Modifying `grid` in-place achieves `O(1)` auxiliary space, but mutating input is often discouraged in clean/concurrent code. Using a 1D `dp` array preserves the input while keeping space at `O(n)`.

---

## F. C++ Solution
The implementation uses a single `O(n)` 1D `dp` vector and iterates row-by-row from left to right.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(m * n)` — Each cell in the `m x n` grid is visited and processed in `O(1)` time.
- **Auxiliary Space:** `O(n)` — Only a 1D `dp` array of length `n` is allocated.
- **Total Space:** `O(m * n + n) = O(m * n)` including the input grid.

---

## H. Dry Run
Input:
```
grid = [
  [1, 3, 1],
  [1, 5, 1],
  [4, 2, 1]
]
```
1. **Row 0 initialization:**
   - `dp[0] = 1`
   - `dp[1] = 1 + 3 = 4`
   - `dp[2] = 4 + 1 = 5`
   - `dp = [1, 4, 5]`
2. **Row 1 (`[1, 5, 1]`):**
   - `j = 0`: `dp[0] = 1 + 1 = 2`
   - `j = 1`: `dp[1] = min(4, 2) + 5 = 7`
   - `j = 2`: `dp[2] = min(5, 7) + 1 = 6`
   - `dp = [2, 7, 6]`
3. **Row 2 (`[4, 2, 1]`):**
   - `j = 0`: `dp[0] = 2 + 4 = 6`
   - `j = 1`: `dp[1] = min(7, 6) + 2 = 8`
   - `j = 2`: `dp[2] = min(6, 8) + 1 = 7`
   - `dp = [6, 8, 7]`
4. **Result:** `dp[2] = 7` (Path: `1 -> 3 -> 1 -> 1 -> 1`).

---

## I. Edge Cases
- **1x1 grid** (`[[5]]`): First row loop `j = 1..0` and row loop `i = 1..0` do not execute; returns `5`.
- **Single row** (`1 x n`): Only the first row prefix sum runs; returns sum of all elements.
- **Single column** (`m x 1`): Only `dp[0] += grid[i][0]` runs per row; returns sum of all elements.
- **All zeros**: Returns `0`.

---

## J. Correctness Explanation
- **Invariant:** After processing row `i` up to column `j`, `dp[k]` for `k <= j` stores the minimum path sum from `(0, 0)` to `(i, k)`, and `dp[k]` for `k > j` stores the minimum path sum from `(0, 0)` to `(i - 1, k)`.
- **Base Case:** After row `0`, `dp[k]` is the sum of `grid[0][0..k]`, which is the unique (and thus minimum) path to `(0, k)`.
- **Inductive Step:** For `(i, j)` with `i > 0, j > 0`, the only valid predecessors are `(i - 1, j)` (stored in `dp[j]`) and `(i, j - 1)` (stored in `dp[j - 1]`). Taking `min(dp[j], dp[j - 1]) + grid[i][j]` maintains the invariant.

---

## K. Additional Learning Information
- **Key Takeaway:** Grid DP problems where transitions only depend on `(i-1, j)` and `(i, j-1)` can always be space-optimized from `O(m * n)` to `O(n)` (or `O(min(m, n))`).
- **Pattern:** `P151 · Grid DP` — path optimization on a 2D matrix.
- **Common Mistakes:**
  - Forgetting to handle the first row and first column boundary conditions separately.
  - Iterating right-to-left when updating `dp[j]` (which would break the `dp[j - 1]` dependency).
- **Interview Tips:** Mention both the `O(m * n)` 2D table, the `O(n)` 1D optimization, and why `O(1)` in-place mutation is possible if mutating input is permitted.
- **Related Concepts:** Unique Paths, Unique Paths II (with obstacles), Minimum Falling Path Sum.
