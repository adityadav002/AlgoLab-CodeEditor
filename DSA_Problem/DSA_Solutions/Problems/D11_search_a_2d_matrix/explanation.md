# D11 · Search a 2D Matrix

## A. Problem Information
- **ID:** D11
- **Title:** Search a 2D Matrix
- **Platform:** LeetCode (Problem 74)
- **URL:** https://leetcode.com/problems/search-a-2d-matrix/
- **Topic(s):** Binary Search, Matrix
- **Pattern:** P46 · Matrix Binary Search
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Flatten the index (row=mid//cols, col=mid%cols) or walk the staircase from a corner.
- **What You Learn (Hint / Learning):** Flatten the index
- **Complexity:** O(log mn) / O(m+n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an $m \times n$ integer matrix where:
  1. Each row is sorted in non-decreasing order.
  2. The first integer of each row is greater than the last integer of the previous row.
  Determine whether `target` exists in `matrix`.
- **Input / Output:**
  - Input: `vector<vector<int>>& matrix`, `int target`.
  - Output: `bool` (`true` if found, `false` otherwise).
- **Constraints:**
  - $1 \le m, n \le 100$
  - $-10^4 \le \text{matrix}[i][j], \text{target} \le 10^4$
- **Key Observations:**
  - Concatenating all rows from top to bottom yields a single globally sorted 1D array of length $m \cdot n$.

## D. Intuition
Since the entire matrix behaves like a single sorted 1D array of size $m \times n$, we don't need two separate binary searches or an $O(m + n)$ staircase walk. We can binary search over the virtual 1D index range `[0, m * n - 1]` and map each 1D index `mid` back to 2D coordinates `(mid / n, mid % n)`.

## E. Optimal Approach
1. Let `m = matrix.size()`, `n = matrix[0].size()`.
2. Initialize `lo = 0`, `hi = m * n - 1`.
3. While `lo <= hi`:
   - `mid = lo + (hi - lo) / 2`.
   - `val = matrix[mid / n][mid % n]`.
   - If `val == target`, return `true`.
   - If `val < target`, set `lo = mid + 1`.
   - Else, set `hi = mid - 1`.
4. Return `false`.

**Alternatives / Trade-offs:**
- Two-pass binary search (first on column 0 to find the row, then on that row) has the same $O(\log m + \log n) = O(\log(mn))$ time complexity, but index flattening is simpler and has one loop.
- Staircase search from top-right takes $O(m + n)$, which is slower than $O(\log(mn))$.

## F. C++ Solution
The solution implements virtual 1D binary search in `Solution::searchMatrix` using `<vector>`.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D11_search_a_2d_matrix/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(\log(mn))$, as standard binary search runs over $m \cdot n$ elements.
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(mn)$ for the input matrix.

## H. Dry Run
Input: `matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]]`, `target = 3` ($m = 3, n = 4$)
1. `lo = 0, hi = 11`. `mid = 5` $\implies$ `(1, 1)` $\implies$ `11 > 3` $\implies$ `hi = 4`.
2. `lo = 0, hi = 4`. `mid = 2` $\implies$ `(0, 2)` $\implies$ `5 > 3` $\implies$ `hi = 1`.
3. `lo = 0, hi = 1`. `mid = 0` $\implies$ `(0, 0)` $\implies$ `1 < 3` $\implies$ `lo = 1`.
4. `lo = 1, hi = 1`. `mid = 1` $\implies$ `(0, 1)` $\implies$ `3 == 3` $\implies$ return `true`.

## I. Edge Cases
- **$1 \times 1$ matrix:** `lo = 0, hi = 0`, checks `matrix[0][0]`.
- **Target smaller than `matrix[0][0]` or larger than `matrix[m-1][n-1]`:** Loop terminates and returns `false`.
- **Single row or single column matrix:** `mid / n` and `mid % n` still map cleanly without special cases.

## J. Correctness Explanation
The mapping $f(k) = (k / n, k \bmod n)$ is a bijection between $[0, mn - 1]$ and $\{0, \dots, m-1\} \times \{0, \dots, n-1\}$ in row-major order. Because every row is sorted and each row's minimum exceeds the previous row's maximum, `matrix[f(k)]` is non-decreasing in $k$, preserving the binary search invariant that `target` (if present) always lies in `[lo, hi]`.

## K. Additional Learning Information
- **Key Takeaway:** Row-major sorted matrices flatten directly to 1D binary search via `row = idx / cols` and `col = idx % cols`.
- **Pattern:** `P46 · Matrix Binary Search`.
- **Common Mistakes:** Dividing/modulo by `m` (number of rows) instead of `n` (number of columns), or `m * n` overflowing `int` on huge matrices (here $m, n \le 100$, so `m * n <= 10^4`).
- **Interview Tips:** Contrast this problem with Search a 2D Matrix II (D12), where row-major flattening no longer holds.
- **Related Concepts:** 2D-to-1D coordinate mapping, Search a 2D Matrix II.
