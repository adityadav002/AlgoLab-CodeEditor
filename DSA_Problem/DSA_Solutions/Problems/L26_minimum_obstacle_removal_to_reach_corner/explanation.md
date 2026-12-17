# Minimum Obstacle Removal to Reach Corner

## A. Problem Information
- **ID:** L26 (Numeric ID: 249)
- **Title:** Minimum Obstacle Removal to Reach Corner
- **Platform:** LeetCode (Problem 2290)
- **URL:** https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/
- **Topic(s):** Graphs, 0-1 BFS, Shortest Path, Matrix
- **Pattern:** P147 · 0-1 BFS
- **Difficulty:** Hard (Sheet Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** `Deque: push 0-weight edges to the front, 1-weight edges to the back.`
- **What You Learn:** `0-1 BFS`
- **Complexity:** `O(V+E)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given a 0-indexed 2D integer array `grid` of size `m x n`. Each cell has one of two values:
- `0` represents an **empty** cell.
- `1` represents an **obstacle** that may be removed.

You can move up, down, left, or right from and to an empty cell. Return the **minimum number of obstacles to remove** so you can move from the upper left corner `(0, 0)` to the lower right corner `(m - 1, n - 1)`.

**Constraints:**
- `m == grid.length`, `n == grid[i].length`
- `1 <= m, n <= 10^5`, `2 <= m * n <= 10^5`
- `grid[i][j]` is `0` or `1`, and `grid[0][0] == grid[m - 1][n - 1] == 0`.

**Key Observations:**
1. Moving into cell `(nr, nc)` has cost `grid[nr][nc]`, which is strictly `0` or `1`.
2. This is a shortest-path problem on a graph with **only `0` and `1` edge weights**.
3. Instead of Dijkstra's $O(V \log V)$ priority queue, **0-1 BFS** uses a double-ended queue (`std::deque`) to maintain non-decreasing distance order in $O(V + E)$ linear time.

---

## D. Intuition
In Dijkstra's algorithm, the priority queue always pops the node with the smallest distance. When every edge weight is either `0` or `1`, the deque only ever contains nodes at distance `d` or `d + 1` at any moment!
- Relaxing a `0`-weight edge from a node at distance `d` yields a node at distance `d`, so we push it to the **front** of the deque.
- Relaxing a `1`-weight edge yields a node at distance `d + 1`, so we push it to the **back** of the deque.

This keeps the deque sorted by distance without any $\log V$ heap overhead.

---

## E. Optimal Approach
### 0-1 BFS with Deque
1. Initialize `dist[m][n]` to `INT_MAX`, with `dist[0][0] = 0`.
2. Create `deque<pair<int, int>> dq` and push `(0, 0)` to the front.
3. While `dq` is not empty:
   - Pop `(r, c)` from the front.
   - If `(r, c) == (m - 1, n - 1)`, return `dist[r][c]`.
   - For each of the 4 neighbors `(nr, nc)`:
     - Let `cost = grid[nr][nc]`.
     - If `dist[r][c] + cost < dist[nr][nc]`:
       - Update `dist[nr][nc] = dist[r][c] + cost`.
       - If `cost == 0`, `dq.emplace_front(nr, nc)`.
       - Else (`cost == 1`), `dq.emplace_back(nr, nc)`.
4. Return `dist[m - 1][n - 1]`.

---

## F. C++ Solution
The solution implements 0-1 BFS using `std::deque<pair<int, int>>` with early exit upon popping `(m - 1, n - 1)`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L26_minimum_obstacle_removal_to_reach_corner/solution.cpp).

---

## G. Complexity Analysis
Let $V = m \cdot n$ and $E \le 4 m \cdot n$.
- **Time Complexity:** $O(V + E) = O(m \cdot n)$. Each cell's distance can improve at most once (or a constant number of times if pushed before being popped, at most once per `0`/`1` transition), and each deque operation is $O(1)$.
- **Auxiliary Space Complexity:** $O(m \cdot n)$ for `dist` and `dq`.
- **Total Space Complexity:** $O(m \cdot n)$.

---

## H. Dry Run
**Input:** `grid = [[0, 1, 1], [0, 1, 0], [0, 0, 0]]`

1. `dist[0][0] = 0`, `dq = [(0,0)]`.
2. Pop `(0,0)` (`dist = 0`):
   - `(0,1)` has `1`: `dist[0][1] = 1`, push back -> `dq = [(0,1)]`.
   - `(1,0)` has `0`: `dist[1][0] = 0`, push front -> `dq = [(1,0), (0,1)]`.
3. Pop `(1,0)` (`dist = 0`):
   - `(1,1)` has `1`: `dist[1][1] = 1`, push back.
   - `(2,0)` has `0`: `dist[2][0] = 0`, push front.
4. Pop `(2,0)` (`dist = 0`):
   - `(2,1)` has `0`: `dist[2][1] = 0`, push front.
5. Pop `(2,1)` (`dist = 0`):
   - `(2,2)` has `0`: `dist[2][2] = 0`, push front.
6. Pop `(2,2)` (`dist = 0`): Destination reached! Return `0`.

---

## I. Edge Cases
- **Clear path exists:** Returns `0`.
- **1D grid (`1 x n` or `m x 1`):** Handled naturally by bounds checks; returns the number of `1`s in the single row/column.
- **Large grid (`m * n = 10^5`):** $O(m \cdot n)$ linear time easily passes within time limits.

---

## J. Correctness Explanation
**Invariant:** At all times, the deque contains elements in non-decreasing order of their `dist` values, and all `dist` values in the deque are either `d` or `d + 1` where `d` is the `dist` of the front element.

When `(r, c)` is popped from the front with distance `d`, any `0`-weight edge pushes a neighbor with distance `d` to the front (preserving sorted order), and any `1`-weight edge pushes a neighbor with distance `d + 1` to the back (preserving sorted order). Thus, 0-1 BFS simulates Dijkstra's algorithm identically without a heap, guaranteeing that `(m - 1, n - 1)` is popped with its exact minimum obstacle count.

---

## K. Additional Learning Information
- **Key Takeaway:** Whenever edge weights are restricted to `{0, 1}`, replace Dijkstra's `priority_queue` with a `deque` (0-1 BFS) to drop the $\log V$ factor.
- **Pattern:** 0-1 BFS.
- **Common Mistakes:**
  - Using a standard `queue` instead of `deque`, which fails when `0`-weight edges exist.
  - Pushing `0`-weight neighbors to the *back* instead of the *front*.
- **Interview Tips:** Mention that Dijkstra also works in $O(mn \log(mn))$, then present 0-1 BFS as the $O(mn)$ optimal improvement.
- **Related Concepts:** Minimum Cost to Make at Least One Valid Path in a Grid (LC 1368), Shortest Path in Binary Matrix (LC 1091).
