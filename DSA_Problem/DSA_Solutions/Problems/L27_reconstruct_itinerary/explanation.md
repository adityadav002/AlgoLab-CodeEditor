# Reconstruct Itinerary

## A. Problem Information
- **ID:** L27 (Numeric ID: 250)
- **Title:** Reconstruct Itinerary
- **Platform:** LeetCode (Problem 332)
- **URL:** https://leetcode.com/problems/reconstruct-itinerary/
- **Topic(s):** Graphs, Eulerian Path, Hierholzer's Algorithm, DFS
- **Pattern:** P149 · Eulerian Path
- **Difficulty:** Hard (Sheet Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** `Hierholzer: DFS consuming edges, build the path in post-order, reverse at the end.`
- **What You Learn:** `Hierholzer`
- **Complexity:** `O(E)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given a list of airline `tickets` where `tickets[i] = [from_i, to_i]` represent the departure and arrival airports of one flight. Reconstruct the itinerary in order and return it.

All tickets belong to a man who departs from `"JFK"`, so the itinerary must begin with `"JFK"`. If there are multiple valid itineraries, return the one that has the **smallest lexical order** when read as a single list. All tickets must be used **once and only once** (it is guaranteed at least one valid itinerary exists).

**Constraints:**
- `1 <= tickets.length <= 300`
- `from_i.length == to_i.length == 3` (uppercase English letters), `from_i != to_i`.

**Key Observations:**
1. Using every directed edge (`ticket`) exactly once starting from `"JFK"` is the **Eulerian Path** problem on a directed multigraph (duplicate tickets can exist).
2. Greedily picking the lexicographically smallest edge in a standard DFS with backtracking can take exponential time on certain graphs, whereas **Hierholzer's algorithm** finds the Eulerian path in linear time (after sorting edges).

---

## D. Intuition
In an Eulerian path from `"JFK"`, at most one airport has `outdegree == indegree - 1` (the final destination, where we get "stuck" with no remaining outgoing flights). Every other airport we visit along the way has a closed cycle of flights returning to it if we take a detour.

Hierholzer's algorithm greedily traverses outgoing edges in lexicographical order, **removing** each edge as it is used. When DFS gets stuck at a node `u` (no outgoing edges left), `u` must be the end of the remaining sub-path, so we append `u` to `route` in **post-order**. Reversing `route` at the end produces the exact valid Eulerian path!

---

## E. Optimal Approach
### Hierholzer's Algorithm
1. Build an adjacency list `adj` mapping each departure airport to a min-heap (`priority_queue<string, vector<string>, greater<string>>`) of destination airports.
2. Run recursive `dfs("JFK")`:
   - While `adj[u]` is not empty:
     - Pop the lexicographically smallest destination `v` from `adj[u]`.
     - Recurse `dfs(v)`.
   - Append `u` to `route` (post-order).
3. Reverse `route` and return it.

---

## F. C++ Solution
The solution uses `unordered_map<string, priority_queue<...>>` to serve outgoing edges in lexicographical order and runs post-order DFS to construct the Eulerian path.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L27_reconstruct_itinerary/solution.cpp).

---

## G. Complexity Analysis
Let $E = \text{tickets.length}$ and $V \le E + 1$ be the number of unique airports.
- **Time Complexity:** $O(E \log E)$ due to pushing and popping all $E$ edges in min-heaps (once edges are sorted, Hierholzer's traversal itself is $O(E)$).
- **Auxiliary Space Complexity:** $O(E)$ for the adjacency min-heaps, recursion stack (depth $\le E + 1$), and `route`.
- **Total Space Complexity:** $O(E)$.

---

## H. Dry Run
**Input:** `tickets = [["JFK","KUL"],["JFK","NRT"],["NRT","JFK"]]`

1. `adj["JFK"] = ["KUL", "NRT"]` (min-heap), `adj["NRT"] = ["JFK"]`.
2. `dfs("JFK")`:
   - Pop `"KUL"` -> `dfs("KUL")`: no outgoing edges -> `route.push_back("KUL")`.
   - Back in `dfs("JFK")`, pop `"NRT"` -> `dfs("NRT")`:
     - Pop `"JFK"` -> `dfs("JFK")`: `adj["JFK"]` is now empty -> `route.push_back("JFK")`.
     - Back in `dfs("NRT")`: `route.push_back("NRT")`.
   - Back in `dfs("JFK")`: `route.push_back("JFK")`.
3. `route` = `["KUL", "JFK", "NRT", "JFK"]`.
4. Reverse `route` -> `["JFK", "NRT", "JFK", "KUL"]`.

Note how greedy DFS without post-order would get stuck at `"KUL"` first and fail, whereas Hierholzer's post-order naturally places `"KUL"` at the end!

---

## I. Edge Cases
- **Dead-end branch visited first lexically:** Handled seamlessly by post-order insertion (as shown in the dry run above).
- **Duplicate tickets (multigraph):** `priority_queue` stores all copies of an edge, so each ticket is consumed exactly once.
- **Single ticket (`[["JFK","ATL"]]`):** Returns `["JFK","ATL"]`.

---

## J. Correctness Explanation
When `dfs(u)` finishes its `while` loop, all outgoing edges from `u` have been consumed. If `u` is the unique dead-end (where `indegree > outdegree`), it is visited and pushed to `route` first (which becomes the **last** node after reversal). Any other node `w` visited earlier in the path only runs out of outgoing edges after all cycles through `w` have been traversed; pushing `w` in post-order inserts those cycles in-place before the continuation to the dead-end. Because at every node we always pick the lexicographically smallest available edge first, any earlier choice is only deferred if it leads to a dead-end (which *must* be the suffix of the itinerary), so the resulting path is guaranteed to be the lexicographically smallest Eulerian path.

---

## K. Additional Learning Information
- **Key Takeaway:** Hierholzer's algorithm builds an Eulerian path in **post-order** and reverses it at the end, avoiding backtracking completely.
- **Pattern:** Eulerian Path (Hierholzer's Algorithm).
- **Common Mistakes:**
  - Trying to use standard backtracking DFS without Hierholzer's post-order (TLE on dense/cyclic multigraphs).
  - Using `unordered_set` instead of a multiset/min-heap for destinations, which drops duplicate tickets.
- **Interview Tips:** Walk through `[["JFK","KUL"],["JFK","NRT"],["NRT","JFK"]]` to demonstrate why post-order + reverse is essential when the lexicographically smaller edge leads to a dead-end.
- **Related Concepts:** Cracking the Safe (LC 753), Valid Arrangement of Pairs (LC 2097).
