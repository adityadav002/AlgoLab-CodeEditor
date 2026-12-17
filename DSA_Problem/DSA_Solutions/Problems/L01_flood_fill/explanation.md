# L01 · Flood Fill

## A. Problem Information
- **ID:** L01
- **Title:** Flood Fill
- **Platform:** LeetCode (733)
- **URL:** https://leetcode.com/problems/flood-fill/
- **Topic(s):** Graph, DFS, BFS, Matrix
- **Pattern:** P131 · DFS (Primary), P144 · Grid Graphs (Secondary)
- **Difficulty:** Easy (Excel Level: Foundation)

---

## B. Original Information from Excel
- **Approach:** Recursion/stack with a visited set; use for components, reachability and paths.
- **Hint / What You Learn:** Grid DFS
- **Expected Complexity:** O(V+E)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an $m \times n$ integer grid `image`, a starting pixel `(sr, sc)`, and a target `color`, perform a **flood fill**:
- Replace the color of `(sr, sc)` and all 4-directionally connected pixels that have the **same initial color** as `image[sr][sc]` with `color`.
- Return the modified `image`.

**Constraints (LeetCode 733):**
- $1 \le m, n \le 50$
- $0 \le \text{image}[i][j], \text{color} < 2^{16}$
- $0 \le sr < m$, $0 \le sc < n$

**Key Observations:**
- If `image[sr][sc] == color`, no pixels need to be changed; we must return immediately to avoid infinite recursion (since recoloring acts as our "visited" marker).

---

## D. Intuition
A 2D grid is an implicit graph where each cell `(r, c)` is a vertex and edges connect 4-directionally adjacent cells sharing the same original color. Starting from `(sr, sc)`, a simple DFS (or BFS) visits every reachable pixel with `origColor` and recolors it to `newColor`. Because `origColor != newColor`, changing a cell's value in-place immediately marks it as visited without needing a separate `visited` matrix.

---

## E. Optimal Approach
1. Record `origColor = image[sr][sc]`.
2. If `origColor == color`, return `image` immediately.
3. Run recursive `dfs(image, sr, sc, origColor, color)`:
   - Return if `(r, c)` is out of bounds or `image[r][c] != origColor`.
   - Set `image[r][c] = newColor`.
   - Recurse on the 4 neighbors: `(r - 1, c)`, `(r + 1, c)`, `(r, c - 1)`, `(r, c + 1)`.
4. Return `image`.

---

## F. C++ Solution
Implemented in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L01_flood_fill/solution.cpp).
Performs an in-place 4-directional grid DFS with an upfront `origColor == color` guard.

---

## G. Complexity Analysis
- **Time Complexity:** $O(m \cdot n)$ (i.e., $O(V + E)$ where $V = m \cdot n$ and $E \le 4V$) — each pixel is visited and recolored at most once.
- **Auxiliary Space:** $O(m \cdot n)$ — worst-case recursion call stack depth when all pixels have the same color.
- **Total Space:** $O(m \cdot n)$.

---

## H. Dry Run
`image = [[1,1,1],[1,1,0],[1,0,1]]`, `sr = 1, sc = 1, color = 2`:
1. `origColor = 1 != 2`.
2. Visit `(1, 1)` -> set to `2`.
3. Neighbors with `1`: `(0, 1)`, `(1, 0)` (while `(2, 1)` and `(1, 2)` are `0`, skipped).
4. DFS spreads through `(0, 1) -> (0, 0), (0, 2)` and `(1, 0) -> (2, 0)`.
5. `(2, 2)` has value `1` but is diagonally separated by `0`s, so it remains `1`.
6. Final `image`: `[[2,2,2],[2,2,0],[2,0,1]]`.

---

## I. Edge Cases
- **`origColor == color`:** Early return prevents infinite recursion.
- **$1 \times 1$ grid:** Recolors the single pixel and returns.
- **Isolated starting pixel:** Only `image[sr][sc]` changes.

---

## J. Correctness Explanation
By induction on the DFS call tree, `dfs` only enters cells that are 4-directionally connected to `(sr, sc)` via cells of `origColor`. Because `origColor != color`, every visited cell is permanently changed to `color` before recursing, guaranteeing termination (each cell is visited at most once) and completeness (every cell in the connected component of `origColor` containing `(sr, sc)` is reached).

---

## K. Additional Learning Information
- **Key Takeaway:** When modifying a grid in-place to mark visited cells, always guard against the no-op case (`oldValue == newValue`).
- **Pattern:** P131 · DFS & P144 · Grid Graphs.
- **Common Mistakes:**
  - Omitting `if (origColor == color) return image;`, causing stack overflow / infinite loop.
  - Using 8-directional movement instead of 4-directional.
- **Interview Tips:** Mention that for huge grids ($10^3 \times 10^3$), an iterative BFS/DFS with an explicit queue/stack avoids call-stack overflow.
- **Related Concepts:** Number of Islands (LeetCode 200), Surrounded Regions (LeetCode 130).
