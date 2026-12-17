# L15 · Redundant Connection

## A. Problem Information
- **ID:** L15 (Numeric ID: 238)
- **Title:** Redundant Connection
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/redundant-connection/
- **Topic(s):** Graphs, Union-Find (Disjoint Set Union), Cycle Detection
- **Pattern:** P135 · Union-Find (DSU)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** find with path compression + union by size/rank; failed union => cycle; track component count.
- **What You Learn:** Union fails = cycle
- **Complexity:** ~O(alpha(n)) per op
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
In this problem, a tree is an undirected graph that is connected and has no cycles. You are given a graph that started as a tree with `n` nodes labeled `1` to `n`, with one additional edge added. The graph is given as an array `edges` of length `n`, where `edges[i] = [ui, vi]` indicates an undirected edge between `ui` and `vi`. Return an edge that can be removed so that the resulting graph is a tree of `n` nodes. If there are multiple answers, return the edge that occurs **last** in `edges`.

- **Constraints:**
  - `n == edges.length`
  - `3 <= n <= 1000`
  - `edges[i].length == 2`
  - `1 <= ui < vi <= edges.length`
  - No repeated edges; the graph is connected.
- **Key Observations:**
  - Adding edges one by one to `n` initially isolated nodes, a tree is formed without cycles until the single edge that connects two nodes **already in the same connected component** is processed.
  - Because there is only one extra edge (creating exactly one cycle), that failing union edge is guaranteed to be the **last** edge in `edges` that closes the cycle.

## D. Intuition
Maintain connected components incrementally using a Disjoint Set Union (DSU). Process edges in order `[u, v]`: if `find(u) == find(v)`, then `u` and `v` are already connected by a path of earlier edges, so `[u, v]` completes a cycle and is the redundant edge to remove.

## E. Optimal Approach
1. Initialize a DSU of size `n + 1` (1-indexed nodes `1..n`), where each node is its own parent and `size[i] = 1`.
2. Iterate through `edge` in `edges`:
   - Call `dsu.unite(edge[0], edge[1])`.
   - Inside `unite(a, b)`: find roots `ra = find(a)` and `rb = find(b)` with path compression.
     - If `ra == rb`, return `false` (cycle detected).
     - Otherwise attach the smaller tree under the larger tree (`union by size`) and return `true`.
   - If `unite` returns `false`, immediately return `edge`.

- **Alternative / Trade-off:** Running DFS on each edge addition takes $O(n^2)$ time; DSU reduces this to near-linear $O(n \cdot \alpha(n))$.

## F. C++ Solution
Implements `DSU` with path compression (`find`) and union by size (`unite`), returning the first edge whose endpoints already share a root.

See [`solution.cpp`](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L15_redundant_connection/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \cdot \alpha(n))$, where $\alpha$ is the inverse Ackermann function ($\alpha(n) \le 4$ for all practical $n$), essentially $O(n)$.
- **Auxiliary Space:** $O(n)$ for `parent` and `size` arrays (plus negligible recursion depth $O(\alpha(n))$ for `find`).
- **Total Space:** $O(n)$.

## H. Dry Run
Input: `edges = [[1,2],[1,3],[2,3]]`
1. Init DSU for `1, 2, 3`: `parent = [0, 1, 2, 3]`.
2. Edge `[1, 2]`: `find(1)=1 != find(2)=2` → unite `{1, 2}`.
3. Edge `[1, 3]`: `find(1)=1 != find(3)=3` → unite `{1, 2, 3}`.
4. Edge `[2, 3]`: `find(2)=1 == find(3)=1` → `unite` returns `false`!
5. Return `[2, 3]`.

## I. Edge Cases
- **Minimum size (`n = 3`, triangle):** The 3rd edge always closes the triangle and is returned.
- **Cycle formed early, extra edges after:** Because there is only 1 cycle total and the graph is connected, the edge that closes the cycle is unique in the processing order and is the last edge of the cycle in `edges`.

## J. Correctness Explanation
In an undirected graph with $n$ vertices and $n$ edges that is connected, there is a unique cycle. Every edge in `edges` that lies on this cycle connects two vertices; the first $k-1$ cycle edges encountered merge distinct components, while the $k$-th (and last) cycle edge in `edges` connects two vertices already in the same component. Thus, the unique edge for which `unite` returns `false` is guaranteed to lie on the cycle and be the last cycle edge in `edges`, so removing it leaves a connected acyclic graph (a tree).

## K. Additional Learning Information
- **Key Takeaway:** In Union-Find, a failed `unite(u, v)` (`find(u) == find(v)`) means adding edge `(u, v)` creates a cycle.
- **Pattern:** `P135 · Union-Find (DSU)`.
- **Common Mistakes:**
  - Using 0-indexed DSU of size `n` when node labels are 1-indexed (`1..n`), causing out-of-bounds access on node `n`.
  - Omitting path compression or union by rank/size, degrading worst-case complexity to $O(n^2)$.
- **Interview Tips:** Mention that for the directed version (Redundant Connection II, LC 685), you must also handle nodes with in-degree 2.
- **Related Concepts:** Kruskal's MST, Redundant Connection II (LC 685), Graph Valid Tree (LC 261).
