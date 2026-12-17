# A25: Spiral Matrix

## A. Problem Information
- **ID:** A25
- **Title:** Spiral Matrix
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/spiral-matrix/
- **Topic(s):** Arrays and Hashing, Matrix, Simulation
- **Pattern:** P10 · Matrix Traversal
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Use four shrinking boundaries (spiral) or transpose + reverse (rotate). Watch single row/column cases.
- **What You Learn (Hint / Learning):** Shrinking boundaries
- **Complexity:** `O(m*n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an `m x n` `matrix`, return all elements of the matrix in clockwise spiral order (starting from top-left, going right, down, left, up, and repeating inward).

- **Input:** `vector<vector<int>>& matrix` (`1 <= m, n <= 10`, `-100 <= matrix[i][j] <= 100`)
- **Output:** `vector<int>` of length `m * n`.
- **Key Observations:**
  - The matrix can be rectangular (`m != n`), including a single row (`1 x n`) or single column (`m x 1`).
  - After traversing the top row and right column, `top` increases and `right` decreases. Before traversing the bottom row or left column, we **must** check `top <= bottom` and `left <= right` to avoid revisiting cells on the final single row or single column.

---

## D. Intuition
Maintain four inclusive boundaries: `top`, `bottom`, `left`, and `right`, representing the unvisited submatrix. Each iteration peels off the outer ring in four straight segments (top → right → bottom → left) and shrinks the corresponding boundary inward.

---

## E. Optimal Approach
1. Initialize `top = 0`, `bottom = m - 1`, `left = 0`, `right = n - 1`, and `result` reserved to `m * n`.
2. While `top <= bottom && left <= right`:
   - Traverse `top` row from `left` to `right`, then `++top`.
   - Traverse `right` column from `top` to `bottom`, then `--right`.
   - If `top <= bottom`, traverse `bottom` row from `right` to `left`, then `--bottom`.
   - If `left <= right`, traverse `left` column from `bottom` to `top`, then `++left`.
3. Return `result`.

**Trade-offs / Alternatives:**
- **Direction-array simulation with a `visited` matrix:** Easier to generalize to odd shapes, but uses $O(m \cdot n)$ extra space for `visited` (unless mutating `matrix` with a sentinel). Four shrinking boundaries uses $O(1)$ auxiliary space and never mutates the input.

---

## F. C++ Solution
Uses four shrinking boundary pointers (`top`, `bottom`, `left`, `right`) with explicit `top <= bottom` and `left <= right` guards before the bottom and left sweeps.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A25_spiral_matrix/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(m \cdot n)$ — every cell in the `m x n` matrix is visited and appended to `result` exactly once.
- **Auxiliary Space Complexity:** $O(1)$ — only four boundary integers are used beyond the output vector.
- **Total Space Complexity:** $O(m \cdot n)$ including the output vector.

---

## H. Dry Run
Input: `matrix = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]` (`m = 3, n = 4`)
1. `top = 0, bottom = 2, left = 0, right = 3`:
   - Top row `0`: `1, 2, 3, 4` → `top = 1`
   - Right col `3` (`1..2`): `8, 12` → `right = 2`
   - `top <= bottom` (`1 <= 2`): Bottom row `2` (`2..0`): `11, 10, 9` → `bottom = 1`
   - `left <= right` (`0 <= 2`): Left col `0` (`1..1`): `5` → `left = 1`
2. `top = 1, bottom = 1, left = 1, right = 2`:
   - Top row `1` (`1..2`): `6, 7` → `top = 2`
   - Right col `2` (`2..1`): loop doesn't run → `right = 1`
   - `top <= bottom` (`2 <= 1`) is **false** → skip bottom row!
   - `left <= right` (`1 <= 1`) is true, but `bottom` (`1`) < `top` (`2`), so loop doesn't run → `left = 2`.
3. Loop ends (`top > bottom`).
Result: `[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]`.

---

## I. Edge Cases
- **Single row (`1 x n`):** Top sweep reads all elements, `++top` makes `top > bottom`, right/left loops don't run, `if (top <= bottom)` prevents re-reading the same row backwards.
- **Single column (`m x 1`):** Top sweep reads `(0, 0)`, `++top`, right sweep reads `(1..m-1, 0)`, `--right` makes `left > right`, `if (left <= right)` prevents re-reading the same column upwards.
- **`1 x 1` matrix:** Returns `[matrix[0][0]]`.

---

## J. Correctness Explanation
**Loop Invariant:** At the start of each `while` iteration, the submatrix `[top..bottom] x [left..right]` contains all and only the unvisited elements of `matrix`, and all elements outside this rectangle have already been appended in clockwise spiral order.
- Each of the 4 steps reads one full edge of the current rectangle and immediately shrinks that edge's boundary by 1.
- The `if (top <= bottom)` and `if (left <= right)` checks guarantee that if the rectangle collapsed to 0 height or 0 width after the first two edges, the opposite edge is not traversed again.
- Termination is guaranteed because `top` increases / `bottom` decreases and `left` increases / `right` decreases on every iteration.

---

## K. Additional Learning Information
- **Key Takeaway:** Always guard the 3rd and 4th sweeps in a spiral traversal with `top <= bottom` and `left <= right` to handle rectangular matrices cleanly.
- **Pattern:** Matrix Traversal (Shrinking Boundaries).
- **Common Mistakes:**
  - Omitting `if (top <= bottom)` or `if (left <= right)`, causing duplicate elements on single-row or single-column inner cores.
  - Using `result.size() < m * n` inside some loops but forgetting it in others.
- **Interview Tips:** Walk through a `1 x 3` and `3 x 1` example to demonstrate that your boundary guards prevent duplicates.
- **Related Concepts:** `Spiral Matrix II`, `Spiral Matrix III`, `Rotate Image`.
