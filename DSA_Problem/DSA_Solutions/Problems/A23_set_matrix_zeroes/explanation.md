# A23: Set Matrix Zeroes

## A. Problem Information
- **ID:** A23
- **Title:** Set Matrix Zeroes
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/set-matrix-zeroes/
- **Topic(s):** Arrays and Hashing, Matrix
- **Pattern:** P09 · In-place Array Manipulation (Secondary: P10 · Matrix Traversal)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Reuse the input as workspace (markers, reversals, swaps). Never overwrite data you still need.
- **What You Learn (Hint / Learning):** Reuse input as flags
- **Complexity:** `O(n), O(1)` (specifically $O(m \cdot n)$ time, $O(1)$ space)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an `m x n` integer matrix `matrix`, if an element is `0`, set its entire row and column to `0`. You must do it **in-place**.

- **Input:** `vector<vector<int>>& matrix` (`1 <= m, n <= 200`, `-2^31 <= matrix[i][j] <= 2^31 - 1`)
- **Output:** Modify `matrix` in-place (return `void`).
- **Key Observations:**
  - Modifying rows/columns immediately upon seeing a `0` would cause cascading false zeroes.
  - Because any 32-bit integer value can appear in `matrix`, we cannot use a sentinel value like `-1` or `INT_MIN` to mark cells.
  - Instead, we can reuse the first row `matrix[0][*]` and first column `matrix[*][0]` as boolean flags, while saving whether row `0` and column `0` themselves originally contained any `0` in two boolean variables.

---

## D. Intuition
To achieve $O(1)$ extra space, we need $m + n$ bits of state (one per row, one per column). The first column already has $m$ cells and the first row already has $n$ cells! By recording the original zero-status of row `0` and column `0` in `firstRowZero` and `firstColZero` first, we free up `matrix[0][0..n-1]` and `matrix[0..m-1][0]` to act as markers for all remaining rows and columns.

---

## E. Optimal Approach
1. Scan row `0` to set `firstRowZero` if any `matrix[0][j] == 0`.
2. Scan col `0` to set `firstColZero` if any `matrix[i][0] == 0`.
3. For every inner cell `(i, j)` with `1 <= i < m` and `1 <= j < n`:
   - If `matrix[i][j] == 0`, mark `matrix[i][0] = 0` and `matrix[0][j] = 0`.
4. Iterate over inner cells `(i, j)` (`1 <= i < m`, `1 <= j < n`) again:
   - If `matrix[i][0] == 0 || matrix[0][j] == 0`, set `matrix[i][j] = 0`.
5. If `firstRowZero` is true, zero out all of row `0`.
6. If `firstColZero` is true, zero out all of col `0`.

**Trade-offs / Alternatives:**
- Using two auxiliary boolean arrays `row[m]` and `col[n]` is simpler but uses $O(m + n)$ extra space.

---

## F. C++ Solution
Uses `firstRowZero` and `firstColZero` booleans plus the first row/column of `matrix` as in-place markers.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A23_set_matrix_zeroes/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(m \cdot n)$ — two passes over the inner `(m - 1) x (n - 1)` submatrix and constant number of passes over row `0` and col `0`.
- **Auxiliary Space Complexity:** $O(1)$ — only `firstRowZero` and `firstColZero` booleans are allocated.
- **Total Space Complexity:** $O(m \cdot n)$ including the input matrix.

---

## H. Dry Run
Input:
```
[[0, 1, 2, 0],
 [3, 4, 5, 2],
 [1, 3, 1, 5]]
```
1. Row 0 has `0` → `firstRowZero = true`. Col 0 has `0` → `firstColZero = true`.
2. Inner cells `(1..2, 1..3)` have no `0`s → no markers set in `matrix[1..2][0]` or `matrix[0][1..3]`.
3. Inner pass: `matrix[0][3] == 0` (from original input!), so col `3` inner cells `(1, 3)` and `(2, 3)` become `0`:
   ```
   [[0, 1, 2, 0],
    [3, 4, 5, 0],
    [1, 3, 1, 0]]
   ```
4. `firstRowZero` is true → row `0` becomes `[0, 0, 0, 0]`.
5. `firstColZero` is true → col `0` becomes `[0, 0, 0]^T`.
Final matrix:
```
[[0, 0, 0, 0],
 [0, 4, 5, 0],
 [0, 3, 1, 0]]
```

---

## I. Edge Cases
- **`1 x 1` matrix:** `[[0]]` or `[[5]]` → inner loops (`i = 1..m-1`, `j = 1..n-1`) don't run; `firstRowZero` and `firstColZero` handle `(0, 0)` properly.
- **Single row `1 x n` or single column `m x 1`:** Inner loops don't run; `firstRowZero` / `firstColZero` zero the entire row/column if needed.
- **Zero at `matrix[0][0]`:** Sets both `firstRowZero` and `firstColZero` to `true`, so both row `0` and col `0` are zeroed at the end.
- **No zeroes at all:** Matrix remains completely untouched.

---

## J. Correctness Explanation
For any cell `(i, j)` with `i >= 1, j >= 1`, `matrix[i][j]` should become `0` iff row `i` or col `j` originally had a `0`.
- If row `i` had a `0` at `(i, 0)`, then `matrix[i][0]` is already `0`. If row `i` had a `0` at `(i, c)` (`c >= 1`), step 3 sets `matrix[i][0] = 0`. Same for col `j` and `matrix[0][j]`.
- Crucially, step 3 never modifies `matrix[0][0]` because `i >= 1` and `j >= 1`, and step 4 never modifies row `0` or col `0`, so the markers are never corrupted before being read.
- Finally, row `0` and col `0` are zeroed iff `firstRowZero` or `firstColZero` was set from the original matrix.

---

## K. Additional Learning Information
- **Key Takeaway:** You can often store $O(m + n)$ boolean flags inside the boundary of the matrix itself, as long as you back up the boundary's own state first.
- **Pattern:** In-place Array Manipulation.
- **Common Mistakes:**
  - Overwriting row `0` or col `0` before finishing the inner matrix update.
  - Using `matrix[0][0]` for both row `0` and col `0` flags without a separate variable for one of them (causes row `0` and col `0` to conflate).
  - Using a magic sentinel value like `-1` when the matrix can hold any `int`.
- **Interview Tips:** Mention the $O(m + n)$ space solution first, then optimize to $O(1)$ space by reusing row `0` and col `0`.
- **Related Concepts:** `Game of Life` (bit-packing next state in-place), `Rotate Image`.
