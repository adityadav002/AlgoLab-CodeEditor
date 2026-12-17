# Path With Minimum Effort

## A. Problem Information
- **ID:** L18 (Numeric ID: 241)
- **Title:** Path With Minimum Effort
- **Platform:** LeetCode (Problem 1631)
- **URL:** https://leetcode.com/problems/path-with-minimum-effort/
- **Topic(s):** Graphs, Shortest Path, Grid
- **Pattern:** P136 · Dijkstra (Primary), P43 · Binary Search on Answer (Secondary)
- **Difficulty:** Medium (Sheet Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Min-heap of (dist,node); skip stale entries; non-negative weights only.`
- **What You Learn:** `Dijkstra with a max-edge cost`
- **Complexity:** `O((V+E) log V)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given a 2D grid `heights` of size `rows x cols`, where `heights[r][c]` represents the height of cell `(r, c)`. Starting at the top-left cell `(0, 0)`, you want to reach the bottom-right cell `(rows - 1, cols - 1)` by moving in 4 cardinal directions (up, down, left, right).

The **effort** of a route is defined as the **maximum absolute difference in heights** between two consecutive cells of the route. The goal is to find the **minimum effort** required to travel from `(0, 0)` to `(rows - 1, cols - 1)`.

**Constraints:**
- `1 <= rows, cols <= 100`
- `1 <= heights[i][j] <= 10^6`

**Key Observations:**
1. Edge weights between adjacent cells `(r, c)` and `(nr, nc)` are non-negative: `w = |heights[r][c] - heights[nr][nc]| >= 0`.
2. Instead of summing edge weights along a path, the path cost is `max(path_cost_so_far, edge_weight)`.
3. Because `max(a, b) >= a` for all `b >= 0`, path costs are monotonically non-decreasing as we extend a path. This preserves Dijkstra's greedy property!

---

## D. Intuition
In standard Dijkstra's algorithm, we minimize the sum of edge weights along a path. Here, we want to minimize the *bottleneck* (maximum edge weight) along a path.

Because adding an edge with weight `w >= 0` can never decrease `max(current_effort, w)`, the minimum effort to reach any cell `(nr, nc)` via `(r, c)` is at least the minimum effort to reach `(r, c)`. Therefore, when the min-heap pops the cell `(r, c)` with the smallest effort `d`, no future path can ever reach `(r, c)` with a smaller effort. This makes Dijkstra's greedy selection completely valid.

---

## E. Optimal Approach
### Modified Dijkstra's Algorithm
1. Maintain a 2D array `effort[rows][cols]` initialized to `INT_MAX`, with `effort[0][0] = 0`.
2. Use a min-heap (`priority_queue`) storing tuples `(d, r, c)` ordered by `d`. Push `(0, 0, 0)`.
3. While the heap is not empty:
   - Pop `(d, r, c)`.
   - If `d > effort[r][c]`, skip it (stale entry).
   - If `(r, c) == (rows - 1, cols - 1)`, return `d` immediately (guaranteed optimal).
   - For each of the 4 neighbors `(nr, nc)`:
     - Compute `nextEffort = max(d, abs(heights[r][c] - heights[nr][nc]))`.
     - If `nextEffort < effort[nr][nc]`, update `effort[nr][nc] = nextEffort` and push `(nextEffort, nr, nc)`.

### Alternative: Binary Search on Answer + BFS/DFS
Since the answer lies in `[0, 10^6]`, we can binary search on the maximum allowed effort `mid` and run BFS/DFS to check if `(rows - 1, cols - 1)` is reachable using only edges with weight `<= mid`.
- **Trade-off:** Binary Search + BFS takes $O(R C \log(\max H))$, whereas Dijkstra takes $O(R C \log(R C))$ and often terminates early in practice without needing a known upper bound on heights.

---

## F. C++ Solution
The solution uses `std::priority_queue` with `std::greater<>` and structured bindings (C++17) for clean, readable Dijkstra traversal with early exit upon reaching the destination.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L18_path_with_minimum_effort/solution.cpp).

---

## G. Complexity Analysis
Let $V = R \cdot C$ be the number of cells and $E \le 4 R C$ be the number of edges.
- **Time Complexity:** $O((V + E) \log V) = O(R C \log(R C))$. Each cell can be pushed into the heap at most 4 times (once per neighbor), and each heap operation takes $O(\log V)$.
- **Auxiliary Space Complexity:** $O(V) = O(R C)$ for the `effort` matrix and the priority queue.
- **Total Space Complexity:** $O(R C)$ including the input grid.

