# M11 — Maximal Square

## A. Problem Information
- **ID:** M11 (Num ID: 263)
- **Title:** Maximal Square
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/maximal-square/
- **Topic(s):** Dynamic Programming, Matrix, Array
- **Primary Pattern:** P151 · Grid DP
- **Secondary Patterns:** -
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `dp[i][j] from top/left neighbours; handle obstacles and borders; sometimes iterate in reverse.`
- **What You Learn:** `min(three neighbours) + 1`
- **Complexity:** `O(m*n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an `m x n` binary `matrix` filled with `'0'`s and `'1'`s, find the largest square containing only `'1'`s and return its **area**.

- **Input:** `vector<vector<char>>& matrix` (`'0'` or `'1'`)
- **Output:** `int` — the area (`side * side`) of the largest all-`'1'` square.
- **Constraints:**
  - `1 <= m, n <= 300`
  - `matrix[i][j]` is `'0'` or `'1'`.
- **Key Observations:**
  - The input grid contains `char` (`'0'` / `'1'`), not `int`.
  - We must return the **area** (`maxSide * maxSide`), not the side length.

---

## D. Intuition
Let `dp[i][j]` be the **side length** of the largest square of `'1'`s whose **bottom-right corner** is at cell `(i, j)`.
- If `matrix[i][j] == '0'`, no square can end here, so `dp[i][j] = 0`.
- If `matrix[i][j] == '1'`, a square of side `k` ending at `(i, j)` requires:
  1. A square of side at least `k - 1` ending at `(i - 1, j)` (top),
  2. A square of side at least `k - 1` ending at `(i, j - 1)` (left), and
  3. A square of side at least `k - 1` ending at `(i - 1, j - 1)` (top-left diagonal).
  
Therefore:
$$\text{dp}[i][j] = 1 + \min(\text{dp}[i - 1][j], \text{dp}[i][j - 1], \text{dp}[i - 1][j - 1])$$
The bottleneck among the three neighbors determines how large the square can grow.

---

## E. Optimal Approach
1. Use a 1D array `dp` of size `n + 1` initialized to `0` (the extra `0` at index `0` handles the left border cleanly).
2. Maintain `maxSide = 0`.
3. For each row `i` from `0` to `m - 1`:
   - Initialize `prevDiag = 0` (representing `dp[i - 1][0]`).
   - For `j` from `1` to `n`:
     - Save `temp = dp[j]` (this is `dp[i - 1][j]`, which will become `prevDiag` for `j + 1`).
     - If `matrix[i][j - 1] == '1'`:
       - `dp[j] = min({dp[j], dp[j - 1], prevDiag}) + 1`
       - `maxSide = max(maxSide, dp[j])`
     - Else:
       - `dp[j] = 0` (important! Must reset in 1D DP so stale values from the previous row aren't reused).
     - `prevDiag = temp`
4. Return `maxSide * maxSide`.

---

## F. C++ Solution
Uses a space-optimized `O(n)` 1D `dp` vector with a `prevDiag` variable to track the top-left diagonal state.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(m * n)` — Each cell is visited once with `O(1)` work.
- **Auxiliary Space:** `O(n)` — A 1D vector of size `n + 1` and a few scalar variables.
- **Total Space:** `O(m * n)` including the input matrix.

---

## H. Dry Run
Input:
```
1 0 1 0 0
1 0 1 1 1
1 1 1 1 1
1 0 0 1 0
```
- **Row 0:** `dp = [0, 1, 0, 1, 0, 0]`, `maxSide = 1`
- **Row 1:** `dp = [0, 1, 0, 1, 1, 1]`, `maxSide = 1`
- **Row 2:**
  - `j=1 ('1')`: `min(1, 0, 0) + 1 = 1`
  - `j=2 ('1')`: `min(0, 1, 1) + 1 = 1`
  - `j=3 ('1')`: `min(1, 1, 0) + 1 = 1`
  - `j=4 ('1')`: `min(1, 1, 1) + 1 = 2` -> `maxSide = 2`
  - `j=5 ('1')`: `min(1, 2, 1) + 1 = 2`
- **Row 3:** `dp = [0, 1, 0, 0, 1, 0]`, `maxSide = 2`
- **Result:** `2 * 2 = 4`.

---

## I. Edge Cases
- **All `'0'`s**: `maxSide` remains `0`, returns `0`.
- **Single cell `[['1']]` or `[['0']]`**: Returns `1` or `0` respectively.
- **1D matrix** (`1 x n` or `m x 1`): Largest square can have side at most `1`; returns `1` if any `'1'` exists, else `0`.

---

## J. Correctness Explanation
Suppose `dp[i - 1][j] >= k`, `dp[i][j - 1] >= k`, and `dp[i - 1][j - 1] >= k`, and `matrix[i][j] == '1'`. Then:
- Every cell in the `(k + 1) x (k + 1)` square ending at `(i, j)` is covered by at least one of those three `k x k` squares, except `(i, j)` itself, which is `'1'`.
- Conversely, if a `(k + 1) x (k + 1)` square of `'1'`s ends at `(i, j)`, removing its bottom row/rightmost col/etc. leaves three `k x k` squares of `'1'`s ending at `(i - 1, j)`, `(i, j - 1)`, and `(i - 1, j - 1)`, so all three must be `>= k`.
Thus `dp[i][j] = 1 + min(top, left, diag)` is both necessary and sufficient.

---

## K. Additional Learning Information
- **Key Takeaway:** Square-counting/sizing DP on grids uses `min(top, left, top-left) + 1`, unlike path DP which only uses `top` and `left`.
- **Pattern:** `P151 · Grid DP`
- **Common Mistakes:**
  - Forgetting to reset `dp[j] = 0` when `matrix[i][j - 1] == '0'` in the 1D space-optimized version.
  - Returning `maxSide` instead of `maxSide * maxSide`.
  - Comparing against `'1'` vs integer `1`.
- **Interview Tips:** Mention `prevDiag` explicitly when optimizing from 2D `O(m * n)` to 1D `O(n)` space.
- **Related Concepts:** Count Square Submatrices with All Ones (sum of `dp[i][j]`), Maximal Rectangle (monotonic stack).
