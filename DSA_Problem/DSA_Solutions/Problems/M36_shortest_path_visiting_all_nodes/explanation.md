# M36 · Shortest Path Visiting All Nodes

## A. Problem Information
- **ID:** M36
- **Title:** Shortest Path Visiting All Nodes
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/shortest-path-visiting-all-nodes/
- **Topic(s):** Dynamic Programming, Bitmask, BFS, Graph
- **Pattern:** P164 · Bitmask DP, P130 · BFS
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** dp[mask] over subsets when n <= ~20; iterate masks and transitions with bit operations.
- **What You Learn (Hint/Learning):** BFS over (node, mask)
- **Complexity:** O(2^n * n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an undirected, connected graph of `n` nodes labeled `0` to `n - 1` as an adjacency list `graph`, return the length of the shortest path that visits every node. You may start and stop at any node, revisit nodes, and reuse edges.
- **Input / Output:** `vector<vector<int>>& graph` of size $n$; output is an `int` (minimum number of edges traversed).
- **Constraints:** $1 \le n \le 12$; $0 \le \text{graph}[i].\text{length} < n$; graph is connected with no self-loops or duplicate edges.
- **Key Observations:**
  - Since nodes and edges can be revisited, a standard `visited[node]` array is insufficient.
  - What matters at any step is `(current_node, visited_subset_mask)`.
  - Since all edge weights are `1` and we want the shortest path to any state with `mask == (1 << n) - 1`, BFS over the state graph `(u, mask)` is guaranteed to find the minimum number of steps first!

## D. Intuition
Model the problem as a shortest-path search in an expanded state space where each state is `(u, mask)`:
- `u` is the current node ($0 \le u < n$).
- `mask` is an $n$-bit integer whose $i$-th bit is `1` iff node `i` has been visited.
Because we can start at any node, we initialize a multi-source BFS queue with `(i, 1 << i)` for all $0 \le i < n$ at distance `0`. Each edge `(u, v)` transitions to `(v, mask | (1 << v))` with cost `+1`. The first time we reach `nextMask == (1 << n) - 1`, the current BFS depth `+ 1` is the shortest path length.

## E. Optimal Approach
1. If `n <= 1`, return `0`.
2. Let `fullMask = (1 << n) - 1`. Create `visited[n][1 << n]` initialized to `0`.
3. Enqueue `(i, 1 << i)` for all `i = 0..n-1` and mark `visited[i][1 << i] = 1`.
4. Run level-order BFS with `steps = 0`:
   - For each `(u, mask)` in the current level, iterate neighbors `v` in `graph[u]`:
     - `nextMask = mask | (1 << v)`.
     - If `nextMask == fullMask`, return `steps + 1`.
     - If `!visited[v][nextMask]`, mark visited and push `(v, nextMask)`.
   - Increment `steps`.

## F. C++ Solution
Uses multi-source level-order BFS over `(node, bitmask)` states.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M36_shortest_path_visiting_all_nodes/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(2^n \cdot n^2)$ in the worst case (a complete graph has $O(n)$ edges per node across $n \cdot 2^n$ states); for sparse graphs $O(2^n \cdot (n + E))$. Note that with $n \le 12$, $2^n \cdot n^2 \le 4096 \times 144 \approx 5.9 \times 10^5$ operations.
- **Auxiliary Space Complexity:** $O(n \cdot 2^n)$ for the `visited` table and BFS queue.
- **Total Space Complexity:** $O(n \cdot 2^n + E)$.

## H. Dry Run
Input: `graph = [[1, 2, 3], [0], [0], [0]]` (star graph, $n = 4$, `fullMask = 15`).
- `steps = 0`: Queue has `(0, 0001), (1, 0010), (2, 0100), (3, 1000)`.
- `steps = 1`: From `(1, 0010)` → `(0, 0011)`, etc.
- `steps = 2`: From `(0, 0011)` → `(2, 0111)`, `(3, 1011)`.
- `steps = 3`: From `(2, 0111)` → `(0, 0111)` → at `steps = 4`? Wait: from `(1, 0010)` → `(0, 0011)` (1) → `(2, 0111)` (2) → `(0, 0111)` (3) → `(3, 1111)` (4). Returns `4`.

## I. Edge Cases
- `n = 1` (`graph = [[]]`): Immediately returns `0`.
- `n = 2` (`graph = [[1], [0]]`): `steps = 0`, `nextMask = 0b11 == fullMask`, returns `1`.
- Complete graph: Returns `n - 1`.

## J. Correctness Explanation
**Invariant:** Level-order BFS explores all reachable `(node, mask)` states in non-decreasing order of path length `steps`. Since `(v, nextMask)` is only enqueued the first time it is reached, `visited` prevents infinite cycles while preserving the shortest distance to every state. Therefore, the first state reaching `nextMask == fullMask` corresponds to the minimum possible number of edges.

## K. Additional Learning Information
- **Key Takeaway:** When graph traversal requires tracking visited subsets for small $n$ ($\le 15$), combine BFS with a bitmask state `(node, mask)` instead of exponential DFS.
- **Pattern:** P164 · Bitmask DP + P130 · BFS.
- **Common Mistakes:**
  - Marking `visited[node]` without the `mask` (fails when a node must be revisited, as in a star graph).
  - Starting BFS only from node `0` instead of all nodes `0..n-1`.
- **Interview Tips:** Contrast this unweighted BFS approach with Held-Karp TSP DP ($O(2^n \cdot n^2)$) for weighted graphs.
- **Related Concepts:** Find the Shortest Superstring (LC 943), Traveling Salesman Problem (TSP).