---

## H. Dry Run
**Input:**
`heights = [[1, 2, 2], [3, 8, 2], [5, 3, 5]]`

1. Start: `effort[0][0] = 0`, `pq = [(0, 0, 0)]`.
2. Pop `(0, 0, 0)`:
   - Neighbor `(0, 1)`: `max(0, |1-2|) = 1` -> `effort[0][1] = 1`, push `(1, 0, 1)`.
   - Neighbor `(1, 0)`: `max(0, |1-3|) = 2` -> `effort[1][0] = 2`, push `(2, 1, 0)`.
3. Pop `(1, 0, 1)`:
   - Neighbor `(0, 2)`: `max(1, |2-2|) = 1` -> `effort[0][2] = 1`, push `(1, 0, 2)`.
   - Neighbor `(1, 1)`: `max(1, |2-8|) = 6` -> `effort[1][1] = 6`, push `(6, 1, 1)`.
4. Pop `(1, 0, 2)`:
   - Neighbor `(1, 2)`: `max(1, |2-2|) = 1` -> `effort[1][2] = 1`, push `(1, 1, 2)`.
5. Pop `(1, 1, 2)`:
   - Neighbor `(2, 2)`: `max(1, |2-5|) = 3` -> `effort[2][2] = 3`, push `(3, 2, 2)`.
6. Pop `(2, 1, 0)`:
   - Neighbor `(2, 0)`: `max(2, |3-5|) = 2` -> `effort[2][0] = 2`, push `(2, 2, 0)`.
7. Pop `(2, 2, 0)`:
   - Neighbor `(2, 1)`: `max(2, |5-3|) = 2` -> `effort[2][1] = 2`, push `(2, 2, 1)`.
8. Pop `(2, 2, 1)`:
   - Neighbor `(2, 2)`: `max(2, |3-5|) = 2 < 3` -> `effort[2][2] = 2`, push `(2, 2, 2)`.
9. Pop `(2, 2, 2)`: Destination reached! Return `2`.

---

## I. Edge Cases
- **1x1 Grid (`rows = 1, cols = 1`):** Start is already the destination; loop immediately pops `(0, 0, 0)` and returns `0`.
- **Uniform Heights:** All differences are `0`, so effort is `0`.
- **1D Grid (single row or single column):** Only 1 or 2 valid neighbors per cell; handled cleanly by bounds checks.

---

## J. Correctness Explanation
**Invariant:** Whenever a cell `(r, c)` is popped from the min-heap for the first time with value `d`, `d` is the true minimum effort among all paths from `(0, 0)` to `(r, c)`.

**Proof by Contradiction:** Suppose `(r, c)` is the first cell popped with a suboptimal value `d > opt(r, c)`. Consider an optimal path $P$ from `(0, 0)` to `(r, c)` with effort `opt(r, c)`. Let `(u_r, u_c) -> (v_r, v_c)` be the first edge on $P$ where `(u_r, u_c)` has already been popped (with optimal effort `opt(u)`) and `(v_r, v_c)` has not yet been popped. When `(u_r, u_c)` was popped, `(v_r, v_c)` was relaxed and pushed with value `<= max(opt(u), w(u, v)) <= opt(r, c) < d`. Thus `(v_r, v_c)` would be in the heap with key `< d` and would be popped before `(r, c)`, contradicting that `(r, c)` was popped next.

---

## K. Additional Learning Information
- **Key Takeaway:** Dijkstra's algorithm generalizes beyond path sums to any monotonic path-cost function $f(\text{cost}, w)$ where $f(\text{cost}, w) \ge \text{cost}$ (such as $\max$, $\text{sum}$ with non-negative weights, or product with factors $\ge 1$).
- **Pattern:** Bottleneck Shortest Path / Modified Dijkstra.
- **Common Mistakes:**
  - Marking a cell visited when *pushing* to the heap instead of when *popping* (leads to suboptimal answers if a better path is found later).
  - Forgetting to skip stale heap entries (`if (d > effort[r][c]) continue;`).
- **Interview Tips:** Mention both Dijkstra and Binary Search + BFS, and compare their complexities ($O(RC \log(RC))$ vs $O(RC \log(\max H))$).
- **Related Concepts:** Swim in Rising Water (LC 778), Path With Maximum Minimum Value (LC 1102), Kruskal's MST (minimum bottleneck spanning tree).
