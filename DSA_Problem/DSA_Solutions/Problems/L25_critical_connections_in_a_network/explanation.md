# Critical Connections in a Network

## A. Problem Information
- **ID:** L25 (Numeric ID: 248)
- **Title:** Critical Connections in a Network
- **Platform:** LeetCode (Problem 1192)
- **URL:** https://leetcode.com/problems/critical-connections-in-a-network/
- **Topic(s):** Graphs, DFS, Bridges / Tarjan's Algorithm
- **Pattern:** P142 · Bridges / Articulation Points
- **Difficulty:** Hard (Sheet Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** `DFS with discovery + low-link; edge (u,v) is a bridge if low[v] > disc[u].`
- **What You Learn:** `Low-link values`
- **Complexity:** `O(V+E)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
There are `n` servers numbered `0` to `n - 1` connected by undirected server-to-server `connections` forming a connected network. A **critical connection** (bridge) is a connection that, if removed, will make some servers unable to reach some other servers. Return all critical connections in any order.

**Constraints:**
- `2 <= n <= 10^5`
- `n - 1 <= connections.length <= 10^5`
- `0 <= a_i, b_i <= n - 1`, `a_i != b_i`
- No repeated connections (simple undirected graph).

**Key Observations:**
1. An edge `(u, v)` is a bridge if and only if it does **not** lie on any cycle.
2. In a DFS tree of an undirected graph, every non-tree edge is a **back-edge** connecting a descendant to an ancestor.
3. Using Tarjan's bridge-finding algorithm, we can find all bridges in a single $O(V + E)$ DFS pass.

---

## D. Intuition
During DFS, we assign each node `u` a discovery timestamp `disc[u]`. We also compute `low[u]`, the **earliest discovery time** of any node reachable from `u`'s DFS subtree using at most one back-edge.

Consider a tree edge `(u, v)` where `u` is the parent of `v`. If `v`'s subtree has any back-edge to `u` or an ancestor of `u`, then `low[v] <= disc[u]`, meaning `(u, v)` is part of a cycle and **not** a bridge. Conversely, if `low[v] > disc[u]`, no node in `v`'s subtree can reach `u` or above without using `(u, v)`—so removing `(u, v)` disconnects `v`'s subtree, making `(u, v)` a bridge.

---

## E. Optimal Approach
### Tarjan's Bridge-Finding Algorithm
1. Build an undirected adjacency list `adj` of size `n`.
2. Initialize `disc(n, -1)`, `low(n, -1)`, `timer = 0`, and `bridges`.
3. Run `dfs(u, parent)`:
   - Set `disc[u] = low[u] = timer++`.
   - For each neighbor `v` of `u`:
     - If `v == parent`, skip (do not traverse back along the same tree edge).
     - If `disc[v] == -1` (`v` is unvisited -> tree edge):
       - Recurse `dfs(v, u)`.
       - Update `low[u] = min(low[u], low[v])`.
       - If `low[v] > disc[u]`, record `[u, v]` as a bridge.
     - Else (`v` is already visited -> back-edge):
       - Update `low[u] = min(low[u], disc[v])`.
4. Return `bridges`.

---

## F. C++ Solution
The solution implements Tarjan's DFS bridge-finding algorithm cleanly with an adjacency list and `disc` / `low` arrays.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L25_critical_connections_in_a_network/solution.cpp).

---

## G. Complexity Analysis
Let $V = n$ and $E = \text{connections.length}$.
- **Time Complexity:** $O(V + E)$. Each vertex is visited once and each edge is examined twice (once from each endpoint).
- **Auxiliary Space Complexity:** $O(V + E)$ for the adjacency list, `disc`, `low`, and the DFS recursion stack (up to $O(V)$).
- **Total Space Complexity:** $O(V + E)$.

---

## H. Dry Run
**Input:** `n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]`

1. Start `dfs(0, -1)`: `disc[0] = low[0] = 0`.
2. Visit `1`: `dfs(1, 0)` -> `disc[1] = low[1] = 1`.
3. Visit `2`: `dfs(2, 1)` -> `disc[2] = low[2] = 2`.
   - Neighbor `0` is visited and `0 != parent(1)`: `low[2] = min(2, disc[0]) = 0`.
   - Return to `1`: `low[1] = min(1, low[2]) = 0`. `low[2] (0) <= disc[1] (1)` -> not a bridge.
4. From `1`, visit `3`: `dfs(3, 1)` -> `disc[3] = low[3] = 3`.
   - Only neighbor is `parent(1)`, skipped.
   - Return to `1`: `low[1] = min(0, low[3]) = 0`.
   - Check `low[3] (3) > disc[1] (1)` -> **Bridge `[1, 3]` found!**
5. Return `[1, 3]`.

---

## I. Edge Cases
- **Tree graph ($E = n - 1$):** Every edge is a bridge; all $n - 1$ edges are returned.
- **Single cycle ($E = n$):** No edge is a bridge; returns `[]`.
- **Two-node graph (`n = 2`, 1 edge):** Returns that 1 edge.

---

## J. Correctness Explanation
In an undirected graph, DFS produces a spanning tree where every non-tree edge is a back-edge between an ancestor and a descendant (no cross edges exist). For a tree edge `(u, v)`, removing `(u, v)` separates the subtree rooted at `v` from the rest of the graph unless there is a back-edge from some node in `v`'s subtree to `u` or an ancestor of `u`. By definition, `low[v]` is the minimum `disc` of any node reachable from `v`'s subtree via zero or more tree edges followed by at most one back-edge. Hence, such a back-edge exists if and only if `low[v] <= disc[u]`, and `(u, v)` is a bridge if and only if `low[v] > disc[u]`.

---

## K. Additional Learning Information
- **Key Takeaway:** For bridges, check `low[v] > disc[u]` (strictly greater); for articulation points, check `low[v] >= disc[u]` (plus root child count).
- **Pattern:** Tarjan's Bridge-Finding Algorithm (Low-Link Values).
- **Common Mistakes:**
  - Using `low[u] = min(low[u], low[v])` instead of `disc[v]` on a back-edge (which breaks articulation point logic, though for bridges it happens to still work—using `disc[v]` is the canonical, safer rule).
  - Forgetting `if (v == parent) continue;` (which would treat the tree edge itself as a back-edge).
- **Interview Tips:** Clearly distinguish `low[v] > disc[u]` (bridges) from `low[v] >= disc[u]` (articulation points) and explain why `v == parent` is skipped.
- **Related Concepts:** Articulation Points, Biconnected Components, Strongly Connected Components (Tarjan's SCC).
