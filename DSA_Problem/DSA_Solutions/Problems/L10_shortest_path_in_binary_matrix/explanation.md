# L10 · Shortest Path in Binary Matrix

## A. Problem Information
- **ID:** L10 (Numeric ID: 233)
- **Title:** Shortest Path in Binary Matrix
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/shortest-path-in-binary-matrix/
- **Topic(s):** Graphs, Matrix, Breadth-First Search
- **Pattern:** P144 · Grid Graphs (Secondary: P130 · BFS)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Cells are nodes; use a directions array and bounds checks; mark visited in place.
- **What You Learn:** 8-direction BFS
- **Complexity:** O(m*n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an `n x n` binary matrix `grid`, return the length of the shortest **clear path** from the top-left cell `(0, 0)` to the bottom-right cell `(n - 1, n - 1)`. If no such path exists, return `-1`.
- A clear path consists only of `0` cells, where consecutive cells are **8-directionally** connected (horizontally, vertically, or diagonally).
- The length of a clear path is the **number of visited cells** along the path (so starting at `(0, 0)` already has length `1`).

- **Constraints:**
  - `1 <= n <= 100`
  - `grid[r][c]` is `0` or `1`.
- **Key Observations:**
  - All step weights are `1`, so standard BFS guarantees the shortest path on the first visit to `(n - 1, n - 1)`.
  - If either the start `(0, 0)` or destination `(n - 1, n - 1)` is blocked (`1`), no clear path exists.

## D. Intuition
Model the grid as an unweighted graph where each `0` cell is a node and edges connect 8-directional neighbors that are also `0`. Level-order BFS from `(0, 0)` explores all cells at path length `1`, then `2`, `3`, and so on, returning immediately when `(n - 1, n - 1)` is reached.

## E. Optimal Approach
1. If `grid[0][0] == 1` or `grid[n - 1][n - 1] == 1`, return `-1`.
2. If `n == 1`, `(0, 0)` is already `(n - 1, n - 1)` and is `0`, so return `1`.
3. Push `(0, 0)` to a queue `q`, mark `grid[0][0] = 1` in place, and set `dist = 1`.
4. While `q` is not empty:
   - Increment `dist` for the next BFS layer.
   - Process all `sz = q.size()` nodes in the current layer:
     - Pop `(r, c)` and iterate over all 8 directions `(dr[d], dc[d])`.
     - If `(nr, nc)` is in bounds and `grid[nr][nc] == 0`:
       - If `(nr, nc) == (n - 1, n - 1)`, return `dist`.
       - Mark `grid[nr][nc] = 1` and push `(nr, nc)` into `q`.
5. If the queue empties without reaching `(n - 1, n - 1)`, return `-1`.

- **Alternative / Trade-off:** Using a separate `visited` matrix avoids mutating `grid`, at the cost of $O(n^2)$ extra boolean space. In-place marking is standard when mutation is permitted.

## F. C++ Solution
Uses level-by-level 8-directional BFS with an 8-element direction array and in-place visited marking (`grid[nr][nc] = 1`).

See [`solution.cpp`](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L10_shortest_path_in_binary_matrix/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n^2)$ (or $O(m \cdot n)$ for general grids). Each cell is visited at most once and checks 8 neighbors.
- **Auxiliary Space:** $O(n^2)$ for the BFS queue in the worst case.
- **Total Space:** $O(n^2)$ including the input grid.

## H. Dry Run
Input: `grid = [[0,0,0],[1,1,0],[1,1,0]]` (`n = 3`)
1. `grid[0][0] == 0`, `grid[2][2] == 0`, `n != 1`. Push `(0,0)`, `grid[0][0] = 1`, `dist = 1`.
2. **Layer `dist = 2`:** Pop `(0,0)`. Valid 0-neighbor: `(0,1)`. Mark `grid[0][1] = 1`, push `(0,1)`.
3. **Layer `dist = 3`:** Pop `(0,1)`. Valid 0-neighbors: `(0,2)` and `(1,2)`. Mark both `1`, push both.
4. **Layer `dist = 4`:** Pop `(0,2)` → no new `0` neighbors. Pop `(1,2)` → neighbor `(2,2)` is `0` and equals `(n-1, n-1)`. Return `4`.

## I. Edge Cases
- **`n == 1` with `[[0]]`:** Handled explicitly after the `== 1` check, returning `1`.
- **`n == 1` with `[[1]]`:** Caught by `grid[0][0] == 1`, returning `-1`.
- **Blocked destination `(n - 1, n - 1)`:** Caught immediately at the start, returning `-1`.
- **Disconnected `0`s:** Queue empties and returns `-1`.

## J. Correctness Explanation
In an unweighted graph, level-order BFS processes all vertices at shortest-path distance $d$ before any vertex at distance $d + 1$. Marking `grid[nr][nc] = 1` upon enqueuing guarantees each cell is enqueued at most once, at its minimum possible distance from `(0, 0)`. Thus the first time `(n - 1, n - 1)` is encountered, `dist` equals the minimum number of cells on any clear 8-connected path.

## K. Additional Learning Information
- **Key Takeaway:** Grid shortest-path problems with uniform step cost map directly to BFS using a direction array (`4` or `8` directions) and bounds checks.
- **Pattern:** `P144 · Grid Graphs`, `P130 · BFS`.
- **Common Mistakes:**
  - Returning edge count instead of node count (off-by-one: path `[[0]]` has length `1`, not `0`).
  - Using DFS instead of BFS (DFS does not find shortest paths without exploring all paths).
  - Forgetting to handle `n == 1` when checking target upon *enqueuing* neighbors.
- **Interview Tips:** Ask the interviewer whether modifying `grid` in place is allowed; if not, use a separate `visited` array.
- **Related Concepts:** Shortest Path in a Grid with Obstacles Elimination (LC 1293), Nearest Exit from Entrance in Maze (LC 1926).
