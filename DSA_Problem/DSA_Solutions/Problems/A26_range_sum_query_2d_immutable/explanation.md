# A26: Range Sum Query 2D - Immutable

## A. Problem Information
- **ID:** A26
- **Title:** Range Sum Query 2D - Immutable
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/range-sum-query-2d-immutable/
- **Topic(s):** Arrays and Hashing, Matrix, Prefix Sum, Design
- **Pattern:** P11 · 2D Prefix Sum
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `S(r,c)=a+S(r-1,c)+S(r,c-1)-S(r-1,c-1);` answer queries by inclusion-exclusion. Pad with a zero row/column.
- **What You Learn (Hint / Learning):** Inclusion-exclusion
- **Complexity:** `O(mn) build, O(1) query`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Design a data structure `NumMatrix` initialized with a 2D integer matrix `matrix` that answers multiple `sumRegion(row1, col1, row2, col2)` queries returning the sum of elements inside the axis-aligned rectangle from `(row1, col1)` (top-left) to `(row2, col2)` (bottom-right), inclusive.

- **Input:** `matrix` (`1 <= m, n <= 200`, `-10^4 <= matrix[i][j] <= 10^4`), up to $10^4$ calls to `sumRegion`.
- **Output:** `int` sum for each `sumRegion` call.
- **Key Observations:**
  - Computing each query by looping over the submatrix would take $O(mn)$ per query, which is $O(q \cdot mn)$ overall.
  - Precomputing a 2D prefix sum table where `pref[r][c]` stores the sum of the rectangle `[0..r-1] x [0..c-1]` allows answering any rectangle query in $O(1)$ time.
  - Padding `pref` with an extra zero row `0` and zero column `0` eliminates all boundary `if (row1 > 0)` / `if (col1 > 0)` checks.

---

## D. Intuition
By inclusion-exclusion, the sum of `[0..r-1] x [0..c-1]` equals the current cell `matrix[r-1][c-1]`, plus the rectangle above it (`pref[r-1][c]`), plus the rectangle to its left (`pref[r][c-1]`), minus the overlapping top-left rectangle (`pref[r-1][c-1]`) that was counted twice.
Similarly, any arbitrary rectangle `[row1..row2] x [col1..col2]` is the large rectangle `[0..row2] x [0..col2]` minus the strip above `row1`, minus the strip left of `col1`, plus the top-left corner `[0..row1-1] x [0..col1-1]` that was subtracted twice.

---

## E. Optimal Approach
1. **Constructor `NumMatrix(matrix)`:**
   - Allocate `pref` of size `(m + 1) x (n + 1)` filled with `0` (using `long long` to prevent any intermediate overflow).
   - For `r = 1..m`, `c = 1..n`:
     `pref[r][c] = matrix[r - 1][c - 1] + pref[r - 1][c] + pref[r][c - 1] - pref[r - 1][c - 1]`.
2. **Query `sumRegion(row1, col1, row2, col2)`:**
   - Return `pref[row2 + 1][col2 + 1] - pref[row1][col2 + 1] - pref[row2 + 1][col1] + pref[row1][col1]`.

**Trade-offs / Alternatives:**
- **1D row-wise prefix sums:** $O(mn)$ build, $O(m)$ query, $O(mn)$ space — strictly slower per query than 2D prefix sums.

---

## F. C++ Solution
Implements `NumMatrix` with a 1-indexed `long long` 2D prefix sum table `pref` of size `(m + 1) x (n + 1)` and $O(1)$ inclusion-exclusion queries.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A26_range_sum_query_2d_immutable/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:**
  - Build (`NumMatrix`): $O(m \cdot n)$
  - Query (`sumRegion`): $O(1)$
- **Auxiliary Space Complexity:** $O(m \cdot n)$ for the `pref` table.
- **Total Space Complexity:** $O(m \cdot n)$.

---

## H. Dry Run
Input `matrix = [[3, 0, 1], [5, 6, 3], [1, 2, 0]]` (`3 x 3`):
Padded `pref` (`4 x 4`):
```
0  0  0  0
0  3  3  4
0  8 14 18
0  9 17 21
```
Query `sumRegion(1, 1, 2, 2)` (submatrix `[[6, 3], [2, 0]]`):
- `pref[3][3] - pref[1][3] - pref[3][1] + pref[1][1]`
- `= 21 - 4 - 9 + 3 = 11` (`6 + 3 + 2 + 0 = 11`).

---

## I. Edge Cases
- **Single cell query (`row1 == row2 && col1 == col2`):** Works directly; e.g., `(0, 0, 0, 0)` gives `pref[1][1] - pref[0][1] - pref[1][0] + pref[0][0] = matrix[0][0]`.
- **Query touching row `0` or col `0`:** Padded row/col `0` contains all zeroes, so no special-case conditionals are needed.
- **Negative numbers:** Inclusion-exclusion is purely linear, so negative values work identically.

---

## J. Correctness Explanation
Define $S(r, c) = \sum_{i=0}^{r-1} \sum_{j=0}^{c-1} \text{matrix}[i][j]$ (with $S(0, c) = S(r, 0) = 0$).
Partitioning $[0..row2] \times [0..col2]$ into four disjoint rectangles:
1. $A = [0..row1-1] \times [0..col1-1]$
2. $B = [0..row1-1] \times [col1..col2]$
3. $C = [row1..row2] \times [0..col1-1]$
4. $D = [row1..row2] \times [col1..col2]$ (the target)

We have:
- $S(row2+1, col2+1) = A + B + C + D$
- $S(row1, col2+1) = A + B$
- $S(row2+1, col1) = A + C$
- $S(row1, col1) = A$

Therefore $S(row2+1, col2+1) - S(row1, col2+1) - S(row2+1, col1) + S(row1, col1) = (A+B+C+D) - (A+B) - (A+C) + A = D$.

---

## K. Additional Learning Information
- **Key Takeaway:** Always pad 1D and 2D prefix sum arrays with an extra leading zero row/column so index `0` queries never go out of bounds.
- **Pattern:** 2D Prefix Sum / Inclusion-Exclusion.
- **Common Mistakes:**
  - Off-by-one errors between 0-indexed `row1, col1, row2, col2` and 1-indexed `pref`.
  - Subtracting `pref[row1][col1]` instead of adding it back.
- **Interview Tips:** Draw the 4-quadrant rectangle diagram to derive the inclusion-exclusion formula on the spot without memorizing signs.
- **Related Concepts:** `Range Sum Query - Immutable`, `Max Sum of Rectangle No Larger Than K`, `Matrix Block Sum`.
