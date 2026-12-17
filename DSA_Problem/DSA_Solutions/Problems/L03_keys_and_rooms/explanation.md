# L03 · Keys and Rooms

## A. Problem Information
- **ID:** L03
- **Title:** Keys and Rooms
- **Platform:** LeetCode (841)
- **URL:** https://leetcode.com/problems/keys-and-rooms/
- **Topic(s):** Graph, DFS, BFS
- **Pattern:** P131 · DFS
- **Difficulty:** Medium (Excel Level: Easy)

---

## B. Original Information from Excel
- **Approach:** Recursion/stack with a visited set; use for components, reachability and paths.
- **Hint / What You Learn:** Reachability
- **Expected Complexity:** O(V+E)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
There are `n` rooms labeled `0` to `n - 1`. All rooms are locked except room `0`. Each room `i` contains a list of keys `rooms[i]`, where each key unlocks the corresponding room. Return `true` if you can visit **all** `n` rooms starting from room `0`, and `false` otherwise.

**Constraints (LeetCode 841):**
- $2 \le n \le 1000$
- $0 \le \text{rooms}[i].\text{length} \le 1000$
- Total keys across all rooms $\le 3000$

---

## D. Intuition
This is a **directed graph reachability** problem: `rooms` is already an adjacency list where `rooms[u]` lists all directed edges `u -> v`. Starting from vertex `0`, we can reach all rooms if and only if a DFS (or BFS) from `0` visits all `n` vertices.

---

## E. Optimal Approach
1. Initialize `vector<bool> visited(n, false)`.
2. Run `dfs(0, rooms, visited)` which:
   - Marks `visited[room] = true` and starts `count = 1`.
   - For each `key` in `rooms[room]`: if `!visited[key]`, recursively adds `dfs(key, rooms, visited)`.
   - Returns `count`.
3. Return `dfs(0, rooms, visited) == n`.

---

## F. C++ Solution
Implemented in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L03_keys_and_rooms/solution.cpp).
Runs a single DFS from room `0` directly over the `rooms` adjacency list and compares the visited count against `n`.

---

## G. Complexity Analysis
- **Time Complexity:** $O(V + E)$ — where $V = n$ rooms and $E$ is the total number of keys. Each room and key is processed at most once.
- **Auxiliary Space:** $O(V)$ — for the `visited` array and worst-case recursion stack of depth $n$.
- **Total Space:** $O(V + E)$ (input `rooms` is $O(V + E)$).

---

## H. Dry Run
`rooms = [[1,3],[3,0,1],[2],[0]]`:
1. Start at `0`: `visited[0] = true`, `count = 1`.
2. Key `1`: visit `1`, `visited[1] = true`.
   - Key `3`: visit `3`, `visited[3] = true`.
     - Key `0`: already visited.
   - Key `0`, `1`: already visited.
3. Back to `0`, key `3`: already visited.
4. Total visited = `3 != 4` (room `2` unreachable) -> return `false`.

---

## I. Edge Cases
- **Duplicate keys in a room / self-keys (`rooms[i]` contains `i`):** Handled safely by `if (!visited[key])`.
- **Room `0` has no keys (`rooms[0] = []`) with $n \ge 2$:** Returns `false` immediately after visiting only room `0`.
- **Cycles:** `visited` prevents infinite recursion.

---

## J. Correctness Explanation
Any sequence of unlocking rooms corresponds to a directed walk starting at vertex `0`. By standard graph traversal correctness, DFS from `0` visits a vertex `v` if and only if there is a directed path from `0` to `v`. Counting visited vertices and checking equality with `n` directly answers whether every room is reachable.

---

## K. Additional Learning Information
- **Key Takeaway:** Recognize when an input like `rooms` is already a directed adjacency list—no graph construction needed.
- **Pattern:** P131 · DFS (Single-Source Reachability).
- **Common Mistakes:**
  - Forgetting `visited`, causing infinite loops on cycles like `0 -> 1 -> 0`.
  - Assuming `rooms[i]` cannot contain duplicates or self-loops.
- **Interview Tips:** Note that we don't even need a separate loop over `visited` at the end if `dfs` returns the visited count directly.
- **Related Concepts:** Find if Path Exists in Graph (LeetCode 1971), Number of Provinces (LeetCode 547).
