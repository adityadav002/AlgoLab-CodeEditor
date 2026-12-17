# L04 · Number of Islands

## A. Problem Information
- **ID:** L04
- **Title:** Number of Islands
- **Platform:** LeetCode (200)
- **URL:** https://leetcode.com/problems/number-of-islands/
- **Topic(s):** Graph, BFS, DFS, Matrix, Union-Find
- **Pattern:** P132 · Connected Components (Primary), P144 · Grid Graphs (Secondary)
- **Difficulty:** Medium (Excel Level: Easy)

---

## B. Original Information from Excel
- **Approach:** Launch a traversal from every unvisited node and count the launches.
- **Hint / What You Learn:** Component counting
- **Expected Complexity:** O(V+E)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an $m \times n$ 2D binary grid `grid` where `'1'` represents land and `'0'` represents water, return the **number of islands**. An island is surrounded by water and formed by connecting adjacent lands horizontally or vertically (4-directionally).

**Constraints (LeetCode 200):**
- $1 \le m, n \le 300$
- `grid[i][j]` is `'0'` or `'1'`.

---

## D. Intuition
Each `'1'` cell is a vertex in an implicit grid graph, with edges between 4-directionally adjacent `'1'` cells. Counting islands is literally counting **connected components** of `'1'`s: iterate over every cell, and whenever we find an unvisited `'1'`, increment `islands` and run a traversal (BFS or DFS) to mark the entire connected component as visited (e.g., sinking `'1'` to `'0'`).

---

## E. Optimal Approach
1. Iterate `r` from `0` to `rows - 1` and `c` from `0` to `cols - 1`.
2. When `grid[r][c] == '1'`:
   - Increment `islands`.
   - Mark `grid[r][c] = '0'` and push `(r, c)` into a `queue`.
   - While the queue is non-empty, pop `(cr, cc)` and check its 4 neighbors `(nr, nc)`. For each in-bounds neighbor with `grid[nr][nc] == '1'`, mark it `'0'` and push it.
3. Return `islands`.

*(Using iterative BFS avoids call-stack overflow on worst-case $300 \times 300$ snake-like grids.)*

---

## F. C++ Solution
Implemented in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L04_number_of_islands/solution.cpp).
Uses iterative BFS and sinks visited land cells in-place (`'1'` -> `'0'`).

---

## G. Complexity Analysis
- **Time Complexity:** $O(m \cdot n)$ — each cell is visited and enqueued at most once.
- **Auxiliary Space:** $O(\min(m, n))$ — maximum size of the BFS queue for a grid traversal (diagonal wavefront).
- **Total Space:** $O(m \cdot n)$ including input `grid`.

---

## H. Dry Run
Grid:
```
1 1 0
0 1 0
0 0 1
```
1. `(0,0) == '1'`: `islands = 1`, BFS sinks `(0,0) -> (0,1) -> (1,1)`.
2. Next `'1'` encountered is `(2,2)`: `islands = 2`, BFS sinks `(2,2)`.
3. Scan finishes -> return `2`.

---

## I. Edge Cases
- **All water (`'0'`s):** Returns `0`.
- **All land (`'1'`s):** Returns `1`.
- **$1 \times 1$ grid:** Returns `1` if `'1'`, `0` if `'0'`.
- **Input immutability:** If modifying `grid` is disallowed in an interview, use a `vector<vector<bool>> visited(rows, vector<bool>(cols, false))`.

---

## J. Correctness Explanation
Each BFS call marks and explores the exact connected component of `'1'` cells containing `(r, c)`. Because all cells in that component are turned into `'0'` before the outer loop resumes, no component can be counted more than once, and every `'1'` cell is eventually visited. Hence `islands` equals the exact number of connected components.

---

## K. Additional Learning Information
- **Key Takeaway:** Connected components = loop over all nodes + launch DFS/BFS on unvisited nodes + count launches.
- **Pattern:** P132 · Connected Components & P144 · Grid Graphs.
- **Common Mistakes:**
  - Marking cells `'0'` when popping from the BFS queue instead of when pushing (causes duplicate pushes and TLE/MLE).
  - Confusing `'1'` (char) with `1` (int).
- **Interview Tips:** Ask the interviewer whether modifying the input `grid` in-place is permitted.
- **Related Concepts:** Max Area of Island (LeetCode 695), Number of Distinct Islands (LeetCode 694).
