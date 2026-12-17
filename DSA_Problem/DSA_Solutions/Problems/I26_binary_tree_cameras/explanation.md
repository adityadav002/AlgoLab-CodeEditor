# A. Problem Information
- **Problem ID:** I26
- **Title:** Binary Tree Cameras
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/binary-tree-cameras/
- **Topic(s):** I Trees and BST, Binary Tree, Dynamic Programming, Greedy
- **Pattern:** P104 · Tree DP (Secondary: P120 · Interval Scheduling)
- **Difficulty:** Hard

---

# B. Original Information from Excel
- **Approach:** Return a tuple of states per node (e.g. rob/skip); combine child tuples in the parent.
- **What You Learn:** Three-state DP/greedy
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

# C. Problem Understanding
You are given the `root` of a binary tree. You can install cameras on the tree nodes, where each camera at a node can monitor:
- The node itself
- Its parent
- Its immediate children

Return the **minimum number of cameras** needed to monitor all nodes of the tree.

**Input / Output:**
- **Input:** `TreeNode* root`
- **Output:** `int` (minimum cameras required)

**Constraints:**
- The number of nodes in the tree is in the range `[1, 1000]`.
- `Node.val == 0`

**Key Observations:**
1. Placing a camera on a leaf node only covers the leaf and its parent. Placing a camera on the leaf's parent covers the leaf, the parent, the sibling (if any), and the grandparent — strictly dominating placing it on the leaf.
2. Therefore, we should process the tree **bottom-up (post-order)** and defer placing cameras as high up as possible, only placing one when a child would otherwise remain uncovered.

---

# D. Intuition
Consider a bottom-up post-order traversal. At any node, we only care about three possible states for its subtree:
- **State 0 (Uncovered):** The node is not monitored by any camera, and its entire subtree below it is already monitored. It relies on its parent to place a camera.
- **State 1 (Has Camera):** The node has a camera installed, so it monitors itself, its children, and its parent.
- **State 2 (Covered without Camera):** The node has no camera, but it is already monitored by at least one child (or it is `nullptr`).

Because we want to minimize cameras, we never place a camera at a leaf unless the tree has only 1 node. Instead, leaves return `0` (uncovered), forcing their parents to place a camera (`1`). Once a node places a camera, its parent is automatically covered (`2`).

---

# E. Optimal Approach
1. Maintain a counter `cameras = 0`.
2. Perform a post-order DFS `dfs(node)` returning the state (`0`, `1`, or `2`) of `node`:
   - **Base case:** If `node == nullptr`, return `2` (a null node doesn't need monitoring and doesn't have a camera).
   - Recursively compute `left = dfs(node->left)` and `right = dfs(node->right)`.
   - **Case 1 (`left == 0 || right == 0`):** At least one child is uncovered. We **must** place a camera at `node` so that child becomes covered. Increment `cameras` and return `1`.
   - **Case 2 (`left == 1 || right == 1`):** Both children are covered, and at least one has a camera. Thus `node` is covered by that child. Return `2`.
   - **Case 3 (both `left == 2` and `right == 2`):** Both children are covered without cameras. `node` is currently uncovered, so return `0` to let its parent handle it.
3. After `dfs(root)` finishes, if `root` itself returned `0` (it has no parent to cover it), increment `cameras` by `1`.
4. Return `cameras`.

**Alternative (Explicit 3-State Tree DP):**
Instead of greedy post-order, each node can return `{dp_has_cam, dp_covered_by_child, dp_uncovered}`. While equally `O(n)`, the greedy state machine avoids tuple allocations and overflow-prone `INF` sentinel arithmetic while yielding the exact same optimal result.

---

# F. C++ Solution
Uses post-order DFS with the 3-state greedy/DP encoding (`0`, `1`, `2`).
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I26_binary_tree_cameras/solution.cpp).

---

# G. Complexity Analysis
- **Time Complexity:** `O(n)` — Every node in the tree is visited once in post-order.
- **Auxiliary Space Complexity:** `O(h)` — Recursion call stack where `h` is the height of the tree (`O(log n)` for balanced trees, `O(n)` worst case for a skewed tree).
- **Total Space Complexity:** `O(n)` including the input tree nodes.

---

# H. Dry Run
Consider a chain of 3 nodes: `1 -> 2 -> 3` (left-skewed: `1` is root, `2` is `1->left`, `3` is `2->left`).
1. `dfs(3)`: left is `null` (`2`), right is `null` (`2`). Returns `0` (uncovered).
2. `dfs(2)`: `left = 0`, `right = 2`. Since `left == 0`, place camera at `2` (`cameras = 1`), return `1`.
3. `dfs(1)`: `left = 1`, `right = 2`. Since `left == 1`, `1` is covered by `2`'s camera, return `2`.
4. Back in `minCameraCover`: `dfs(root)` returned `2` (not `0`), so final answer is `1`.

---

# I. Edge Cases
- **Single node tree (`n = 1`):** `dfs(root)` gets `2, 2` from null children and returns `0`. Root check `if (dfs(root) == 0) ++cameras;` increments `cameras` to `1`.
- **Two-node tree (`1 -> 2`):** `2` returns `0`, `1` sees `0` and places a camera (`cameras = 1`), returns `1`. Total = `1`.
- **Skewed tree (`n = 1000`):** Recursion depth is `1000`, well within standard stack limits.
- **Perfect binary tree:** Leaves return `0`, their parents place cameras (`1`), grandparents are covered (`2`), etc.

---

# J. Correctness Explanation
**Greedy Exchange Argument:**
Suppose an optimal solution places a camera on a leaf `u` (when `u` has a parent `p`). Removing the camera from `u` and placing it on `p` still covers `u` and `p`, and additionally covers `p`'s other child and `p`'s parent. Thus there is always an optimal solution with no cameras on leaves.
By induction bottom-up:
- Whenever a child `c` is in state `0`, its subtree has no camera covering `c`. Since we already committed to not placing a camera at `c`, the **only** remaining node that can cover `c` is `node` (its parent). Thus placing a camera at `node` is forced.
- Whenever all children are covered (`1` or `2`) and at least one is `1`, `node` is already covered, and placing a camera at `node` would only cover `node->parent` — which is strictly dominated by placing the camera at `node->parent` itself.
- Whenever all children are `2`, `node` is uncovered; deferring the camera to `node->parent` covers `node`, `node->parent`, `node`'s sibling, and `node`'s grandparent, which is never worse than placing it at `node`.

---

# K. Additional Learning Information
- **Key Takeaway:** Bottom-up 3-state classification (`uncovered`, `has camera`, `covered`) solves vertex-dominating-set style problems on trees in linear time.
- **Pattern:** Tree DP (`P104`) / Greedy on Trees.
- **Common Mistakes:**
  - Returning `0` for `nullptr` instead of `2` (which would falsely force cameras onto every leaf).
  - Forgetting to check `if (dfs(root) == 0) ++cameras;` for the root node.
- **Interview Tips:** Clearly define the 3 states on the whiteboard before writing code; once the states are named, the transition table is trivial.
- **Related Concepts:** House Robber III (LC 337), Distribute Coins in Binary Tree (LC 979), Minimum Vertex Cover on Trees.
