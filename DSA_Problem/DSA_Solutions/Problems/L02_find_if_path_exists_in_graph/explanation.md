# L02 · Find if Path Exists in Graph

## A. Problem Information
- **ID:** L02
- **Title:** Find if Path Exists in Graph
- **Platform:** LeetCode (1971)
- **URL:** https://leetcode.com/problems/find-if-path-exists-in-graph/
- **Topic(s):** Graph, BFS, DFS, Union-Find
- **Pattern:** P130 · BFS
- **Difficulty:** Easy (Excel Level: Foundation)

---

## B. Original Information from Excel
- **Approach:** Queue; mark visited when ENQUEUING; gives shortest paths in unweighted graphs.
- **Hint / What You Learn:** Build adjacency list
- **Expected Complexity:** O(V+E)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an undirected graph with `n` vertices labeled `0` to `n - 1` and an edge list `edges` where `edges[i] = [u_i, v_i]`, determine whether there is a valid path from `source` to `destination`.

**Constraints (LeetCode 1971):**
- $1 \le n \le 2 \times 10^5$
- $0 \le \text{edges.length} \le 2 \times 10^5$
- $0 \le u_i, v_i, \text{source}, \text{destination} < n$
- No self-loops or duplicate edges.

---

## D. Intuition
To test reachability from `source` to `destination`:
1. Convert the edge list into an adjacency list `adj` so each vertex's neighbors can be iterated in $O(\text{deg}(u))$ time.
2. Start a BFS from `source`, marking vertices `visited` **at the moment they are enqueued** (never when popped, which would cause duplicate enqueues).
3. As soon as `destination` is seen, return `true`. If the queue empties without reaching `destination`, return `false`.

---

## E. Optimal Approach
1. If `source == destination`, return `true` immediately.
2. Build undirected adjacency list `vector<vector<int>> adj(n)` from `edges`.
3. Create `vector<bool> visited(n, false)` and `queue<int> q`.
4. Push `source` and set `visited[source] = true`.
5. While `!q.empty()`:
   - Pop `curr`.
   - For each neighbor `next` of `curr`:
     - If `next == destination`, return `true`.
     - If `!visited[next]`, set `visited[next] = true` and push `next`.
6. Return `false`.

*(Alternative: Disjoint Set Union (DSU) can also solve this in $O(V + E \cdot \alpha(V))$ time without building an adjacency list, using $O(V)$ space.)*

---

## F. C++ Solution
Implemented in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L02_find_if_path_exists_in_graph/solution.cpp).
Constructs an adjacency list and runs BFS with early termination when `destination` is discovered.

---

## G. Complexity Analysis
- **Time Complexity:** $O(V + E)$ — building the adjacency list takes $O(V + E)$, and BFS visits each vertex and each undirected edge at most once.
- **Auxiliary Space:** $O(V + E)$ — adjacency list stores $2E$ entries, plus $O(V)$ for `visited` and `q`.
- **Total Space:** $O(V + E)$.

---

## H. Dry Run
`n = 3, edges = [[0,1],[1,2],[2,0]], source = 0, destination = 2`:
1. `adj`: `0: [1, 2]`, `1: [0, 2]`, `2: [1, 0]`.
2. Push `0`, `visited[0] = true`.
3. Pop `0`: neighbors `1, 2`.
   - `1 != 2`, mark `visited[1] = true`, push `1`.
   - `2 == destination` -> return `true` immediately.

---

## I. Edge Cases
- **`source == destination`:** Handled upfront, returns `true` even if `edges` is empty and `n = 1`.
- **Disconnected graph / empty `edges` with `source != destination`:** Queue empties after visiting `source`'s component, returns `false`.
- **Cycles:** `visited` array prevents revisiting vertices.

---

## J. Correctness Explanation
BFS explores vertices in non-decreasing order of hop distance from `source`. Marking `visited[v] = true` when enqueuing guarantees every vertex is enqueued at most once. Since `adj` contains all undirected edges, BFS explores the entire connected component of `source`, returning `true` if and only if `destination` lies in that component.

---

## K. Additional Learning Information
- **Key Takeaway:** Always mark nodes visited **when pushing to the queue** in BFS, not when popping, to avoid exponential duplicate pushes in dense graphs.
- **Pattern:** P130 · BFS.
- **Common Mistakes:**
  - Building a directed graph instead of an undirected graph (`adj[u].push_back(v)` only).
  - Marking `visited` on pop instead of push.
- **Interview Tips:** Mention DSU as an $O(V)$ space alternative when you don't need the adjacency list for anything else.
- **Related Concepts:** Number of Connected Components in an Undirected Graph, Shortest Path in Unweighted Graph.
