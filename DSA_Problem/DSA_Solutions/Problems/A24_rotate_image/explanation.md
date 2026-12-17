# A24: Rotate Image

## A. Problem Information
- **ID:** A24
- **Title:** Rotate Image
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/rotate-image/
- **Topic(s):** Arrays and Hashing, Matrix, Math
- **Pattern:** P10 · Matrix Traversal
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Use four shrinking boundaries (spiral) or transpose + reverse (rotate). Watch single row/column cases.
- **What You Learn (Hint / Learning):** Transpose + reverse
- **Complexity:** `O(m*n)` (for an `n x n` matrix, $O(n^2)$)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an `n x n` 2D `matrix` representing an image, rotate the image by **90 degrees clockwise** in-place.

- **Input:** `vector<vector<int>>& matrix` (`1 <= n <= 20`, `-1000 <= matrix[i][j] <= 1000`)
- **Output:** Modify `matrix` in-place (return `void`).
- **Key Observations:**
  - Under a 90° clockwise rotation, an element at `(r, c)` moves to `(c, n - 1 - r)`.
  - Transposing moves `(r, c)` to `(c, r)`. Reversing each row then moves `(c, r)` to `(c, n - 1 - r)`.

---

## D. Intuition
Instead of tracking four-way cycle swaps across concentric rings (which is easy to mess up with off-by-one indices), a 90° clockwise rotation decomposes cleanly into two elementary reflections:
1. Reflect across the main diagonal (transpose): `(r, c) -> (c, r)`.
2. Reflect horizontally (reverse each row): `(c, r) -> (c, n - 1 - r)`.

---

## E. Optimal Approach
1. **Transpose:** For `i` from `0` to `n - 1` and `j` from `i + 1` to `n - 1`, swap `matrix[i][j]` and `matrix[j][i]`.
   - Note: `j` starts at `i + 1` so each pair is swapped once (not twice, which would undo the transpose!).
2. **Reverse rows:** For `i` from `0` to `n - 1`, call `reverse(matrix[i].begin(), matrix[i].end())`.

**Trade-offs / Alternatives:**
- **4-way layer-by-layer ring rotation:** Saves one pass over the matrix (touching each element once instead of twice), still $O(n^2)$ time and $O(1)$ space, but more error-prone to index.
- **Counter-clockwise 90°:** Transpose + reverse each *column* (or reverse each row + transpose).

---

## F. C++ Solution
Performs in-place upper-triangular transpose followed by `std::reverse` on each row.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A24_rotate_image/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n^2)$ — $\frac{n(n-1)}{2}$ swaps for transpose and $\frac{n^2}{2}$ swaps for reversing all rows.
- **Auxiliary Space Complexity:** $O(1)$ — all swaps are done in-place.
- **Total Space Complexity:** $O(n^2)$ including the input matrix.

---

## H. Dry Run
Input:
```
[[1, 2, 3],
 [4, 5, 6],
 [7, 8, 9]]
```
1. **Transpose** (swap `(0,1)<->(1,0)`, `(0,2)<->(2,0)`, `(1,2)<->(2,1)`):
   ```
   [[1, 4, 7],
    [2, 5, 8],
    [3, 6, 9]]
   ```
2. **Reverse each row:**
   ```
   [[7, 4, 1],
    [8, 5, 2],
    [9, 6, 3]]
   ```
Matches 90° clockwise rotation.

---

## I. Edge Cases
- `n = 1` (`[[5]]`): Transpose loop does 0 swaps, reverse does nothing → `[[5]]`.
- `n = 2`: `[[1, 2], [3, 4]]` → transpose `[[1, 3], [2, 4]]` → reverse rows `[[3, 1], [4, 2]]`.

---

## J. Correctness Explanation
Let $M$ be the original matrix and $M'$ be the matrix after transpose + row-reversal.
- After transpose: $T[c][r] = M[r][c]$.
- After reversing each row $c$ of length $n$: $M'[c][n - 1 - r] = T[c][r] = M[r][c]$.
- In a 90° clockwise rotation, row $r$ (from top, $0 \dots n-1$) becomes column $n - 1 - r$ (from right to left), and column $c$ (from left, $0 \dots n-1$) becomes row $c$ (from top). Thus $(r, c)$ maps to $(c, n - 1 - r)$, which matches $M'$ identically.

---

## K. Additional Learning Information
- **Key Takeaway:** Matrix rotations by 90°, 180°, and 270° can all be expressed as combinations of transpose and row/column reversals.
- **Pattern:** Matrix Traversal / Transformation.
- **Common Mistakes:**
  - Running `j` from `0` to `n - 1` during transpose, which swaps every pair twice and leaves the matrix unchanged.
  - Reversing columns instead of rows (that gives 90° *counter-clockwise* rotation).
- **Interview Tips:** State the coordinate mapping `(r, c) -> (c, n - 1 - r)` clearly—it immediately proves why transpose + reverse works.
- **Related Concepts:** `Spiral Matrix`, `Determine Whether Matrix Can Be Obtained By Rotation`.
