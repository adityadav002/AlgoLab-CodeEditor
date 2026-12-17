# M08: Unique Paths II

## A. Problem Information
- **ID:** M08 (No. 260)
- **Title:** Unique Paths II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/unique-paths-ii/
- **Topic(s):** Dynamic Programming, Array, Matrix
- **Pattern:** P151 · Grid DP
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `dp[i][j]` from top/left neighbours; handle obstacles and borders; sometimes iterate in reverse.
- **What You Learn:** Obstacles
- **Complexity:** `O(m*n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
An `m x n` grid `obstacleGrid` has `0` for empty space and `1` for an obstacle. A robot starts at `(0, 0)` and can only move **down** or **right** to reach `(m - 1, n - 1)`. The robot cannot step onto any obstacle cell. Return the number of unique paths.

- **Input:** `vector<vector<int>>& obstacleGrid`
- **Output:** `int` — number of unique obstacle-free paths.
- **Constraints:**
  - `1 <= m, n <= 100`
  - `obstacleGrid[i][j]` is `0` or `1`.
  - Testcases are generated so the answer is `<= 2 * 10^9`.
- **Key Observations:**
  1. If `obstacleGrid[i][j] == 1`, there are `0` paths through `(i, j)`, so `dp[i][j] = 0`.
  2. Unlike Unique Paths (M07), the first row and first column are NOT guaranteed to be all `1`s: once an obstacle appears in row `0` or column `0`, all cells beyond it in that border row/column have `0` paths.
  3. If the start `(0, 0)` or destination `(m - 1, n - 1)` is an obstacle, the answer is immediately `0`.

---

## D. Intuition
Using a 1D rolling row `dp[0..n-1]`:
- Initialize `dp[0] = 1` and all other `dp[j] = 0`.
- As we scan each row `i` from `0` to `m - 1` and column `j` from `0` to `n - 1`:
  - If `obstacleGrid[i][j] == 1`, set `dp[j] = 0` (blocked!).
  - Otherwise, if `j > 0`, add `dp[j - 1]` (left neighbor) to `dp[j]` (which already holds the top neighbor `dp[i - 1][j]`, or `0` for `i == 0`).
  - For `j == 0` and no obstacle, `dp[0]` naturally retains its value from the previous row (`1` until the first obstacle in column `0`, then `0` forever after).

---

## E. Optimal Approach
1. If `obstacleGrid[0][0] == 1` or `obstacleGrid[m - 1][n - 1] == 1`, return `0`.
2. Create `vector<long long> dp(n, 0)` with `dp[0] = 1`. (`long long` prevents any intermediate overflow on unreachable or large subgrids, though final answer fits in `int`.)
3. For `i = 0..m-1`:
   - For `j = 0..n-1`:
     - If `obstacleGrid[i][j] == 1`, set `dp[j] = 0`.
     - Else if `j > 0`, `dp[j] += dp[j - 1]`.
4. Return `static_cast<int>(dp[n - 1])`.

---

## F. C++ Solution
1D space-optimized Grid DP handling obstacles and borders uniformly in a single nested loop.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M08_unique_paths_ii/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(m * n)` — visits each cell once.
- **Auxiliary Space:** `O(n)` — 1D array of size `n` (number of columns).
- **Total Space:** `O(m * n)` including input grid, `O(n)` extra.

---

## H. Dry Run
For `obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]`:
- Initial: `dp = [1, 0, 0]`.
- `i = 0`:
  - `j = 0`: `dp[0] = 1`
  - `j = 1`: `dp[1] += 1` -> `1`
  - `j = 2`: `dp[2] += 1` -> `1`  (`dp = [1, 1, 1]`)
- `i = 1`:
  - `j = 0`: `dp[0] = 1`
  - `j = 1` (obstacle): `dp[1] = 0`
  - `j = 2`: `dp[2] += 0` -> `1`  (`dp = [1, 0, 1]`)
- `i = 2`:
  - `j = 0`: `dp[0] = 1`
  - `j = 1`: `dp[1] += 1` -> `1`
  - `j = 2`: `dp[2] += 1` -> `2`  (`dp = [1, 1, 2]`)
- Return `2`.

---

## I. Edge Cases
1. **Start cell `(0, 0)` is an obstacle (`[[1]]` or `[[1, 0]]`):** Immediately returns `0`.
2. **Destination cell `(m - 1, n - 1)` is an obstacle:** Immediately returns `0`.
3. **Obstacle in first row or first column:** `dp[j]` becomes `0` and all subsequent cells in that border row/column receive `0`.
4. **Completely blocked path (no valid route):** Returns `0`.

---

## J. Correctness Explanation
**Invariant:** After processing `(i, j)` in row-major order, `dp[j]` equals the exact number of valid paths from `(0, 0)` to `(i, j)`:
- If `(i, j)` is an obstacle, `dp[j]` is set to `0`.
- Otherwise, `dp[j]` previously held `dp[i - 1][j]` (for `i > 0`, or `0` for `i == 0`, except `dp[0] = 1` at `(0, 0)`), and `dp[j - 1]` holds `dp[i][j - 1]`. Thus `dp[j] += dp[j - 1]` yields `dp[i - 1][j] + dp[i][j - 1]`.

---

## K. Additional Learning Information
- **Key Takeaway:** In 1D Grid DP with obstacles, resetting `dp[j] = 0` on an obstacle automatically handles both interior cells and border propagation.
- **Pattern:** Grid DP with Obstacles.
- **Common Mistakes:**
  - Initializing the entire first row/column of `dp` to `1` without stopping at obstacles.
  - Forgetting to check `obstacleGrid[0][0] == 1`.
  - Modifying `obstacleGrid` in-place when it might be undesirable or using `int` where intermediate sums on large grids could overflow.
- **Interview Tips:** Show how the 1D `dp` initialization `[1, 0, 0, ...]` handles row `0` and column `0` cleanly without separate border loops.
- **Related Concepts:** Unique Paths (M07), Unique Paths III (Backtracking), Minimum Path Sum.
