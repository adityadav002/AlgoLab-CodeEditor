# L05 · Max Area of Island

## A. Problem Information
- **ID:** L05
- **Title:** Max Area of Island
- **Platform:** LeetCode (695)
- **URL:** https://leetcode.com/problems/max-area-of-island/
- **Topic(s):** Graph, DFS, BFS, Matrix
- **Pattern:** P131 · DFS
- **Difficulty:** Medium (Excel Level: Medium)

---

## B. Original Information from Excel
- **Approach:** Recursion/stack with a visited set; use for components, reachability and paths.
- **Hint / What You Learn:** Component size
- **Expected Complexity:** O(V+E)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an $m \times n$ binary matrix `grid` where `1` represents land and `0` represents water, an island is a 4-directionally connected group of `1`s. Return the **maximum area** (number of cells) of an island in `grid`. If there is no island, return `0`.

**Constraints (LeetCode 695):**
- $1 \le m, n \le 50$
- `grid[i][j]` is `0` or `1`.

---

## D. Intuition
This builds directly on connected components: instead of just counting how many components exist, we measure the **size** of each component during its DFS traversal and track the maximum size seen. Marking visited cells as `0` in-place ensures each land cell is counted once.

---

## E. Optimal Approach
1. Initialize `maxArea = 0`.
2. Scan every cell `(r, c)` in `grid`:
   - If `grid[r][c] == 1`, call `dfs(grid, r, c)` and update `maxArea = max(maxArea, area)`.
3. Inside `dfs(grid, r, c)`:
   - Return `0` if out of bounds or `grid[r][c] == 0`.
   - Set `grid[r][c] = 0`.
   - Return `1 + dfs(up) + dfs(down) + dfs(left) + dfs(right)`.
4. Return `maxArea`.

---

## F. C++ Solution
Implemented in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L05_max_area_of_island/solution.cpp).
Uses recursive 4-directional DFS that sinks visited `1`s to `0` and returns the component's cell count.

---

## G. Complexity Analysis
- **Time Complexity:** $O(m \cdot n)$ — every cell is visited at most once.
- **Auxiliary Space:** $O(m \cdot n)$ — worst-case recursion stack depth when the entire grid is `1`s (at most $50 \times 50 = 2500$ frames).
- **Total Space:** $O(m \cdot n)$.

---

## H. Dry Run
Grid:
```
0 1 1
0 0 0
1 1 1
```
1. `(0, 1) == 1`: `dfs(0, 1)` visits `(0, 1)` and `(0, 2)`, returns `2`. `maxArea = 2`.
2. `(2, 0) == 1`: `dfs(2, 0)` visits `(2, 0)`, `(2, 1)`, `(2, 2)`, returns `3`. `maxArea = max(2, 3) = 3`.
3. Return `3`.

---

## I. Edge Cases
- **All `0`s:** `maxArea` stays `0`, returns `0`.
- **All `1`s:** Returns `m * n`.
- **$1 \times 1$ grid:** Returns `1` or `0`.

---

## J. Correctness Explanation
Each `dfs(r, c)` call explores the exact connected component of `1`s containing `(r, c)`, setting each visited cell to `0` before recursing so no cell is double-counted. The return value is therefore the exact cardinality of that component, and taking the maximum over all components yields the largest island area.

---

## K. Additional Learning Information
- **Key Takeaway:** Return component size directly from `dfs` (`1 + sum of neighbor calls`) to keep component-size problems concise.
- **Pattern:** P131 · DFS (Component Size).
- **Common Mistakes:**
  - Counting diagonal neighbors (only 4-directional counts).
  - Forgetting to mark `grid[r][c] = 0` before recursing, causing infinite recursion.
- **Interview Tips:** Mention that if `grid` must remain unmodified, use a separate `visited` boolean matrix.
- **Related Concepts:** Number of Islands (LeetCode 200), Making A Large Island (LeetCode 827).
