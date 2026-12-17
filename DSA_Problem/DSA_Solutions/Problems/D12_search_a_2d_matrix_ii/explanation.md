# D12 · Search a 2D Matrix II

## A. Problem Information
- **ID:** D12
- **Title:** Search a 2D Matrix II
- **Platform:** LeetCode (Problem 240)
- **URL:** https://leetcode.com/problems/search-a-2d-matrix-ii/
- **Topic(s):** Binary Search, Matrix, Two Pointers
- **Pattern:** P46 · Matrix Binary Search
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Flatten the index (row=mid//cols, col=mid%cols) or walk the staircase from a corner.
- **What You Learn (Hint / Learning):** Staircase walk
- **Complexity:** O(log mn) / O(m+n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Search for `target` in an $m \times n$ integer matrix where:
  1. Integers in each row are sorted in ascending order from left to right.
  2. Integers in each column are sorted in ascending order from top to bottom.
- **Input / Output:**
  - Input: `vector<vector<int>>& matrix`, `int target`.
  - Output: `bool` (`true` if found, `false` otherwise).
- **Constraints:**
  - $1 \le m, n \le 300$
  - $-10^9 \le \text{matrix}[i][j], \text{target} \le 10^9$
- **Key Observations:**
  - Unlike D11, the first element of row $i+1$ is NOT necessarily greater than the last element of row $i$, so we cannot flatten the matrix into a sorted 1D array.
  - At the **top-right** corner `(0, n - 1)` (or bottom-left `(m - 1, 0)`), one direction strictly decreases values (left) and the other strictly increases values (down).

## D. Intuition
Starting at `(0, n - 1)`:
- Everything to the left in row `r` is $\le \text{matrix}[r][c]$.
- Everything below in column `c` is $\ge \text{matrix}[r][c]$.

If `matrix[r][c] > target`, then every element below `(r, c)` in column `c` is also $> \text{target}$, so we can safely eliminate the entire column `c` by moving left (`c--`).
If `matrix[r][c] < target`, then every element to the left of `(r, c)` in row `r` is also $< \text{target}$, so we can safely eliminate the entire row `r` by moving down (`r++`).

## E. Optimal Approach
1. Initialize `r = 0`, `c = n - 1`.
2. While `r < m` and `c >= 0`:
   - If `matrix[r][c] == target`, return `true`.
   - If `matrix[r][c] > target`, decrement `c`.
   - Else (`matrix[r][c] < target`), increment `r`.
3. Return `false`.

**Alternatives / Trade-offs:**
- Binary searching every row takes $O(m \log n)$ time, which can be slightly better when $m \ll n$ (or vice versa), whereas the staircase walk is $O(m + n)$ and optimal in the general case.

## F. C++ Solution
The solution implements the top-right staircase walk in `Solution::searchMatrix` using `<vector>`.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D12_search_a_2d_matrix_ii/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(m + n)$, because each step either increments `r` (at most $m$ times) or decrements `c` (at most $n$ times).
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(mn)$ for the input matrix.

## H. Dry Run
Input: `matrix = [[1,4,7,11],[2,5,8,12],[3,6,9,16]]`, `target = 5` ($m = 3, n = 4$)
1. `(0, 3)`: `11 > 5` $\implies$ `c = 2`.
2. `(0, 2)`: `7 > 5` $\implies$ `c = 1`.
3. `(0, 1)`: `4 < 5` $\implies$ `r = 1`.
4. `(1, 1)`: `5 == 5` $\implies$ return `true`.

## I. Edge Cases
- **$1 \times 1$ matrix:** Checks `(0, 0)` and returns immediately.
- **Target outside `[matrix[0][0], matrix[m-1][n-1]]`:** Walks off the left or bottom edge in at most $m + n$ steps and returns `false`.

## J. Correctness Explanation
- **Invariant:** At step `(r, c)`, `target` (if present in `matrix`) must lie within the remaining submatrix `[r..m-1][0..c]`.
  - Initially `(0, n - 1)` covers the entire matrix.
  - When `matrix[r][c] > target`, column `c` in rows `r..m-1` has minimum `matrix[r][c] > target`, so eliminating column `c` preserves the invariant.
  - When `matrix[r][c] < target`, row `r` in columns `0..c` has maximum `matrix[r][c] < target`, so eliminating row `r` preserves the invariant.
- When `r == m` or `c < 0`, the remaining submatrix is empty, proving `target` is absent.

## K. Additional Learning Information
- **Key Takeaway:** Starting from a "saddle" corner (top-right or bottom-left) turns a 2D sorted matrix into a linear $O(m + n)$ elimination walk.
- **Pattern:** `P46 · Matrix Binary Search` (Staircase Walk).
- **Common Mistakes:** Starting at top-left `(0, 0)` or bottom-right `(m - 1, n - 1)`, where both directions increase or both decrease, making elimination ambiguous.
- **Interview Tips:** Mention that you can also use this staircase idea to count elements $\le x$ in a sorted matrix in $O(m + n)$ time (used in D18).
- **Related Concepts:** Kth Smallest Element in a Sorted Matrix (D18), Search a 2D Matrix (D11).
