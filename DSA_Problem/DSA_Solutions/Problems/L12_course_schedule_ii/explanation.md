# L12 · Course Schedule II

## A. Problem Information
- **ID:** L12 (Numeric ID: 235)
- **Title:** Course Schedule II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/course-schedule-ii/
- **Topic(s):** Graphs, Directed Graph, Topological Sort, BFS
- **Pattern:** P134 · Topological Sort (Kahn's)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Indegree counts; queue zero-indegree nodes; fewer than V outputs => a cycle exists.
- **What You Learn:** Kahn's output order
- **Complexity:** O(V+E)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given `numCourses` courses (`0` to `numCourses - 1`) and `prerequisites` where `prerequisites[i] = [ai, bi]` means you must take `bi` before `ai`, return **any valid ordering** of courses to finish all courses. If it is impossible (due to a cycle), return an empty array `[]`.

- **Constraints:**
  - `1 <= numCourses <= 2000`
  - `0 <= prerequisites.length <= numCourses * (numCourses - 1)`
  - `prerequisites[i].length == 2`
  - `0 <= ai, bi < numCourses`, `ai != bi`
  - All pairs `[ai, bi]` are distinct.
- **Key Observations:**
  - A valid course ordering is a **topological sort** of the directed graph where each `[a, b]` creates edge `b -> a`.
  - Kahn's algorithm naturally builds the topological order iteratively from nodes with `indegree == 0` (courses with no remaining prerequisites).

## D. Intuition
Any course with `indegree == 0` has no unmet prerequisites and can be taken immediately. Once we "take" it (append it to `order`), we decrement the in-degree of every course that depended on it. Whenever a dependent course's in-degree drops to `0`, it becomes ready and enters the queue. If a cycle exists, the nodes in the cycle (and anything depending on them) will never reach `indegree == 0`, so `order.size()` will be strictly less than `numCourses`.

## E. Optimal Approach
1. Build adjacency list `adj` (`pre[1] -> pre[0]`) and compute `indegree[pre[0]]++` for all prerequisites.
2. Push all courses `i` with `indegree[i] == 0` into a queue `q`.
3. While `q` is not empty:
   - Pop `u`, append `u` to `order`.
   - For each neighbor `v` in `adj[u]`:
     - Decrement `indegree[v]`.
     - If `indegree[v] == 0`, push `v` into `q`.
4. If `order.size() == numCourses`, return `order`; otherwise return `{}`.

- **Alternative / Trade-off:** Post-order DFS (recording a node after all its outgoing neighbors finish, then reversing the list, while checking for back-edges) also runs in $O(V + E)$, but Kahn's algorithm is iterative and simultaneously handles cycle detection and ordering without reversing.

## F. C++ Solution
Implements Kahn's BFS topological sort using `adj`, `indegree`, and `std::queue<int>`.

See [`solution.cpp`](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L12_course_schedule_ii/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(V + E)$, where $V = \text{numCourses}$ and $E = \text{prerequisites.length}$. Every vertex is pushed/popped at most once, and every directed edge is relaxed once.
- **Auxiliary Space:** $O(V + E)$ for `adj`, `indegree`, and `q`.
- **Total Space:** $O(V + E)$ including the output `order`.

## H. Dry Run
Input: `numCourses = 4`, `prerequisites = [[1,0],[2,0],[3,1],[3,2]]`
1. Edges: `0->1, 0->2, 1->3, 2->3`. `indegree = [0, 1, 1, 2]`.
2. `q = [0]`, `order = []`.
3. Pop `0` → `order = [0]`. Decrement `1` (`indegree=0`, push `1`), `2` (`indegree=0`, push `2`).
4. Pop `1` → `order = [0, 1]`. Decrement `3` (`indegree=1`).
5. Pop `2` → `order = [0, 1, 2]`. Decrement `3` (`indegree=0`, push `3`).
6. Pop `3` → `order = [0, 1, 2, 3]`.
7. `order.size() == 4`, return `[0, 1, 2, 3]`.

## I. Edge Cases
- **Empty `prerequisites`:** All courses have `indegree == 0`, returns `[0, 1, ..., numCourses - 1]`.
- **Cycle present:** `order.size() < numCourses`, returns `{}`.
- **Single course (`numCourses = 1`, `prerequisites = []`):** Returns `[0]`.

## J. Correctness Explanation
**Invariant:** A node enters `q` only after all of its prerequisite predecessors have already been added to `order`. Therefore, for every directed edge `b -> a`, `b` appears before `a` in `order`. Furthermore, every DAG has at least one vertex with in-degree `0`; removing it leaves another DAG. Thus, `order.size() == numCourses` if and only if the graph is acyclic.

## K. Additional Learning Information
- **Key Takeaway:** Kahn's algorithm gives both a topological order and cycle detection (`order.size() < V`) in one clean BFS loop.
- **Pattern:** `P134 · Topological Sort (Kahn's)`.
- **Common Mistakes:**
  - Building the edge as `pre[0] -> pre[1]` instead of `pre[1] -> pre[0]`, which produces the reverse dependency order.
  - Returning `order` without checking `order.size() == numCourses`.
- **Interview Tips:** If the problem asks for the *lexicographically smallest* topological order, simply replace `std::queue` with `std::priority_queue<int, vector<int>, greater<int>>`.
- **Related Concepts:** Alien Dictionary (LC 269), Parallel Courses (LC 1136), Minimum Height Trees (LC 310).
