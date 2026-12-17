# L06 · Clone Graph

## A. Problem Information
- **ID:** L06
- **Title:** Clone Graph
- **Platform:** LeetCode (133)
- **URL:** https://leetcode.com/problems/clone-graph/
- **Topic(s):** Graph, DFS, BFS, Hash Table
- **Pattern:** P148 · Graph Cloning
- **Difficulty:** Medium (Excel Level: Medium)

---

## B. Original Information from Excel
- **Approach:** Map old->new nodes with DFS/BFS; create the node before recursing so cycles work.
- **Hint / What You Learn:** Old -> new map
- **Expected Complexity:** O(V+E)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a reference to a `Node` in a **connected undirected graph**, return a **deep copy (clone)** of the graph. Each node contains an integer `val` and a list `neighbors` of `Node*`.

**Constraints (LeetCode 133):**
- Number of nodes in the graph is in $[0, 100]$.
- $1 \le \text{Node.val} \le 100$ (unique for each node).
- No repeated edges and no self-loops; graph is connected (or empty if `node == nullptr`).

---

## D. Intuition
Unlike trees, graphs can contain **cycles** and **shared neighbors** (multiple paths to the same node). If we naively create a new `Node` every time we traverse an edge, we will either loop infinitely on cycles or create duplicate copies of the same node.
Instead, maintain a hash map `cloned: old Node* -> new Node*`. The critical ordering rule is:
- **Insert `cloned[node] = copy` immediately upon creating `copy`, BEFORE recursing on `node->neighbors`.**
That way, any cycle leading back to `node` finds `cloned[node]` already populated and returns `copy` immediately.

---

## E. Optimal Approach
1. If `node == nullptr`, return `nullptr`.
2. Maintain `unordered_map<Node*, Node*> cloned`.
3. In `dfs(node)`:
   - If `node` is already in `cloned`, return `cloned[node]`.
   - Allocate `Node* copy = new Node(node->val)` and set `cloned[node] = copy`.
   - For each `neighbor` in `node->neighbors`, push `dfs(neighbor)` into `copy->neighbors`.
   - Return `copy`.

---

## F. C++ Solution
Implemented in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L06_clone_graph/solution.cpp).
Includes the LeetCode `Node` definition, clears `cloned` at the start of `cloneGraph`, and performs DFS with pre-recursion map insertion.

---

## G. Complexity Analysis
- **Time Complexity:** $O(V + E)$ — each vertex is cloned once and each edge is traversed once per endpoint.
- **Auxiliary Space:** $O(V)$ — `cloned` stores $V$ entries and the recursion stack has depth at most $V$ (excluding the $O(V + E)$ cloned graph output itself).
- **Total Space:** $O(V + E)$.

---

## H. Dry Run
Graph: `1 -- 2` (2-node cycle):
1. `dfs(1)`: not in `cloned`. Create `1'`, `cloned[1] = 1'`.
2. Recurse on neighbor `2`: `dfs(2)` creates `2'`, `cloned[2] = 2'`.
   - Neighbor `1` of `2`: `dfs(1)` finds `1` in `cloned`, returns `1'`. `2'->neighbors = [1']`.
   - `dfs(2)` returns `2'`.
3. `1'->neighbors = [2']`.
4. Return `1'`. Both nodes are deep-copied with symmetric edges.

---

## I. Edge Cases
- **Empty graph (`node == nullptr`):** Returns `nullptr`.
- **Single node with no neighbors:** Returns a new `Node(node->val)` with empty `neighbors`.
- **Cycles (triangles, 4-cycles, etc.):** Resolved safely because `cloned[node]` is set before recursing.

---

## J. Correctness Explanation
By structural induction on the DFS:
1. Every reachable original node `u` is allocated a unique clone `u'` exactly once (the first time `dfs(u)` is called).
2. Because `cloned[u] = u'` is recorded before iterating `u->neighbors`, every recursive call `dfs(v)` for a neighbor `v` returns the unique clone `v'`, even if `v` is an ancestor on the current DFS stack.
3. Thus `u'->neighbors` contains the exact clones of `u->neighbors` in the same order, producing an isomorphic deep copy.

---

## K. Additional Learning Information
- **Key Takeaway:** Always register the `old -> new` mapping **before** recursing into neighbors when cloning cyclic structures.
- **Pattern:** P148 · Graph Cloning.
- **Common Mistakes:**
  - Inserting into `cloned` *after* the neighbor loop, which causes infinite recursion on cycles.
  - Forgetting `if (node == nullptr) return nullptr;`.
- **Interview Tips:** BFS works identically: enqueue `node`, create `cloned[node]`, and whenever an unvisited neighbor `nb` is seen, create `cloned[nb]` and enqueue `nb` before linking `cloned[curr]->neighbors.push_back(cloned[nb])`.
- **Related Concepts:** Copy List with Random Pointer (LeetCode 138), Clone Binary Tree With Random Pointer (LeetCode 1485).
