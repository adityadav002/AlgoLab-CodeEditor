# L08 · 01 Matrix

## A. Problem Information
- **ID:** L08 (Numeric ID: 231)
- **Title:** 01 Matrix
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/01-matrix/
- **Topic(s):** Graphs, Matrix, Breadth-First Search
- **Pattern:** P143 · Multi-Source BFS
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Push ALL sources at distance 0, then run a single BFS.
- **What You Learn:** Distance to nearest 0
- **Complexity:** O(V+E)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an `m x n` binary matrix `mat`, return a matrix of the same dimensions where each cell `(r, c)` contains the distance (number of 4-directional steps) to the nearest cell with value `0`.

- **Input:** `mat` (`m x n` grid of `0`s and `1`s).
- **Output:** `dist` (`m x n` grid of shortest Manhattan distances to any `0`).
- **Constraints:**
  - `1 <= m, n <= 10^4`
  - `1 <= m * n <= 10^4`
  - `mat[i][j]` is either `0` or `1`.
  - There is at least one `0` in `mat`.
- **Key Observations:**
  - Running a separate BFS from every `1` cell to find the nearest `0` would take $O((m \cdot n)^2)$ in the worst case (e.g., only one `0` in a corner), which will TLE.
  - Instead, we can invert the perspective: start simultaneously from **all** `0` cells at distance `0` and expand outward layer by layer.

## D. Intuition
Think of all `0` cells as a single super-source at distance `0`. In unweighted graphs, BFS discovers vertices in non-decreasing order of shortest-path distance from the source(s). When we enqueue every `0` cell initially with distance `0`, the first time any `1` cell is reached by the expanding wavefront, it is guaranteed to be reached via a shortest path from its nearest `0`.

## E. Optimal Approach
1. Initialize a `dist` matrix of size `m x n` filled with `-1` (meaning unvisited).
2. Scan `mat`: for every cell `(r, c)` with `mat[r][c] == 0`, set `dist[r][c] = 0` and push `(r, c)` into a FIFO queue `q`.
3. While `q` is not empty:
   - Pop `(r, c)`.
   - For each of its 4-directional neighbors `(nr, nc)`:
     - If `(nr, nc)` is within bounds and `dist[nr][nc] == -1`:
       - Set `dist[nr][nc] = dist[r][c] + 1`.
       - Push `(nr, nc)` into `q`.
4. Return `dist`.

- **Alternative / Trade-off:** A 2-pass Dynamic Programming approach (top-left to bottom-right, then bottom-right to top-left) also solves this in $O(m \cdot n)$ time and $O(1)$ extra space (if modifying in-place), but Multi-Source BFS is more general and directly applies to arbitrary graphs and obstacle variants.

## F. C++ Solution
Uses `std::queue<std::pair<int, int>>` for the multi-source BFS and a `dist` matrix initialized to `-1` to track both visited state and shortest distance.

See [`solution.cpp`](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L08_01_matrix/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(m \cdot n)$. Each cell is enqueued and dequeued at most once, and each cell checks at most 4 neighbors. (In graph terms, $V = m \cdot n$ and $E \le 4 m \cdot n$, so $O(V + E) = O(m \cdot n)$.)
- **Auxiliary Space:** $O(m \cdot n)$ for the BFS queue in the worst case (e.g., checkerboard or all-zeros grid).
- **Total Space:** $O(m \cdot n)$ including the output `dist` matrix.

## H. Dry Run
Input:
```
mat = [
  [0, 0, 0],
  [0, 1, 0],
  [1, 1, 1]
]
```
1. **Init:**
   - Zeros at `(0,0), (0,1), (0,2), (1,0), (1,2)` get `dist = 0` and are pushed to `q`.
   - `dist` = `[[0,0,0], [0,-1,0], [-1,-1,-1]]`.
2. **Pop `(0,1)` (dist 0):** neighbor `(1,1)` is `-1` → `dist[1][1] = 1`, push `(1,1)`.
3. **Pop `(1,0)` (dist 0):** neighbor `(2,0)` is `-1` → `dist[2][0] = 1`, push `(2,0)`.
4. **Pop `(1,2)` (dist 0):** neighbor `(2,2)` is `-1` → `dist[2][2] = 1`, push `(2,2)`.
5. **Pop `(1,1)` (dist 1):** neighbor `(2,1)` is `-1` → `dist[2][1] = 2`, push `(2,1)`.
6. **Remaining pops:** all neighbors already have `dist != -1`.
- **Output:** `[[0,0,0], [0,1,0], [1,2,1]]`.

## I. Edge Cases
- **All `0`s:** Every cell has `dist = 0`; queue empties after checking neighbors with no updates.
- **Single cell `[[0]]`:** Returns `[[0]]`.
- **Only one `0` in a `1 x n` or `m x 1` grid:** Distances increase linearly `0, 1, 2, ...` up to `10^4 - 1`, fitting easily in `int`.

## J. Correctness Explanation
**Invariant:** At any point, cells in `q` are ordered by non-decreasing `dist` values, and any cell with `dist[r][c] != -1` has already been assigned its exact shortest distance to the nearest `0`.
By induction on distance $k \ge 0$:
- Base case ($k=0$): All `0` cells have distance `0`.
- Inductive step: Any cell at true shortest distance $k+1$ must be adjacent to at least one cell at distance $k$, and cannot be adjacent to any cell at distance $< k$ (otherwise its distance would be $\le k$). When the first neighbor at distance $k$ is popped, it sets `dist` to $k+1$ before any cell at distance $> k$ is processed.

## K. Additional Learning Information
- **Key Takeaway:** Whenever a problem asks for the "nearest target" from every node in an unweighted graph, reverse the direction and run a single Multi-Source BFS from all targets simultaneously.
- **Pattern:** `P143 · Multi-Source BFS`.
- **Common Mistakes:**
  - Starting BFS from each `1` separately ($O((mn)^2)$ TLE).
  - Marking a cell visited when *popping* instead of when *pushing*, causing duplicate entries in the queue and potential TLE/MLE.
- **Interview Tips:** Mention both the Multi-Source BFS and the 2-pass DP alternative, noting that BFS generalizes to graphs with obstacles (like LC 286 Walls and Gates).
- **Related Concepts:** Rotting Oranges (LC 994), Walls and Gates (LC 286), Shortest Bridge (LC 934).
