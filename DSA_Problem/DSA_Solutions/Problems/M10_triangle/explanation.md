# M10 — Triangle

## A. Problem Information
- **ID:** M10 (Num ID: 262)
- **Title:** Triangle
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/triangle/
- **Topic(s):** Dynamic Programming, Array
- **Primary Pattern:** P151 · Grid DP
- **Secondary Patterns:** -
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `dp[i][j] from top/left neighbours; handle obstacles and borders; sometimes iterate in reverse.`
- **What You Learn:** `Bottom-up in O(n) space`
- **Complexity:** `O(m*n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a `triangle` array (a list of rows where row `i` has `i + 1` elements), return the minimum path sum from top to bottom.

- **Allowed moves:** From index `j` on row `i`, you may move to either index `j` or index `j + 1` on row `i + 1`.
- **Input:** `vector<vector<int>>& triangle`
- **Output:** `int` representing the minimum path sum from row `0` to row `n - 1`.
- **Constraints:**
  - `1 <= triangle.length <= 200`
  - `triangle[0].length == 1`
  - `triangle[i].length == triangle[i - 1].length + 1`
  - `-10^4 <= triangle[i][j] <= 10^4`
- **Key Observations:**
  - Values can be negative, so greedy choices fail and we cannot prune paths early.
  - Working **bottom-up** (from the last row up to row `0`) eliminates all boundary checks: every element `(i, j)` for `i < n - 1` is guaranteed to have both children `(i + 1, j)` and `(i + 1, j + 1)`.
  - At the end, `dp[0]` directly holds the answer without needing a final `min_element` scan.

---

## D. Intuition
If we define `dp[i][j]` as the minimum path sum starting at `(i, j)` and ending at the bottom row, then:
$$\text{dp}[i][j] = \text{triangle}[i][j] + \min(\text{dp}[i + 1][j], \text{dp}[i + 1][j + 1])$$
Notice that computing row `i` only depends on row `i + 1`, and specifically `dp[i][j]` uses `dp[i + 1][j]` and `dp[i + 1][j + 1]`. If we store a single 1D array `dp` of size `n` (initialized to the bottom row) and iterate `j` from `0` to `i` (left to right), `dp[j]` and `dp[j + 1]` still hold the values from row `i + 1` when we compute the new `dp[j]`.

---

## E. Optimal Approach
1. Let `n = triangle.size()`.
2. Initialize `dp` as a copy of the last row: `vector<int> dp = triangle.back();` (size `n`).
3. Loop `i` from `n - 2` down to `0`:
   - Loop `j` from `0` to `i`:
     - `dp[j] = triangle[i][j] + min(dp[j], dp[j + 1]);`
4. Return `dp[0]`.

**Why Bottom-Up is cleaner than Top-Down:**
- Top-down 1D DP requires iterating `j` in reverse (`i` down to `0`) and handling left/right borders (`j == 0` and `j == i`), plus taking the minimum over the entire last row at the end.
- Bottom-up 1D DP has zero boundary conditions and returns `dp[0]` directly.

---

## F. C++ Solution
The solution initializes a 1D `dp` vector with the bottom row and folds upward row by row.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n^2)` — There are $1 + 2 + \dots + n = \frac{n(n+1)}{2}$ elements in the triangle, and each is processed in `O(1)` time.
- **Auxiliary Space:** `O(n)` — Only a 1D `dp` vector of size `n` (the number of rows) is used.
- **Total Space:** `O(n^2)` including the input triangle.

---

## H. Dry Run
Input:
```
triangle = [
     [2],
    [3, 4],
   [6, 5, 7],
  [4, 1, 8, 3]
]
```
1. **Init (`i = 3`):** `dp = [4, 1, 8, 3]`
2. **`i = 2` (`[6, 5, 7]`):**
   - `j = 0`: `6 + min(4, 1) = 7`
   - `j = 1`: `5 + min(1, 8) = 6`
   - `j = 2`: `7 + min(8, 3) = 10`
   - `dp` prefix `[0..2]` is `[7, 6, 10]`
3. **`i = 1` (`[3, 4]`):**
   - `j = 0`: `3 + min(7, 6) = 9`
   - `j = 1`: `4 + min(6, 10) = 10`
   - `dp` prefix `[0..1]` is `[9, 10]`
4. **`i = 0` (`[2]`):**
   - `j = 0`: `2 + min(9, 10) = 11`
5. **Result:** `dp[0] = 11` (Path: `2 -> 3 -> 5 -> 1`).

---

## I. Edge Cases
- **Single-row triangle** (`[[ -10 ]]`): Loop `i = n - 2` (`-1`) does not run; returns `-10`.
- **Negative numbers**: Handled naturally since `min` compares negative sums accurately and max magnitude `200 * 10^4 = 2 * 10^6` fits in `int`.

---

## J. Correctness Explanation
- **Invariant:** After processing row `i`, `dp[j]` (for `0 <= j <= i`) equals the minimum path sum from `(i, j)` to any element in the bottom row `n - 1`.
- **Base Case:** For `i = n - 1`, `dp[j] = triangle[n - 1][j]`, which is trivially the minimum path sum from `(n - 1, j)` to the bottom row.
- **Inductive Step:** When computing `dp[j]` for row `i`, `dp[j]` has not yet been overwritten (so it holds row `i + 1, col j`), and `dp[j + 1]` has not yet been overwritten (so it holds row `i + 1, col j + 1`). Thus `triangle[i][j] + min(dp[j], dp[j + 1])` correctly computes the minimum path sum from `(i, j)` to the bottom.

---

## K. Additional Learning Information
- **Key Takeaway:** Always consider **bottom-up** DP on triangular/pyramidal structures—it removes border special cases and avoids a final scan for the minimum.
- **Pattern:** `P151 · Grid DP`
- **Common Mistakes:**
  - Using top-down 1D DP and iterating `j` left-to-right, which overwrites `dp[j - 1]` before it is used.
  - Using a greedy approach (picking the smaller of the two children at each step), which fails when a larger initial step leads to much smaller values later.
- **Interview Tips:** Highlight why `O(n)` space works without mutating the input `triangle`.
- **Related Concepts:** Minimum Path Sum, Minimum Falling Path Sum, Pascal's Triangle.
