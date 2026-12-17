# L11 · Course Schedule

## A. Problem Information
- **ID:** L11 (Numeric ID: 234)
- **Title:** Course Schedule
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/course-schedule/
- **Topic(s):** Graphs, Directed Graph, Cycle Detection, DFS, Topological Sort
- **Pattern:** P133 · Cycle Detection (Graph) (Secondary: P134 · Topological Sort (Kahn's))
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Undirected: visited non-parent neighbour. Directed: 3-colour DFS (in-stack => cycle).
- **What You Learn:** Cycle in a directed graph
- **Complexity:** O(V+E)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
There are `numCourses` courses labeled `0` to `numCourses - 1`. You are given an array `prerequisites` where `prerequisites[i] = [ai, bi]` indicates that you must take course `bi` before taking course `ai`. Return `true` if it is possible to finish all courses, or `false` otherwise.

- **Constraints:**
  - `1 <= numCourses <= 2000`
  - `0 <= prerequisites.length <= 5000`
  - `prerequisites[i].length == 2`
  - `0 <= ai, bi < numCourses`
  - All prerequisite pairs are unique.
- **Key Observations:**
  - Modeling courses as vertices and prerequisites `bi -> ai` as directed edges, all courses can be finished if and only if the directed graph is a **DAG** (Directed Acyclic Graph) — i.e., it contains **no directed cycle**.
  - Unlike undirected graphs, simply seeing a `visited` neighbor in a directed graph does NOT imply a cycle (e.g., diamond DAG `0 -> 1, 0 -> 2, 1 -> 3, 2 -> 3`). A cycle exists only if we encounter a node currently on the active DFS recursion stack.

## D. Intuition
Use 3-state (3-color) DFS:
- `0` (White / Unvisited): not yet explored.
- `1` (Gray / Visiting): currently on the active DFS recursion stack.
- `2` (Black / Visited): completely explored with no cycle reachable from it.

If DFS from a node `u` reaches a neighbor `v` whose state is `1` (Gray), we have found a back-edge to an ancestor on the current path, which proves a directed cycle exists.

## E. Optimal Approach
1. Build an adjacency list `adj` of size `numCourses`, adding directed edge `pre[1] -> pre[0]` for each `[course, prereq]`.
2. Initialize `state` array of size `numCourses` with `0`.
3. For each node `i` from `0` to `numCourses - 1`:
   - If `state[i] == 0`, run `hasCycle(i)`:
     - Mark `state[u] = 1`.
     - For each neighbor `v` in `adj[u]`:
       - If `state[v] == 1`, return `true` (cycle found).
       - If `state[v] == 0` and `hasCycle(v)` returns `true`, return `true`.
     - Mark `state[u] = 2` and return `false`.
4. If any component has a cycle, return `false`; otherwise return `true`.

- **Alternative / Trade-off:** **Kahn's Algorithm (BFS Topological Sort)** tracks in-degrees and processes 0-indegree nodes in a queue; if fewer than `numCourses` nodes are processed, a cycle exists. Both run in $O(V + E)$ time and $O(V + E)$ space; Kahn's is iterative and avoids recursion stack overhead.

## F. C++ Solution
Uses 3-color DFS (`state` values `0`, `1`, `2`) on the directed prerequisite graph.

See [`solution.cpp`](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L11_course_schedule/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(V + E)$, where $V = \text{numCourses}$ and $E = \text{prerequisites.length}$. Each vertex is marked `1` and `2` at most once, and each directed edge is inspected at most once.
- **Auxiliary Space:** $O(V + E)$ for the adjacency list, `state` array ($O(V)$), and recursion stack ($O(V)$ in the worst case).
- **Total Space:** $O(V + E)$.

## H. Dry Run
Input: `numCourses = 2`, `prerequisites = [[1,0],[0,1]]`
1. `adj[0] = [1]`, `adj[1] = [0]`. `state = [0, 0]`.
2. `i = 0`: `state[0] == 0` → `hasCycle(0)`:
   - `state[0] = 1`. Neighbor `1`: `state[1] == 0` → `hasCycle(1)`:
     - `state[1] = 1`. Neighbor `0`: `state[0] == 1` → **cycle detected!** Returns `true`.
   - Returns `true`.
3. `canFinish` returns `false`.

## I. Edge Cases
- **No prerequisites (`prerequisites = []`):** No edges, no cycles, returns `true`.
- **Disconnected components:** Loop over all `0 .. numCourses - 1` ensures cycles in any component are detected.
- **Self-loop (`[0, 0]`):** `state[0] = 1`, neighbor `0` has `state[0] == 1`, immediately returns `false`.
- **Diamond DAG (`[[1,0],[2,0],[3,1],[3,2]]`):** Node `3` is marked `2` after visiting via `1`; when visited again via `2`, `state[3] == 2` (not `1`), so no false cycle is reported.

## J. Correctness Explanation
A directed graph has a cycle if and only if a DFS forest contains a **back-edge** (an edge `(u, v)` where `v` is an ancestor of `u` in the DFS tree). Because `state[v] == 1` holds if and only if `v` is currently an active ancestor on the recursion call stack, detecting `state[v] == 1` is both necessary and sufficient for finding a directed cycle.

## K. Additional Learning Information
- **Key Takeaway:** Directed cycle detection requires 3 states (unvisited, in-stack, done), whereas undirected cycle detection only needs 2 states (`visited` + `parent` check).
- **Pattern:** `P133 · Cycle Detection (Graph)`, `P134 · Topological Sort (Kahn's)`.
- **Common Mistakes:**
  - Using only a boolean `visited` array in a directed graph (fails on diamond DAGs).
  - Reversing the edge direction (doesn't affect cycle existence for `canFinish`, but matters for `findOrder` in Course Schedule II).
- **Interview Tips:** Mention that Course Schedule II extends this directly to output a valid topological ordering.
- **Related Concepts:** Course Schedule II (LC 210), Find Eventual Safe States (LC 802).
