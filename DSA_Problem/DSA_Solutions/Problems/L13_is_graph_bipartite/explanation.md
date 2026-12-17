# L13 · Is Graph Bipartite?

## A. Problem Information
- **ID:** L13 (Numeric ID: 236)
- **Title:** Is Graph Bipartite?
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/is-graph-bipartite/
- **Topic(s):** Graphs, BFS, DFS, Bipartite Graph
- **Pattern:** P140 · Bipartite Check
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** 2-colour with BFS/DFS across ALL components; same colour on an edge => not bipartite.
- **What You Learn:** Two-coloring
- **Complexity:** O(V+E)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an undirected graph represented as an adjacency list `graph` of `n` nodes (`0` to `n - 1`), return `true` if and only if the graph is **bipartite** — meaning its vertices can be partitioned into two disjoint sets $A$ and $B$ such that every edge connects a vertex in $A$ to a vertex in $B$.

- **Constraints:**
  - `graph.length == n`, `1 <= n <= 100`
  - `0 <= graph[u].length < n`
  - `0 <= graph[u][i] <= n - 1`
  - No self-edges (`u` not in `graph[u]`) and no duplicate edges.
  - The graph may be **disconnected**.
- **Key Observations:**
  - A graph is bipartite iff it is **2-colorable** (which is also equivalent to having **no odd-length cycles**).
  - Because the graph may have multiple connected components, we must check every unvisited node as a potential starting point.

## D. Intuition
Assign color `0` to an arbitrary starting node of a component. Every neighbor must receive the opposite color (`1`), their neighbors must receive `0`, and so on. If we ever encounter an edge `(u, v)` where `v` is already colored with the same color as `u`, a conflict (odd cycle) exists and the graph is not bipartite.

## E. Optimal Approach
1. Initialize `color` array of size `n` with `-1` (uncolored).
2. Loop `start` from `0` to `n - 1`:
   - If `color[start] != -1`, skip (already colored as part of an earlier component).
   - Set `color[start] = 0` and push `start` into queue `q`.
   - While `q` is not empty:
     - Pop `u`.
     - For each neighbor `v` in `graph[u]`:
       - If `color[v] == -1`, set `color[v] = 1 - color[u]` and push `v` to `q`.
       - Else if `color[v] == color[u]`, return `false`.
3. Return `true`.

- **Alternative / Trade-off:** DFS 2-coloring or Union-Find (grouping a node's neighbors together) also works. BFS is iterative, simple, and runs in optimal $O(V + E)$ time.

## F. C++ Solution
Uses iterative BFS 2-coloring across all connected components with `color` values `-1`, `0`, `1`.

See [`solution.cpp`](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L13_is_graph_bipartite/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(V + E)$, where $V = n$ and $E$ is the total number of undirected edges. Each node is colored once and each adjacency entry is checked once.
- **Auxiliary Space:** $O(V)$ for the `color` array and BFS queue.
- **Total Space:** $O(V + E)$ including the input adjacency list.

## H. Dry Run
Input: `graph = [[1,2,3],[0,2],[0,1,3],[0,2]]`
1. `start = 0`: `color[0] = 0`, `q = [0]`.
2. Pop `0`: neighbors `1, 2, 3` get `color = 1`, `q = [1, 2, 3]`.
3. Pop `1`: neighbor `0` has `color 0` (ok), neighbor `2` has `color 1 == color[1]` → **conflict!**
4. Returns `false`.

## I. Edge Cases
- **Disconnected graph with isolated nodes (`graph = [[], []]`):** Isolated nodes have no edges and are trivially 2-colorable; returns `true`.
- **Single node (`graph = [[]]`):** Returns `true`.
- **Disconnected graph where component 1 is bipartite and component 2 is an odd cycle:** Outer loop visits component 2 and returns `false`.

## J. Correctness Explanation
**Theorem:** A graph is bipartite iff it contains no odd cycle, iff it is 2-colorable.
In any connected component, once `color[start]` is fixed to `0`, the color of every other node reachable from `start` is uniquely forced along any path (alternating `0` and `1`). Thus, if a valid 2-coloring exists for that component, BFS will find it; if not, BFS will inevitably encounter an edge with identical endpoint colors and return `false`.

## K. Additional Learning Information
- **Key Takeaway:** 2-coloring with BFS/DFS across all components is the canonical $O(V + E)$ test for bipartiteness / odd cycles.
- **Pattern:** `P140 · Bipartite Check`.
- **Common Mistakes:**
  - Only running BFS from node `0` and forgetting disconnected components.
  - Initializing `color` to `0` instead of `-1` (confusing uncolored with color `0`).
- **Interview Tips:** Mention the equivalence: Bipartite $\iff$ 2-colorable $\iff$ No odd-length cycles.
- **Related Concepts:** Possible Bipartition (LC 886), Shortest Cycle in a Graph (LC 2608).
