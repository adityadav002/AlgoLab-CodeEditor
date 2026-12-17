# H17 · N-Queens

## A. Problem Information
- **ID:** H17
- **Title:** N-Queens
- **Platform:** LeetCode (51)
- **URL:** https://leetcode.com/problems/n-queens/
- **Topic(s):** Array, Backtracking
- **Pattern:** P85 · Constraint Backtracking
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Track constraints in O(1) sets (columns/diagonals, row/col/box). Pick the most constrained cell first.
- **What You Learn (Hint/Learning):** Column/diagonal sets
- **Complexity:** exponential
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Goal:** Place `n` queens on an `n x n` chessboard such that no two queens attack each other (no shared row, column, or diagonal). Return all distinct valid board configurations.
- **Input / Output:** Integer `n` ($1 \le n \le 9$); output is `vector<vector<string>>` where `'Q'` marks a queen and `'.'` marks an empty square.
- **Key Observations:**
  - Since each row must contain exactly one queen, we can place queens row by row (`row` from `0` to `n - 1`), automatically eliminating row conflicts.
  - All cells on the same main diagonal (`\`) share the same value of `row - col` (shifted by `n - 1` to stay non-negative in `[0, 2n - 2]`).
  - All cells on the same anti-diagonal (`/`) share the same value of `row + col` (in `[0, 2n - 2]`).

## D. Intuition
Instead of scanning the board in $O(n)$ time to check if a queen placement is safe, maintain three boolean arrays (`cols`, `diag1`, `diag2`) to validate any `(row, col)` candidate in $O(1)$ time.

## E. Optimal Approach
1. Initialize `board` as `n` strings of `'.'`, and boolean arrays `cols[n]`, `diag1[2n - 1]`, `diag2[2n - 1]` to `false`.
2. Recurse row by row starting at `row = 0`:
   - If `row == n`, all `n` queens are placed safely; append `board` to `result` and return.
   - For each `col` in `0 .. n - 1`:
     - Compute `d1 = row - col + n - 1` and `d2 = row + col`.
     - If `cols[col] || diag1[d1] || diag2[d2]`, skip.
     - Place `'Q'` at `board[row][col]` and mark `cols[col]`, `diag1[d1]`, `diag2[d2]` as `true`.
     - Recurse to `row + 1`.
     - Backtrack: restore `'.'` and reset the three flags to `false`.

## F. C++ Solution
Uses row-by-row backtracking with $O(1)$ boolean array lookups for columns and both diagonals.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H17_n_queens/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(N!)$ upper bound. At row 0 there are at most $N$ choices, at row 1 at most $N-1$ (actually fewer due to diagonals), etc., with $O(N^2)$ work only when copying a valid board to `result`.
- **Auxiliary Space:** $O(N)$ for the recursion stack, `cols`, `diag1`, `diag2`, and the working `board` ($O(N^2)$ for the board itself, excluding output).
- **Total Space:** $O(S \cdot N^2)$ where $S$ is the number of valid solutions.

## H. Dry Run
For `n = 4`:
- `row = 0`: try `col = 0` -> `Q...`.
  - `row = 1`: `col = 0, 1` blocked -> try `col = 2` -> `..Q.`.
    - `row = 2`: all columns blocked -> backtrack.
  - `row = 1`: try `col = 3` -> `...Q`.
    - `row = 2`: try `col = 1` -> `.Q..`.
      - `row = 3`: all columns blocked -> backtrack.
- `row = 0`: try `col = 1` -> `.Q..`.
  - `row = 1`: `col = 3` -> `...Q`.
  - `row = 2`: `col = 0` -> `Q...`.
  - `row = 3`: `col = 2` -> `..Q.` -> Valid solution found!
- Similarly finds the mirror solution starting at `row = 0, col = 2`.

## I. Edge Cases
- `n = 1`: returns `[["Q"]]`.
- `n = 2` or `n = 3`: returns empty `[]` (no valid solutions exist).

## J. Correctness Explanation
By placing one queen per row, row uniqueness is guaranteed. At each step `(row, col)`, `cols[col]` is true iff a queen exists in column `col` in rows `0..row-1`, `diag1[row - col + n - 1]` is true iff a queen exists on the same main diagonal, and `diag2[row + col]` is true iff a queen exists on the same anti-diagonal. Backtracking restores all flags, ensuring no cross-branch contamination.

## K. Additional Learning Information
- **Key Takeaway:** Indexing diagonals with `row - col + n - 1` and `row + col` turns $O(n)$ conflict checks into $O(1)$ array lookups.
- **Pattern:** Constraint Backtracking (`P85`).
- **Common Mistakes:** Forgetting to shift `row - col` by `n - 1` (causing negative array indices); forgetting to undo state on backtrack.
- **Related Concepts:** N-Queens II (count only, can use bitmasks), Sudoku Solver (H18).
