# L29: Flight Routes Check (CSES 1682)

## A. Problem Information
- **ID:** L29 (No. 252)
- **Title:** Flight Routes Check (CSES 1682)
- **Platform:** CSES
- **URL:** https://cses.fi/problemset/task/1682
- **Topic(s):** Graphs, Strongly Connected Components (SCC), BFS/DFS
- **Pattern:** P141 · Strongly Connected Components
- **Difficulty:** n/a (Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** Kosaraju/Tarjan group mutually reachable nodes in a directed graph.
- **What You Learn:** SCC use case
- **Complexity:** `O(V+E)`
- **Link Note:** CSES link written from memory - verify it opens
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
There are `n` cities (`1..n`) and `m` one-way flight connections `(a, b)`. Determine whether it is possible to travel from **every** city to **every other** city using the available flights.
- **Input:**
  - First line: `n` and `m` (`1 <= n <= 10^5`, `1 <= m <= 2 * 10^5`).
  - Next `m` lines: `a b` (`1 <= a, b <= n`), a directed flight from `a` to `b`.
- **Output:**
  - `YES` if all pairs `(u, v)` are mutually reachable (i.e., the graph is a single Strongly Connected Component).
  - Otherwise `NO`, followed by a line `a b` indicating two cities such that there is **no** path from `a` to `b`.
- **Key Observation:** Checking whether a directed graph is a single SCC does not even require full Kosaraju/Tarjan component labeling — it suffices to pick a reference vertex (e.g., city `1`) and check:
  1. Can city `1` reach every city `v`?
  2. Can every city `v` reach city `1`?

---

## D. Intuition
In a strongly connected directed graph, every vertex `u` can reach every vertex `v`. By transitivity of reachability:
- If `1` can reach `v` for all `v`, AND every `u` can reach `1`, then any `u` can reach any `v` by going `u -> ... -> 1 -> ... -> v`.
- Conversely, if `1` cannot reach some `v`, then `(1, v)` is immediately a valid counterexample!
- If some `v` cannot reach `1`, then `(v, 1)` is immediately a valid counterexample!
To check if every `v` can reach `1` in one pass, we reverse all edges (`rev_adj`) and run BFS/DFS from `1`.

---

## E. Optimal Approach
1. Build the directed adjacency list `adj` and the transposed (reversed) adjacency list `rev_adj`.
2. Run iterative BFS from city `1` on `adj`.
   - If any city `v` (`1 <= v <= n`) is unvisited, print `NO` and `1 v`, then terminate.
3. Run iterative BFS from city `1` on `rev_adj`.
   - If any city `v` (`1 <= v <= n`) is unvisited, print `NO` and `v 1`, then terminate.
4. If both traversals visit all `n` cities, print `YES`.

**Why iterative BFS instead of recursive DFS?**
With `n = 10^5`, a long directed path can cause recursion stack overflow in environments with smaller stack limits. Iterative BFS runs safely in `O(n + m)` time.
*(Note: Full Kosaraju's or Tarjan's SCC algorithm also solves this in `O(n + m)` by checking if the number of SCCs is `1`, and picking a pair across two different SCCs in topological order if not.)*

---

## F. C++ Solution
Standalone C++17 program using fast I/O (`ios::sync_with_stdio(false); cin.tie(nullptr);`) and two iterative BFS passes from node `1`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L29_flight_routes_check_cses_1682/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n + m)` — building `adj` and `rev_adj` takes `O(n + m)`, and each BFS visits every vertex and edge at most once.
- **Auxiliary Space:** `O(n + m)` for `adj`, `rev_adj`, `vis` arrays, and the BFS queue.
- **Total Space:** `O(n + m)`.

---

## H. Dry Run
Input:
```
4 5
1 2
2 3
3 1
1 4
3 4
```
1. Forward BFS from `1` on `adj`: visits `{1, 2, 3, 4}`. All reachable from `1`.
2. Reverse BFS from `1` on `rev_adj`:
   - `rev_adj[1] = {3}`, `rev_adj[3] = {2}`, `rev_adj[2] = {1}`, `rev_adj[4] = {1, 3}`.
   - Starting at `1`, visits `{1, 3, 2}`. City `4` is NOT visited.
3. Output:
   ```
   NO
   4 1
   ```
   Indeed, `4` has no outgoing edges so `4` cannot reach `1`.

---

## I. Edge Cases
1. **`n = 1`:** Both forward and reverse BFS visit `1`; prints `YES`.
2. **Disconnected graph:** Forward BFS from `1` catches unreachable component `v` and outputs `1 v`.
3. **Self-loops or parallel edges:** Handled naturally by `vis` array in BFS.
4. **Source-only or sink-only node:** Sink node `v` is caught in reverse BFS (`v 1`); source node `v` (other than `1`) is caught in forward BFS (`1 v`).

---

## J. Correctness Explanation
**Theorem:** A directed graph `G = (V, E)` is strongly connected if and only if for a fixed vertex `s in V`, every `v in V` is reachable from `s` in `G` and every `v in V` is reachable from `s` in `G^T` (the reversed graph).
- `(=>)` If `G` is strongly connected, `s` can reach every `v` and every `v` can reach `s`, so `s` reaches every `v` in `G^T`.
- `(<=)` For any `u, v in V`, `u` can reach `s` (since `s` reaches `u` in `G^T`) and `s` can reach `v` in `G`. Concatenating the two walks gives a walk from `u` to `v` in `G`.
If either condition fails for some `v`, the printed pair `(1, v)` or `(v, 1)` is guaranteed to have no directed path.

---

## K. Additional Learning Information
- **Key Takeaway:** Testing whether a whole directed graph is a single SCC only requires 2 traversals from a single root (1 on `G`, 1 on `G^T`), which is the core insight behind Kosaraju's algorithm.
- **Pattern:** Strongly Connected Components (SCC) / Reachability in `G` and `G^T`.
- **Common Mistakes:**
  - Checking only forward reachability from `1` (misses nodes that `1` can reach, but cannot return to `1`).
  - Printing `1 v` instead of `v 1` when reverse BFS fails.
  - Using recursive DFS and hitting stack overflow on `n = 10^5`.
- **Interview Tips:** Mention Kosaraju's and Tarjan's SCC algorithms for finding *all* SCCs, and explain why 2-pass reachability from node `1` suffices when we only need to verify *single-SCC* connectivity.
- **Related Concepts:** Kosaraju's Algorithm, Tarjan's SCC Algorithm, Condensation DAG, 2-SAT.
