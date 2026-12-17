# G17 · Maximal Rectangle

## A. Problem Information
- **ID:** G17
- **Title:** Maximal Rectangle
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/maximal-rectangle/
- **Topic(s):** G Stack and Queue
- **Pattern:** P70 · Monotonic Stack (Secondary: P151 · Grid DP)
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Keep a stack with monotone values; each element is pushed/popped once. Use a sentinel to flush leftovers.
- **What You Learn (Hint / Learning):** Reduce to histograms
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a `rows x cols` binary matrix filled with `'0'`s and `'1'`s, find the largest rectangle containing only `'1'`s and return its area.

**Constraints (LeetCode):**
- `rows == matrix.length`, `cols == matrix[i].length`
- `1 <= rows, cols <= 200`
- `matrix[i][j]` is `'0'` or `'1'`.

**Key Observations:**
- Any rectangle in the matrix has a bottom row `r`.
- If we treat row `r` as the base of a histogram, the height of bar `c` is the number of consecutive `'1'`s ending at `(r, c)` going upward.
- Finding the largest rectangle whose bottom edge lies on row `r` is identical to **Largest Rectangle in Histogram (G16)**!

## D. Intuition
Instead of searching over all pairs of rows and columns, we sweep top-to-bottom row by row. We maintain a 1D `heights` array of length `cols`: whenever `matrix[r][c] == '1'`, the column's consecutive height grows by `1`; whenever `matrix[r][c] == '0'`, the streak breaks and `heights[c]` resets to `0`. Running the `O(cols)` monotonic stack histogram algorithm on `heights` at each row finds the global maximum rectangle in `O(rows * cols)` total time.

## E. Optimal Approach
1. Handle empty matrix guard (`0` if empty).
2. Initialize `heights` of size `cols` with `0`s and `maxArea = 0`.
3. For each row `r` from `0` to `rows - 1`:
   - Update `heights[c] = (matrix[r][c] == '1') ? heights[c] + 1 : 0` for `c = 0..cols-1`.
   - Run `largestRectangleInHistogram(heights)` using a monotonic increasing stack with a `0`-height sentinel at `i = cols`.
   - Update `maxArea = max(maxArea, rowMax)`.
4. Return `maxArea`.

**Alternative / Trade-offs:**
- A 2D DP approach tracking `height[c]`, `leftBound[c]`, and `rightBound[c]` per row also runs in `O(rows * cols)` time and `O(cols)` space, but reducing to Histogram + Monotonic Stack is much more modular and directly reuses G16.

## F. C++ Solution
Maintains a rolling `heights` vector across rows and invokes a monotonic stack helper `largestRectangleInHistogram` for each row.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G17_maximal_rectangle/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(rows * cols)`. Each of the `rows` iterations updates `cols` heights in `O(cols)` and runs the monotonic stack in `O(cols)`.
- **Auxiliary Space:** `O(cols)` for `heights` and the monotonic stack.
- **Total Space:** `O(rows * cols)` including the input matrix (`O(cols)` extra).

## H. Dry Run
Suppose `matrix` is:
```
1 0 1 0 0
1 0 1 1 1
1 1 1 1 1
1 0 0 1 0
```
- Row 0: `heights = [1, 0, 1, 0, 0]` -> max histogram area = `1`.
- Row 1: `heights = [2, 0, 2, 1, 1]` -> max histogram area = `3` (columns 2..4 of height 1).
- Row 2: `heights = [3, 1, 3, 2, 2]` -> max histogram area = `6` (columns 2..4 of height 2).
- Row 3: `heights = [4, 0, 0, 3, 0]` -> max histogram area = `4`.
- Global max = `6`.

## I. Edge Cases
- **All `'0'`s:** `heights` remains all `0`s; returns `0`.
- **All `'1'`s:** On the last row, `heights` is `[rows, rows, ..., rows]`, returning `rows * cols`.
- **`1 x 1` matrix:** `[['1']]` -> `1`, `[['0']]` -> `0`.

## J. Correctness Explanation
Every maximal all-`'1'` rectangle in `matrix` has a unique bottom row `r` and column span `[l, r_col]`. Its height `h` cannot exceed `min_{c in [l, r_col]} heights_r[c]`, where `heights_r[c]` is the count of contiguous `'1'`s ending at `(r, c)`. Conversely, any valid rectangle in the histogram `heights_r` corresponds to an all-`'1'` submatrix ending on row `r`. Taking the maximum over all rows `r = 0..rows-1` is therefore exact.

## K. Additional Learning Information
- **Key Takeaway:** Reducing a 2D grid problem to a 1D histogram per row turns a seemingly hard 2D search into `rows` applications of G16.
- **Pattern:** P70 · Monotonic Stack + P151 · Grid DP.
- **Common Mistakes:** Forgetting to reset `heights[c] = 0` when `matrix[r][c] == '0'`; comparing `matrix[r][c]` against integer `1` instead of char `'1'`.
- **Interview Tips:** Mention that you are reducing the 2D problem to "Largest Rectangle in Histogram" row by row.
- **Related Concepts:** Largest Rectangle in Histogram (G16), Maximal Square (LeetCode 221).
