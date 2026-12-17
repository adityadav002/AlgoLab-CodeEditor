# Find the City With the Smallest Number of Neighbors at a Threshold Distance

## A. Problem Information
- **ID:** L20 (Numeric ID: 243)
- **Title:** Find the City With the Smallest Number of Neighbors at a Threshold Distance
- **Platform:** LeetCode (Problem 1334)
- **URL:** https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/
- **Topic(s):** Graphs, All-Pairs Shortest Path, Dynamic Programming
- **Pattern:** P138 · Floyd-Warshall
- **Difficulty:** Medium (Sheet Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Triple loop with k OUTERMOST: d[i][j]=min(d[i][j], d[i][k]+d[k][j]).`
- **What You Learn:** `All-pairs shortest paths`
- **Complexity:** `O(V^3)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
There are `n` cities numbered from `0` to `n - 1`, connected by bidirectional weighted edges `edges[i] = [from_i, to_i, weight_i]`. Given an integer `distanceThreshold`, find the city with the **smallest number of other cities** reachable through some path whose total distance is at most `distanceThreshold`.

If there are multiple such cities, return the city with the **greatest number (index)**.

**Constraints:**
- `2 <= n <= 100`
- `1 <= edges.length <= n * (n - 1) / 2`
- `1 <= weight_i, distanceThreshold <= 10^4`
- All pairs `(from_i, to_i)` are distinct.

**Key Observations:**
1. We need shortest-path distances between **all pairs** of cities `(i, j)`.
2. `n <= 100` is small, making $O(n^3) \approx 10^6$ operations very fast and clean with Floyd-Warshall.
3. Ties must break in favor of the larger city index.

---

## D. Intuition
Floyd-Warshall computes all-pairs shortest paths using dynamic programming over intermediate vertices. Let `dist[i][j]` be the shortest path from `i` to `j` using only intermediate vertices from `{0, 1, ..., k}`. By iterating `k` from `0` to `n - 1` in the outermost loop, we incrementally allow each city `k` to act as an intermediate stopover and relax `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`.

---

## E. Optimal Approach
### Floyd-Warshall Algorithm
1. Create an `n x n` matrix `dist` initialized to `INF = 1e9`, with `dist[i][i] = 0` for all `i`.
2. Populate direct edges: for each `[u, v, w]`, set `dist[u][v] = dist[v][u] = min(dist[u][v], w)`.
3. Run three nested loops with `k` outermost (`0` to `n - 1`):
   - For each pair `(i, j)`, update `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`.
4. For each city `i` from `0` to `n - 1`:
   - Count how many cities `j != i` satisfy `dist[i][j] <= distanceThreshold`.
   - If `count <= minReachable`, update `minReachable = count` and `bestCity = i`.
5. Return `bestCity`.

### Alternative: Running Dijkstra from Every Node
- For sparse graphs ($E \ll V^2$), running Dijkstra $V$ times takes $O(V (V + E) \log V)$.
- **Trade-off:** For $n \le 100$ and potentially dense graphs ($E \le n(n-1)/2$), Floyd-Warshall has tiny constant factors, zero heap overhead, and simple $O(n^3)$ implementation.

---

## F. C++ Solution
The solution uses Floyd-Warshall with `INF = 1e9` (avoiding integer overflow on addition) and skips unreachable `(i, k)` / `(k, j)` pairs for a small constant-factor speedup.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L20_find_the_city_with_the_smallest_number_of_neighbors_at_a_threshold_distance/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n^3)$ for the three nested loops of Floyd-Warshall, plus $O(n^2)$ to count reachable neighbors.
- **Auxiliary Space Complexity:** $O(n^2)$ for the `dist` matrix.
- **Total Space Complexity:** $O(n^2 + E)$.

---

## H. Dry Run
**Input:** `n = 4, edges = [[0,1,3],[1,2,1],[1,3,4],[2,3,1]], distanceThreshold = 4`

1. **Initial `dist`:**
   - `0-1: 3`, `1-2: 1`, `1-3: 4`, `2-3: 1`, diagonal `0`, others `INF`.
2. **After Floyd-Warshall (`k = 0..3`):**
   - `dist[0][2]` becomes `dist[0][1] + dist[1][2] = 3 + 1 = 4`.
   - `dist[1][3]` becomes `dist[1][2] + dist[2][3] = 1 + 1 = 2`.
   - `dist[0][3]` becomes `dist[0][2] + dist[2][3] = 4 + 1 = 5`.
3. **Count neighbors with `dist <= 4`:**
   - City 0: `{1 (3), 2 (4)}` -> `2`
   - City 1: `{0 (3), 2 (1), 3 (2)}` -> `3`
   - City 2: `{0 (4), 1 (1), 3 (1)}` -> `3`
   - City 3: `{1 (2), 2 (1)}` -> `2`
4. Tie between City 0 and City 3 (both count `2`). Since `<=` is used, `bestCity` updates to `3`. Return `3`.

---

## I. Edge Cases
- **Disconnected graph:** Some `dist[i][j]` remain `INF > distanceThreshold`, so they are not counted.
- **No neighbors within threshold:** Every city has count `0`; tie-breaker returns `n - 1`.
- **Single-edge graph (`n = 2`):** Both cities have the same count; returns `1`.

---

## J. Correctness Explanation
**Loop Invariant:** Before iteration `k` of the outer loop, `dist[i][j]` stores the shortest path distance from `i` to `j` whose intermediate vertices all belong to `{0, 1, ..., k - 1}`.

During iteration `k`, any shortest path from `i` to `j` using intermediates in `{0, ..., k}` either:
1. Does not use `k` (already `dist[i][j]`), or
2. Uses `k` once (since weights are positive, there are no negative cycles), splitting into `i -> ... -> k` and `k -> ... -> j`, each using only intermediates in `{0, ..., k - 1}`, which have length `dist[i][k] + dist[k][j]`.

Taking `min(dist[i][j], dist[i][k] + dist[k][j])` preserves the invariant for `{0, ..., k}`.

---

## K. Additional Learning Information
- **Key Takeaway:** Always place the intermediate vertex loop `k` as the **outermost** loop in Floyd-Warshall.
- **Pattern:** All-Pairs Shortest Path (Floyd-Warshall).
- **Common Mistakes:**
  - Putting `k` as the innermost loop (computes incorrect paths because subpaths aren't finalized).
  - Using `INT_MAX` as `INF` and causing signed integer overflow when computing `dist[i][k] + dist[k][j]`.
  - Using `<` instead of `<=` when updating `bestCity`, failing the tie-breaking rule.
- **Interview Tips:** Mention why $O(V^3)$ Floyd-Warshall is preferred over $O(V E \log V)$ repeated Dijkstra when $n \le 100$.
- **Related Concepts:** Transitive Closure, Shortest Path with Negative Weights (Floyd-Warshall detects negative cycles if `dist[i][i] < 0`).
