# L17 · Network Delay Time

## A. Problem Information
- **ID:** L17 (Numeric ID: 240)
- **Title:** Network Delay Time
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/network-delay-time/
- **Topic(s):** Graphs, Shortest Path, Dijkstra, Heap / Priority Queue
- **Pattern:** P136 · Dijkstra
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Min-heap of (dist,node); skip stale entries; non-negative weights only.
- **What You Learn:** Dijkstra template
- **Complexity:** O((V+E) log V)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
You are given a network of `n` nodes labeled `1` to `n`, and directed weighted edges `times[i] = [ui, vi, wi]` representing the time `wi` it takes for a signal to travel from `ui` to `vi`. A signal is sent from node `k`. Return the minimum time it takes for **all** `n` nodes to receive the signal, or `-1` if it is impossible for all nodes to receive it.

- **Constraints:**
  - `1 <= k <= n <= 100`
  - `1 <= times.length <= 6000`
  - `times[i].length == 3`
  - `1 <= ui, vi <= n`, `ui != vi`
  - `0 <= wi <= 100`
  - All pairs `(ui, vi)` are unique.
- **Key Observations:**
  - Edge weights `wi >= 0` are non-negative, which satisfies Dijkstra's requirement.
  - The time for *all* nodes to receive the signal is the **maximum** shortest-path distance from `k` across all nodes `1..n`.
  - If any node remains unreachable (`dist[i] == INF`), return `-1`.

## D. Intuition
Signals propagate along shortest paths. Using Dijkstra's algorithm with a min-heap ordered by `(dist, node)`, we greedily finalize the closest unvisited node `u` and relax its outgoing edges `(u, v, w)`. Because C++ `std::priority_queue` does not support `decrease-key`, we push updated `(new_dist, v)` pairs and discard outdated entries when popped (`if (d > dist[u]) continue;`).

## E. Optimal Approach
1. Build a directed weighted adjacency list `adj` of size `n + 1` (1-indexed).
2. Initialize `dist` of size `n + 1` to `INF`, with `dist[k] = 0`.
3. Push `(0, k)` onto a min-heap `pq` of `(distance, node)`.
4. While `pq` is not empty:
   - Pop `(d, u)`.
   - If `d > dist[u]`, `continue` (stale entry).
   - For each edge `(v, w)` in `adj[u]`:
     - If `dist[u] + w < dist[v]`:
       - Update `dist[v] = dist[u] + w`.
       - Push `(dist[v], v)` into `pq`.
5. Scan `i = 1 .. n`: if `dist[i] == INF`, return `-1`; otherwise track `max(dist[i])`. Return `maxTime`.

- **Alternative / Trade-off:** Bellman-Ford ($O(V \cdot E)$) handles negative weights if needed, and SPFA can be fast on average, but Dijkstra with a binary heap is optimal at $O((V + E) \log V)$ for non-negative weights.

## F. C++ Solution
Standard Dijkstra template using `std::priority_queue` with `std::greater<>` and lazy deletion (`d > dist[u]`).

See [`solution.cpp`](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L17_network_delay_time/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O((V + E) \log V)$ (or $O(E \log V)$ since `pq` can hold at most $E$ entries, and $\log E = O(\log V^2) = O(\log V)$).
- **Auxiliary Space:** $O(V + E)$ for the adjacency list, `dist` array, and priority queue.
- **Total Space:** $O(V + E)$.

## H. Dry Run
Input: `times = [[2,1,1],[2,3,1],[3,4,1]]`, `n = 4`, `k = 2`
1. `dist = [INF, INF, 0, INF, INF]`, `pq = [(0, 2)]`.
2. Pop `(0, 2)`: relax `(1, 1)` → `dist[1]=1`, `(3, 1)` → `dist[3]=1`. `pq = [(1,1), (1,3)]`.
3. Pop `(1, 1)`: no outgoing edges.
4. Pop `(1, 3)`: relax `(4, 1)` → `dist[4]=2`. `pq = [(2, 4)]`.
5. Pop `(2, 4)`: no outgoing edges.
6. `max(dist[1..4]) = max(1, 0, 1, 2) = 2`. Return `2`.

## I. Edge Cases
- **Single node (`n = 1, k = 1`):** `dist[1] = 0`, returns `0`.
- **Disconnected node:** `dist[i] == INF` for some `i`, returns `-1`.
- **Zero-weight edges (`w = 0`):** Handled naturally by `dist[u] + w < dist[v]` and `d > dist[u]`.
- **Integer overflow:** Max path length is at most `(n - 1) * max_w <= 99 * 100 = 9900`, well within `int` (and `dist[u] != INF` is guaranteed since `u` was popped from `pq`).

## J. Correctness Explanation
**Invariant:** When `(d, u)` is popped from `pq` with `d == dist[u]`, `dist[u]` is the exact shortest-path distance from `k` to `u`. Because all edge weights are non-negative, any path to `u` through an unpopped vertex `x` has length $\ge \text{dist}[x] \ge d$, so no shorter path to `u` can be discovered later.

## K. Additional Learning Information
- **Key Takeaway:** The lazy-deletion Dijkstra template (`if (d > dist[u]) continue;`) is clean, fast, and avoids needing an indexed priority queue.
- **Pattern:** `P136 · Dijkstra`.
- **Common Mistakes:**
  - Using `d >= dist[u]` instead of `d > dist[u]` (would skip the valid `d == dist[u]` entry!).
  - Forgetting to check `dist[i] == INF` for unreachable nodes.
  - Using a max-heap (C++ `priority_queue` default) instead of a min-heap (`greater<P>`).
- **Interview Tips:** Explicitly state the non-negative weight assumption and why stale entries are safely skipped.
- **Related Concepts:** Cheapest Flights Within K Stops (LC 787), Path With Minimum Effort (LC 1631), Swim in Rising Water (LC 778).
