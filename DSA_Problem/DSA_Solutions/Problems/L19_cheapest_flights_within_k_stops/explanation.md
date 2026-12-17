# Cheapest Flights Within K Stops

## A. Problem Information
- **ID:** L19 (Numeric ID: 242)
- **Title:** Cheapest Flights Within K Stops
- **Platform:** LeetCode (Problem 787)
- **URL:** https://leetcode.com/problems/cheapest-flights-within-k-stops/
- **Topic(s):** Graphs, Shortest Path, Dynamic Programming
- **Pattern:** P137 · Bellman-Ford
- **Difficulty:** Medium (Sheet Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Relax all edges V-1 times (use a copy for K-bounded versions); one more pass detects negative cycles.`
- **What You Learn:** `Bounded relaxation`
- **Complexity:** `O(V*E)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
There are `n` cities connected by some number of directed flights. Each flight is given as `[from, to, price]`. Given `src`, `dst`, and `k`, find the cheapest price from `src` to `dst` with **at most `k` stops** (which corresponds to at most `k + 1` edges/flights). If there is no such route, return `-1`.

**Constraints:**
- `2 <= n <= 100`
- `0 <= flights.length <= n * (n - 1) / 2`
- `1 <= price <= 10^4`
- `0 <= src, dst, k < n`, `src != dst`

**Key Observations:**
1. A path with at most `k` intermediate stops has at most `k + 1` edges.
2. Standard Dijkstra's algorithm on `(cost, node)` fails if we only track `best_cost[node]`, because a cheaper path to an intermediate node might use too many stops and fail to reach `dst` within `k` stops, whereas a slightly more expensive path with fewer stops could succeed.
3. Bellman-Ford naturally computes shortest paths layer by layer based on the number of edges!

---

## D. Intuition
In Bellman-Ford, iteration `i` computes the shortest paths using at most `i` edges—*provided* we relax edges using the distances from iteration `i - 1` rather than the partially updated distances of iteration `i`. By copying `dist` into `nextDist` before each pass and running `k + 1` passes, `dist[dst]` will hold the exact minimum cost from `src` to `dst` using at most `k + 1` edges.

---

## E. Optimal Approach
### K-Bounded Bellman-Ford
1. Initialize `dist` of size `n` with `INF = 1e9`, and set `dist[src] = 0`.
2. Repeat `k + 1` times (`step = 0` to `k`):
   - Create a copy `nextDist = dist`.
   - For every flight `(u, v, w)`:
     - If `dist[u] != INF` and `dist[u] + w < nextDist[v]`, update `nextDist[v] = dist[u] + w`.
   - Replace `dist` with `nextDist`.
   - Optimization: if no distance improved during a pass, break early.
3. Return `dist[dst] == INF ? -1 : dist[dst]`.

### Alternative: BFS with Stop Count / Modified Dijkstra
- **BFS / SPFA:** Level-by-level BFS tracking `(node, cost)` and pruning only if `cost >= dist[node]` (where `dist[node]` is updated as we go). Since we process level by level, `dist[node]` only reflects paths with fewer edges, so it works in $O(k \cdot E)$ as well.
- **Modified Dijkstra:** Store `(cost, node, stops)` in a min-heap and track `minStops[node]` instead of `bestCost[node]`.

---

## F. C++ Solution
The solution implements K-bounded Bellman-Ford using a temporary `nextDist` vector per iteration and early termination when no updates occur.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L19_cheapest_flights_within_k_stops/solution.cpp).

---

## G. Complexity Analysis
Let $V = n$ and $E = \text{flights.length}$.
- **Time Complexity:** $O(k \cdot E)$. Since $k < V$, this is bounded by $O(V \cdot E)$. With $n \le 100$ and $E \le 4950$, at most $\sim 5 \times 10^5$ operations are performed.
- **Auxiliary Space Complexity:** $O(V)$ for `dist` and `nextDist`.
- **Total Space Complexity:** $O(V + E)$ including the input `flights`.

---

## H. Dry Run
**Input:** `n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst = 3, k = 1`

- Initial: `dist = [0, INF, INF, INF]`
- **Step 0 (at most 1 flight):**
  - `0->1 (100)`: `nextDist[1] = 100`
  - `dist = [0, 100, INF, INF]`
- **Step 1 (at most 2 flights):**
  - `0->1 (100)`: `nextDist[1] = 100`
  - `1->2 (100)`: `nextDist[2] = 100 + 100 = 200`
  - `1->3 (600)`: `nextDist[3] = 100 + 600 = 700`
  - `dist = [0, 100, 200, 700]`
- Loop ends (`k + 1 = 2` iterations).
- Return `dist[3] = 700`. (Note: path `0->1->2->3` costs `400` but uses 2 stops > `k=1`.)

---

## I. Edge Cases
- **Unreachable `dst` within `k` stops:** `dist[dst]` remains `INF`, returns `-1`.
- **`k = 0` (direct flight only):** Runs 1 iteration (`step = 0`), considering only direct edges from `src`.
- **No flights (`flights` is empty):** Loop finishes immediately, returns `-1` (since `src != dst`).
- **Cycles in graph:** Handled naturally because we only relax `k + 1` times and never infinite-loop.

---

## J. Correctness Explanation
**Loop Invariant:** After `step` iterations (0-indexed, i.e., after `m = step + 1` passes), `dist[v]` equals the minimum cost of any path from `src` to `v` using **at most `m` edges**.

**Proof by Induction:**
- **Base Case (`m = 0`):** Before the loop, `dist[src] = 0` and `dist[v] = INF` for `v != src`, which is exact for 0 edges.
- **Inductive Step:** Suppose `dist` holds the optimal costs for at most `m - 1` edges. In pass `m`, `nextDist[v]` takes the minimum of `dist[v]` (at most `m - 1` edges) and `dist[u] + w(u, v)` over all incoming edges `(u, v)`. Because `dist[u]` is read from the *previous* iteration's array (and not `nextDist[u]`), `dist[u] + w(u, v)` represents a path of at most `(m - 1) + 1 = m` edges. Thus `nextDist[v]` is optimal for at most `m` edges.

---

## K. Additional Learning Information
- **Key Takeaway:** Copying the `dist` array in each Bellman-Ford pass isolates edge counts per layer, turning Bellman-Ford into an exact $k$-edge-bounded shortest path algorithm.
- **Pattern:** Bounded Relaxation / Bellman-Ford.
- **Common Mistakes:**
  - Updating `dist` in-place during a pass, which allows a single pass to chain multiple edges and violate the `k`-stop limit.
  - Running `k` iterations instead of `k + 1` (`k` stops = `k + 1` edges).
- **Interview Tips:** Explain *why* standard Dijkstra fails here and *why* copying `dist` in Bellman-Ford prevents cascading updates within a single pass.
- **Related Concepts:** Network Delay Time (LC 743), Shortest Path with Alternating Colors (LC 1129).
