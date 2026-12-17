# L14 · Number of Provinces

## A. Problem Information
- **ID:** L14 (Numeric ID: 237)
- **Title:** Number of Provinces
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/number-of-provinces/
- **Topic(s):** Graphs, Connected Components, DFS, Union-Find
- **Pattern:** P132 · Connected Components (Secondary: P135 · Union-Find (DSU))
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Launch a traversal from every unvisited node and count the launches.
- **What You Learn:** DFS vs DSU
- **Complexity:** O(V+E)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
There are `n` cities, some of which are directly connected. You are given an `n x n` adjacency matrix `isConnected` where `isConnected[i][j] == 1` if city `i` and city `j` are directly connected, and `0` otherwise. A **province** is a group of directly or indirectly connected cities. Return the total number of provinces.

- **Constraints:**
  - `1 <= n <= 200`
  - `isConnected[i][j]` is `0` or `1`.
  - `isConnected[i][i] == 1`
  - `isConnected[i][j] == isConnected[j][i]`
- **Key Observations:**
  - Each province is simply one **connected component** in the undirected graph.
  - Because the graph is given as an adjacency matrix, scanning all `n` neighbors of a node takes $O(n)$ time, so a full traversal takes $O(n^2)$ time (which is $O(V + E)$ when $E = O(V^2)$ for a matrix representation).

## D. Intuition
Iterate through all cities `0 .. n - 1`. Whenever we see an unvisited city, it must belong to a new, undiscovered province. Increment the province counter and launch a DFS (or BFS) to mark every city reachable from it as visited so none of them are counted again.

## E. Optimal Approach
1. Create `visited` boolean array of size `n`, initialized to `false`, and `provinces = 0`.
2. For `i = 0` to `n - 1`:
   - If `!visited[i]`:
     - Increment `provinces`.
     - Run `dfs(i)` to mark `i` and all cities reachable from `i` via `isConnected[u][v] == 1` as visited.
3. Return `provinces`.

- **Alternative / Trade-off (DFS vs DSU):**
  - **DFS/BFS:** $O(n^2)$ time, $O(n)$ space, minimal constant factor, ideal when the whole adjacency matrix is given upfront.
  - **Union-Find (DSU):** Iterate over `i < j` where `isConnected[i][j] == 1` and union `(i, j)`, decrementing `components` from `n`. Also $O(n^2 \cdot \alpha(n))$ time and $O(n)$ space, and preferred when edges arrive dynamically as a stream.

## F. C++ Solution
Uses recursive DFS with a `visited` array to count connected components in the adjacency matrix.

See [`solution.cpp`](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L14_number_of_provinces/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n^2)$. Each of the `n` nodes is visited once, and for each node we scan its `n`-element row in `isConnected`. (For a general adjacency list, this is $O(V + E)$.)
- **Auxiliary Space:** $O(n)$ for `visited` and the DFS recursion stack.
- **Total Space:** $O(n^2)$ including the input matrix.

## H. Dry Run
Input: `isConnected = [[1,1,0],[1,1,0],[0,0,1]]` (`n = 3`)
1. `visited = [false, false, false]`, `provinces = 0`.
2. `i = 0`: `!visited[0]` → `provinces = 1`, `dfs(0)` marks `0` and `1` visited.
3. `i = 1`: `visited[1]` is `true` → skip.
4. `i = 2`: `!visited[2]` → `provinces = 2`, `dfs(2)` marks `2` visited.
5. Return `2`.

## I. Edge Cases
- **Single city (`[[1]]`):** Returns `1`.
- **All disconnected cities (identity matrix):** Returns `n`.
- **All connected cities (all `1`s):** Returns `1`.

## J. Correctness Explanation
Each call to `dfs(i)` explores the exact connected component containing vertex `i` and marks all vertices in that component as `visited`. Since connected components partition the vertex set, subsequent iterations of the outer loop skip all remaining vertices of that component and only trigger `dfs` once per distinct component. Hence `provinces` equals the exact number of connected components.

## K. Additional Learning Information
- **Key Takeaway:** Counting connected components is as simple as counting how many times a traversal is launched from unvisited nodes.
- **Pattern:** `P132 · Connected Components`, `P135 · Union-Find (DSU)`.
- **Common Mistakes:**
  - Assuming `isConnected` is an adjacency list instead of an `n x n` adjacency matrix.
  - Forgetting `visited[u] = true` before recursing, causing infinite recursion on undirected edges (`u -> v -> u`).
- **Interview Tips:** Compare DFS/BFS vs DSU: both are $O(n^2)$ here, but DSU shines for dynamic edge additions.
- **Related Concepts:** Number of Connected Components in an Undirected Graph (LC 323), Number of Islands (LC 200).
