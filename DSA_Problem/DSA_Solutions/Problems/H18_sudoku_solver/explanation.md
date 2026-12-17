# H18 · Sudoku Solver

## A. Problem Information
- **ID:** H18
- **Title:** Sudoku Solver
- **Platform:** LeetCode (37)
- **URL:** https://leetcode.com/problems/sudoku-solver/
- **Topic(s):** Array, Hash Table, Backtracking, Matrix, Bit Manipulation
- **Pattern:** P85 · Constraint Backtracking
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Track constraints in O(1) sets (columns/diagonals, row/col/box). Pick the most constrained cell first.
- **What You Learn (Hint/Learning):** Candidate tracking
- **Complexity:** exponential
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Goal:** Fill all `'.'` cells in a partially filled `9 x 9` Sudoku board so that each row, each column, and each of the nine `3 x 3` sub-boxes contains digits `'1'`–`'9'` exactly once.
- **Input / Output:** `vector<vector<char>>& board` modified in-place. The puzzle is guaranteed to have a unique solution.
- **Key Observations:**
  - Each row, column, and `3 x 3` box has only 9 digits, so its used digits fit into a 9-bit integer bitmask (`0x1FF`).
  - **Minimum Remaining Values (MRV) heuristic:** Among all unfilled cells, always branching on the cell with the fewest valid candidate digits drastically prunes the search tree (often solving forced cells with 1 candidate immediately).

## D. Intuition
Track used digits for every row, column, and `3 x 3` box using 9-bit masks. For any empty cell `(r, c)`, the valid candidates are given in $O(1)$ by `(~(rowMask[r] | colMask[c] | boxMask[box])) & 0x1FF`. Selecting the most constrained empty cell first (MRV) minimizes branching.

## E. Optimal Approach
1. Pre-scan the `9 x 9` board:
   - For filled cells, set the corresponding bit `1 << (ch - '1')` in `rowMask[r]`, `colMask[c]`, and `boxMask[(r / 3) * 3 + (c / 3)]`.
   - Collect all empty cell coordinates `(r, c)` into `empties`.
2. In `backtrack(board, idx)`:
   - If `idx == empties.size()`, all cells are filled — return `true`.
   - Scan `empties[idx..]` to find the cell with the fewest available candidates (`popcount9(available)`). If any cell has `0` candidates, prune immediately and return `false`.
   - Swap the chosen cell into `empties[idx]`.
   - Iterate over each set bit in `available` using `bit = available & -available`:
     - Place the digit on `board[r][c]` and set `bit` in `rowMask[r]`, `colMask[c]`, `boxMask[b]`.
     - Recurse to `idx + 1`; if it returns `true`, propagate `true`.
     - Otherwise, undo the placement and XOR out `bit` from the three masks.
   - Swap `empties[idx]` and `empties[bestIdx]` back and return `false`.

## F. C++ Solution
Uses 9-bit masks for $O(1)$ constraint tracking and the MRV heuristic to pick the most constrained cell first.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H18_sudoku_solver/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** Exponential in the worst case ($O(9^E)$ where $E \le 81$ is the number of empty cells), though with bitmasking and MRV pruning, standard $9 \times 9$ Sudoku puzzles run in microseconds.
- **Auxiliary Space:** $O(E) \le O(81) = O(1)$ for the `empties` vector, recursion stack, and fixed-size bitmask arrays (`27` ints).
- **Total Space:** $O(1)$ (fixed $9 \times 9$ board).

## H. Dry Run
Suppose cell `(0, 2)` is empty, and row `0` has `{5, 3, 7}`, col `2` has `{8}`, and box `0` has `{5, 3, 6, 9, 8}`:
1. `used = rowMask[0] | colMask[2] | boxMask[0]` has bits for `{3, 5, 6, 7, 8, 9}`.
2. `available = (~used) & 0x1FF` has bits for `{1, 2, 4}` (3 candidates).
3. If another cell has only 1 candidate, MRV picks that cell first, sets it, updates masks, and reduces candidates for neighbors.

## I. Edge Cases
- Already solved board (`empties` is empty): `idx == 0 == empties.size()` returns `true` immediately.
- Cells with 0 candidates: detected during MRV scan and pruned immediately without recursing.
- Unsolvable branch: restores `board[r][c] = '.'`, masks, and `empties` order cleanly on backtrack.

## J. Correctness Explanation
Every digit placement checks `(~(rowMask[r] | colMask[c] | boxMask[b])) & 0x1FF`, guaranteeing no duplicate digit in any row, column, or box. Swapping `empties[idx]` with `empties[bestIdx]` preserves the exact set of remaining empty cells in `empties[idx + 1..]`, and restoring all state on failure ensures complete exploration until the unique solution is found.

## K. Additional Learning Information
- **Key Takeaway:** Combining bitmask constraint tracking with the MRV heuristic turns a slow naive backtracking search into an almost instantaneous solver.
- **Pattern:** Constraint Backtracking (`P85`).
- **Common Mistakes:** Incorrect box index formula (`(r / 3) * 3 + c / 3`); forgetting to mask with `0x1FF` after bitwise NOT `~used`.
- **Related Concepts:** Valid Sudoku, Exact Cover / Knuth's Algorithm X (Dancing Links).
