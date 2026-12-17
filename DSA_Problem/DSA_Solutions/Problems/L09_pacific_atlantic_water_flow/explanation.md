# L09 · Pacific Atlantic Water Flow

## A. Problem Information
- **ID:** L09 (Numeric ID: 232)
- **Title:** Pacific Atlantic Water Flow
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/pacific-atlantic-water-flow/
- **Topic(s):** Graphs, Matrix, BFS, DFS
- **Pattern:** P143 · Multi-Source BFS (Secondary: P131 · DFS)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Push ALL sources at distance 0, then run a single BFS.
- **What You Learn:** Reverse search from borders
- **Complexity:** O(V+E)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an `m x n` matrix `heights` where `heights[r][c]` represents the height above sea level of cell `(r, c)`:
- The **Pacific Ocean** touches the top (`r = 0`) and left (`c = 0`) edges.
- The **Atlantic Ocean** touches the bottom (`r = m - 1`) and right (`c = n - 1`) edges.
- Rainwater can flow from a cell to an adjacent (4-directional) cell if the neighbor's height is **less than or equal to** the current cell's height.
- Return a list of all coordinates `[r, c]` from which water can flow to **both** the Pacific and Atlantic oceans.

- **Constraints:**
  - `1 <= m, n <= 200`
  - `0 <= heights[r][c] <= 10^5`
- **Key Observations:**
  - Searching forward from each cell `(r, c)` to see if it reaches both oceans takes $O((m \cdot n)^2)$ time.
  - Reversing the flow: water flows downhill (`curr >= next`), so searching **uphill** from the ocean borders (`next >= curr`) finds all cells that can drain into that ocean in a single pass.

## D. Intuition
Instead of asking "which oceans can cell `(r, c)` reach?", ask "which cells can the Pacific reach if water flows uphill, and which cells can the Atlantic reach if water flows uphill?". The answer is simply the intersection of those two reachable sets.

## E. Optimal Approach
1. Create two boolean matrices `pac` and `atl` of size `m x n`, initialized to `false`.
2. Initialize two queues `qPac` and `qAtl`:
   - Push all top-row (`r = 0`) and left-column (`c = 0`) cells into `qPac` and mark them `true` in `pac` (avoiding duplicate push of `(0, 0)`).
   - Push all bottom-row (`r = m - 1`) and right-column (`c = n - 1`) cells into `qAtl` and mark them `true` in `atl` (avoiding duplicate push of `(m - 1, n - 1)`).
3. Run Multi-Source BFS for `qPac` (and separately for `qAtl`), moving to unvisited 4-directional neighbor `(nr, nc)` only when `heights[nr][nc] >= heights[r][c]`.
4. Collect all `(r, c)` where `pac[r][c] && atl[r][c]` and return them.

- **Alternative / Trade-off:** Multi-source DFS from the borders achieves the same $O(m \cdot n)$ complexity with recursion stack instead of a queue. BFS avoids any recursion depth limit issues.

## F. C++ Solution
Uses two Multi-Source BFS traversals (via a reusable lambda) starting from the Pacific and Atlantic borders respectively, then intersects the visited grids.

See [`solution.cpp`](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L09_pacific_atlantic_water_flow/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(m \cdot n)$. Each cell is visited at most once in the Pacific BFS and at most once in the Atlantic BFS, with 4 neighbor checks per visit.
- **Auxiliary Space:** $O(m \cdot n)$ for `pac`, `atl`, and the BFS queues.
- **Total Space:** $O(m \cdot n)$ including the output list.

## H. Dry Run
Input: `heights = [[1,2,2],[3,2,3],[2,4,5]]` (`3 x 3`)
1. **Pacific borders:** `(0,0), (0,1), (0,2), (1,0), (2,0)` marked in `pac`.
   - From `(0,1)=2` → `(1,1)=2` (2>=2).
   - From `(0,2)=2` → `(1,2)=3` (3>=2) → `(2,2)=5` (5>=3).
   - From `(1,0)=3` → `(2,0)=2` (already), `(1,1)=2` (no).
   - From `(2,0)=2` → `(2,1)=4` (4>=2) → `(2,2)=5`.
   - `pac` reaches: `(0,0),(0,1),(0,2),(1,0),(1,1),(1,2),(2,0),(2,1),(2,2)`.
2. **Atlantic borders:** `(0,2), (1,2), (2,2), (2,0), (2,1)` marked in `atl`.
   - From `(2,0)=2` → `(1,0)=3` (3>=2).
   - From `(2,1)=4` → no higher unvisited neighbors.
   - From `(0,2)=2` → `(0,1)=2` (2>=2).
   - `atl` reaches: `(0,1),(0,2),(1,0),(1,2),(2,0),(2,1),(2,2)`.
3. **Intersection:** `[[0,2],[1,0],[1,2],[2,0],[2,1],[2,2]]` (plus `[0,1]` since `2>=2`).

## I. Edge Cases
- **`1 x 1` grid:** The single cell touches both Pacific and Atlantic borders, so it is always returned.
- **`1 x n` or `m x 1` grid:** Every cell touches both oceans (top & bottom, or left & right), so all cells are returned.
- **Flat grid (all equal heights):** Every cell can reach both oceans because `>=` allows flow across equal heights.

## J. Correctness Explanation
A cell `(r, c)` can drain into an ocean if and only if there is a path `(r, c) = p_0, p_1, ..., p_k` to a border cell `p_k` such that `heights[p_i] >= heights[p_{i+1}]` for all $0 \le i < k$. Reading this path in reverse (`p_k, ..., p_0`), it is a valid uphill path starting from a border cell `p_k` where `heights[p_{i}] <= heights[p_{i-1}]`, i.e., `next >= curr`. BFS from all border cells of an ocean explores all and only such reverse paths, so `pac[r][c]` is true iff `(r, c)` can reach the Pacific, and similarly for `atl[r][c]`.

## K. Additional Learning Information
- **Key Takeaway:** Reverse reachability from target borders turns an $O((mn)^2)$ multi-destination problem into two $O(mn)$ Multi-Source BFS/DFS traversals.
- **Pattern:** `P143 · Multi-Source BFS`, `P131 · DFS`.
- **Common Mistakes:**
  - Using `>` instead of `>=` when checking uphill flow (equal heights do allow flow).
  - Forgetting to deduplicate corner cells `(0, 0)` and `(m - 1, n - 1)` when seeding the queues (harmless if `vis` is checked, but cleaner to guard).
- **Interview Tips:** Clearly explain why reversing the inequality (`heights[nr][nc] >= heights[r][c]`) is equivalent to water flowing downhill toward the ocean.
- **Related Concepts:** Surrounded Regions (LC 130), Number of Enclaves (LC 1020).
