# Min Cost to Connect All Points

## A. Problem Information
- **ID:** L21 (Numeric ID: 244)
- **Title:** Min Cost to Connect All Points
- **Platform:** LeetCode (Problem 1584)
- **URL:** https://leetcode.com/problems/min-cost-to-connect-all-points/
- **Topic(s):** Graphs, Minimum Spanning Tree (MST), Geometry
- **Pattern:** P139 · Minimum Spanning Tree
- **Difficulty:** Medium (Sheet Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Kruskal: sort edges + DSU. Prim: grow from a node with a heap.`
- **What You Learn:** `Prim/Kruskal`
- **Complexity:** `O(E log E)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given an array `points` representing integer coordinates of points on a 2D plane, where `points[i] = [xi, yi]`. The cost of connecting two points `[xi, yi]` and `[xj, yj]` is the **Manhattan distance** `|xi - xj| + |yi - yj|`.

Return the **minimum cost** to make all points connected (i.e., there is exactly one simple path between any two points).

**Constraints:**
- `1 <= points.length <= 1000`
- `-10^6 <= xi, yi <= 10^6`
- All pairs `(xi, yi)` are distinct.

**Key Observations:**
1. Connecting `n` points with minimum total edge weight so all points are connected is the classic **Minimum Spanning Tree (MST)** problem on a **complete graph** of $V = n$ vertices and $E = \frac{n(n-1)}{2}$ edges.
2. Because the graph is complete ($E = \Theta(n^2)$), dense-graph **Prim's algorithm** without a heap runs in $O(n^2)$ time and $O(n)$ space, which is asymptotically faster and uses far less memory than generating and sorting all $O(n^2)$ edges for Kruskal's ($O(n^2 \log n)$ time, $O(n^2)$ space).

---

## D. Intuition
Prim's algorithm grows a single tree starting from an arbitrary vertex (say vertex `0`). At each step, it picks the non-tree vertex `u` that has the smallest edge weight connecting it to any vertex already in the tree, adds `u` to the tree, and updates the minimum connection cost for all remaining non-tree vertices. Since there are $n$ vertices, doing a linear scan to pick the minimum-cost vertex takes $O(n)$ per step, giving $O(n^2)$ total without needing any edge list or priority queue.

---

## E. Optimal Approach
### Dense Prim's Algorithm ($O(n^2)$ Time, $O(n)$ Space)
1. Maintain `minDist[n]` initialized to `INT_MAX` (with `minDist[0] = 0`) and `inMST[n]` initialized to `false`.
2. Repeat `n` times:
   - Linearly scan `i = 0 .. n - 1` to find the vertex `u` with `!inMST[i]` and the smallest `minDist[i]`.
   - Mark `inMST[u] = true` and add `minDist[u]` to `totalCost`.
   - For every vertex `v` with `!inMST[v]`, compute `dist = |x_u - x_v| + |y_u - y_v|` and update `minDist[v] = min(minDist[v], dist)`.
3. Return `totalCost`.

### Alternative: Kruskal's Algorithm / Heap-based Prim's
- **Kruskal's:** Generate all $E = n(n-1)/2$ edges, sort them ($O(E \log E)$), and unite components using Disjoint Set Union (DSU) until $n - 1$ edges are added.
- **Trade-off:** Kruskal's is great for sparse graphs, but on complete graphs ($E \approx 5 \times 10^5$ for $n = 1000$), dense Prim's avoids allocating $5 \times 10^5$ edge objects and saves a $\log n$ factor.

---

## F. C++ Solution
The solution implements dense Prim's algorithm using two size-`n` vectors (`minDist` and `inMST`).

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L21_min_cost_to_connect_all_points/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n^2)$. There are $n$ iterations, and each iteration performs two $O(n)$ loops (one to find the next closest vertex, one to relax distances). Note that for a complete graph, $O(n^2) = O(E)$, which beats $O(E \log E)$.
- **Auxiliary Space Complexity:** $O(n)$ for `minDist` and `inMST`.
- **Total Space Complexity:** $O(n)$ including input `points`.

---

## H. Dry Run
**Input:** `points = [[0,0], [2,2], [3,10], [5,2], [7,0]]`

1. Start: `minDist = [0, INF, INF, INF, INF]`, `totalCost = 0`.
2. Iter 0: pick `u = 0` (`(0,0)`), `totalCost += 0`. Update `minDist`: `1: 4`, `2: 13`, `3: 7`, `4: 7`.
3. Iter 1: pick `u = 1` (`(2,2)`), `totalCost += 4`. Update `minDist`: `2: min(13, 9)=9`, `3: min(7, 3)=3`, `4: min(7, 7)=7`.
4. Iter 2: pick `u = 3` (`(5,2)`), `totalCost += 3 = 7`. Update `minDist`: `2: min(9, 10)=9`, `4: min(7, 4)=4`.
5. Iter 3: pick `u = 4` (`(7,0)`), `totalCost += 4 = 11`. Update `minDist`: `2: min(9, 14)=9`.
6. Iter 4: pick `u = 2` (`(3,10)`), `totalCost += 9 = 20`.
7. Return `20`.

---

## I. Edge Cases
- **Single point (`n = 1`):** `minDist[0] = 0`, loop runs once, adds `0`, returns `0`.
- **Negative coordinates:** `abs(points[u][0] - points[v][0])` handles negative values properly; max coordinate difference is $2 \times 10^6$, so `abs(...) + abs(...) <= 4 \times 10^6` fits comfortably in 32-bit `int`.

---

## J. Correctness Explanation
By the **Cut Property** of Minimum Spanning Trees: for any cut $(S, V \setminus S)$ of the graph, the minimum-weight edge crossing the cut is guaranteed to belong to some MST.

In Prim's algorithm, `inMST` defines the current set $S$. At each step, `minDist[v]` holds the minimum weight of any edge between `v` $\in V \setminus S$ and any vertex in $S$. Choosing `u` $\in V \setminus S$ with the smallest `minDist[u]` selects the lightest edge crossing $(S, V \setminus S)$, so adding it to the growing tree is always safe.

---

## K. Additional Learning Information
- **Key Takeaway:** On dense/complete graphs ($E = \Theta(V^2)$), $O(V^2)$ Prim's without a heap outperforms both $O(E \log V)$ heap-Prim's and $O(E \log E)$ Kruskal's.
- **Pattern:** Minimum Spanning Tree (Prim's / Kruskal's).
- **Common Mistakes:**
  - Using Kruskal's and hitting MLE/TLE if $E$ is large and edges aren't preallocated carefully.
  - Forgetting to check `!inMST[v]` before updating `minDist[v]` or selecting `u`.
- **Interview Tips:** State both Kruskal's ($O(E \log E)$) and dense Prim's ($O(V^2)$) and explain why dense Prim's is optimal here.
- **Related Concepts:** Connecting Cities With Minimum Cost (LC 1135), Optimize Water Distribution in a Village (LC 1168).
