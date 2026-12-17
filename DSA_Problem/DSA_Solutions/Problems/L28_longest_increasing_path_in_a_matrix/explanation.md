# L28: Longest Increasing Path in a Matrix

## A. Problem Information
- **ID:** L28 (No. 251)
- **Title:** Longest Increasing Path in a Matrix
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/longest-increasing-path-in-a-matrix/
- **Topic(s):** Graphs, Dynamic Programming, DFS, Memoization, Topological Sort
- **Pattern:** P145 · Shortest Path in DAG / DAG DP (Secondary: P150 · 1D DP)
- **Difficulty:** Hard (Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** Process nodes in topological order (or memoised DFS) and relax edges.
- **What You Learn:** Memoized DFS on a DAG
- **Complexity:** `O(V+E)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an `m x n` integer matrix `matrix`, return the length of the **longest strictly increasing path** in `matrix`.
From each cell, you can move in four directions: up, down, left, or right. You may **not** move diagonally or move outside the boundary (no wrap-around).

- **Input:** `vector<vector<int>>& matrix`
- **Output:** `int` — maximum number of cells in a strictly increasing path.
- **Constraints:**
  - `m == matrix.length`, `n == matrix[i].length`
  - `1 <= m, n <= 200`
  - `0 <= matrix[i][j] <= 2^31 - 1`
- **Key Observations:**
  1. Because consecutive cells in a path must have **strictly increasing** values (`matrix[nr][nc] > matrix[r][c]`), a path can never revisit a cell.
  2. Modeling each cell as a vertex and drawing a directed edge `(r, c) -> (nr, nc)` whenever `matrix[nr][nc] > matrix[r][c]` produces a **Directed Acyclic Graph (DAG)**.
  3. Thus, we do not need a `visited` set to prevent cycles during DFS; memoizing the longest path starting from each cell is sufficient.

---

## D. Intuition
A naive DFS from every cell explores overlapping subpaths repeatedly, leading to exponential time complexity. However, the longest strictly increasing path starting at cell `(r, c)` depends **only** on `(r, c)` itself and its larger neighbors — it never depends on how we arrived at `(r, c)`.

Because edges only go from smaller values to larger values, there are no cycles. Once we compute `memo[r][c]` (the length of the longest increasing path starting at `(r, c)`), it is fixed forever and can be reused in `O(1)` time.

---

## E. Optimal Approach
1. **State Definition:** Let `memo[r][c]` be the length of the longest strictly increasing path starting at cell `(r, c)`. Initialize `memo` to `0` (meaning uncomputed).
2. **Transition (Memoized DFS):**
   - If `memo[r][c] != 0`, return `memo[r][c]`.
   - Otherwise, initialize `best = 1` (the cell itself forms a path of length 1).
   - For each of the 4 cardinal neighbors `(nr, nc)`:
     - If `(nr, nc)` is in bounds and `matrix[nr][nc] > matrix[r][c]`, update `best = max(best, 1 + dfs(nr, nc))`.
   - Store `memo[r][c] = best` and return `best`.
3. **Answer:** Iterate over all `(r, c)` and take the maximum of `dfs(r, c)`.

**Alternative (Kahn's Topological Sort / Peeling Onion):**
Compute the in-degree of every cell (number of smaller neighbors). Start a BFS queue with all cells of in-degree `0` (local minima) and peel layer by layer; the number of BFS layers equals the longest path length. Both approaches are `O(m * n)` time and space; memoized DFS is concise and avoids building an explicit in-degree graph.

---

## F. C++ Solution
Uses a C++17 generic recursive lambda `dfs` with `memo[m][n]` initialized to `0`, avoiding cycle checks due to the strict inequality DAG property.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L28_longest_increasing_path_in_a_matrix/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(m * n)`. There are `V = m * n` cells and at most `E = 4 * m * n` directed edges. Each cell's `dfs` body executes at most once because of memoization, and each edge is inspected at most once.
- **Auxiliary Space:** `O(m * n)` for the `memo` table and up to `O(m * n)` for the recursion call stack in the worst case (e.g., a snake-like strictly increasing matrix).
- **Total Space:** `O(m * n)` (including input matrix).

---

## H. Dry Run
Matrix:
```
[
  [9, 9, 4],
  [6, 6, 8],
  [2, 1, 1]
]
```
- `dfs(0,0)` (val 9): no larger neighbor -> `memo[0][0] = 1`
- `dfs(0,1)` (val 9): no larger neighbor -> `memo[0][1] = 1`
- `dfs(0,2)` (val 4): neighbors `9` (val 1), `8` -> `dfs(1,2)` (val 8, no larger neighbor -> `1`) -> `memo[0][2] = 2`
- `dfs(1,0)` (val 6): neighbor `9` -> `1 + memo[0][0] = 2`
- `dfs(2,1)` (val 1): neighbors `6` (`memo=2`), `2` -> `dfs(2,0)` (val 2 -> `6` -> `9`, length `3`). So `memo[2][1] = 1 + 3 = 4`.
- Maximum across all cells is `4` (path `1 -> 2 -> 6 -> 9`).

---

## I. Edge Cases
1. **`1 x 1` matrix:** Returns `1`.
2. **All elements equal:** No valid moves exist; every cell returns `1`.
3. **Strictly increasing snake of length `m * n`:** Recursion depth reaches `m * n <= 40,000`, which is well within standard stack limits.
4. **Extreme values (`0` to `2^31 - 1`):** Direct `<` / `>` comparison avoids any subtraction overflow.

---

## J. Correctness Explanation
**DAG Invariant:** Define a directed graph `G = (V, E)` where `V` is the set of cells and `(u, v) in E` iff `u` and `v` are adjacent and `matrix[v] > matrix[u]`. Since `matrix` values strictly increase along every directed edge, `G` cannot contain any cycle.
By induction on topological order (or decreasing `matrix` value), `dfs(u)` computes the exact longest path starting at `u` because every neighbor `v` has `matrix[v] > matrix[u]`, so `dfs(v)` strictly terminates in fewer steps and returns the true longest path from `v`. Taking `1 + max(dfs(v))` over all out-neighbors `v` yields the optimal value for `u`.

---

## K. Additional Learning Information
- **Key Takeaway:** Whenever a grid transition requires strict monotonicity (increasing or decreasing), the state space forms a DAG, enabling memoized DFS without a `visited` array.
- **Pattern:** DAG Longest Path (`dp[u] = 1 + max(dp[v])`).
- **Common Mistakes:**
  - Using `>=` instead of `>`, which introduces cycles between equal values.
  - Forgetting memoization (exponential blowup).
  - Running `visited` tracking globally instead of per-path or using memoization.
- **Interview Tips:** Mention both memoized DFS and Kahn's topological sort; note why `visited` is unnecessary.
- **Related Concepts:** Longest Path in a DAG, Topological Sort, Kahn's Algorithm, Grid DP.
