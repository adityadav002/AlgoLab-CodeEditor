# I09 · Binary Tree Level Order Traversal

## A. Problem Information
- **ID:** I09
- **Title:** Binary Tree Level Order Traversal
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/binary-tree-level-order-traversal/
- **Topic(s):** Trees and BST, Binary Tree, BFS
- **Pattern:** P91 · BFS / Level Order
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Queue with a per-level loop over len(q).
- **What You Learn (Hint / Learning):** Level-size loop
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given the `root` of a binary tree, return the **level order traversal** of its nodes' values (i.e., from left to right, level by level).

**Input:** `TreeNode* root`
**Output:** `vector<vector<int>>`

**Typical Constraints:**
- The number of nodes in the tree is in the range `[0, 2000]`.
- `-1000 <= Node.val <= 1000`.

**Key Observations:**
1. Nodes at depth `d` must be grouped together in `result[d]` in left-to-right order.
2. Standard Breadth-First Search (BFS) with a FIFO queue visits nodes in non-decreasing order of depth.
3. By snapshotting `q.size()` at the start of each iteration of the `while (!q.empty())` loop, we process *all* nodes of the current level before moving to the next.

---

## D. Intuition
A plain BFS queue mixes nodes from level `d` and level `d + 1` in the queue at the same time. However, right before we start popping nodes from level `d`, *every* node currently in the queue belongs to level `d`, and *no* node from level `d + 1` has been pushed yet.
Therefore, recording `levelSize = q.size()` and looping exactly `levelSize` times isolates one complete level per outer loop iteration.

---

## E. Optimal Approach
1. If `root == nullptr`, return an empty `vector<vector<int>>`.
2. Push `root` into a `queue<TreeNode*> q`.
3. While `q` is not empty:
   - Set `levelSize = q.size()`.
   - Create `vector<int> level` (with `reserve(levelSize)`).
   - Loop `i` from `0` to `levelSize - 1`:
     - Pop `curr = q.front()`.
     - Append `curr->val` to `level`.
     - If `curr->left != nullptr`, push `curr->left`.
     - If `curr->right != nullptr`, push `curr->right`.
   - Append `level` to `result`.
4. Return `result`.

**Alternative:**
- Pre-order DFS passing `depth` and appending to `result[depth]` also runs in $O(n)$ time and $O(h)$ auxiliary stack space, which can be better on balanced trees ($O(\log n)$ vs $O(n)$ queue width) or worse on skewed trees ($O(n)$ stack vs $O(1)$ queue). BFS is the canonical iterative approach.

---

## F. C++ Solution
Iterative BFS using `std::queue<TreeNode*>` and a per-level `levelSize` snapshot loop.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I09_binary_tree_level_order_traversal/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. Every node is enqueued and dequeued exactly once.
- **Auxiliary Space Complexity:** $O(w)$, where $w$ is the maximum width of the tree. In a complete binary tree, the last level holds $\lceil n / 2 \rceil$ nodes, so $O(n)$ in the worst case.
- **Total Space Complexity:** $O(n)$ (also required for the output `vector<vector<int>>`).

---

## H. Dry Run
Consider:
```
    3
   / \
  9  20
    /  \
   15   7
```
- Start: `q = [3]`.
- Level 0 (`levelSize = 1`): pop `3`, push `9, 20`. `level = [3]`. `q = [9, 20]`.
- Level 1 (`levelSize = 2`):
  - pop `9`, no children.
  - pop `20`, push `15, 7`.
  - `level = [9, 20]`. `q = [15, 7]`.
- Level 2 (`levelSize = 2`):
  - pop `15`, no children.
  - pop `7`, no children.
  - `level = [15, 7]`. `q = []`.

Result: `[[3], [9, 20], [15, 7]]`.

---

## I. Edge Cases
- **Empty tree (`root == nullptr`):** Immediately returns `{}`.
- **Single node (`[1]`):** Returns `[[1]]`.
- **Skewed tree:** Each level has size `1`; returns `[[1], [2], [3], ...]`.

---

## J. Correctness Explanation
**Loop Invariant:** At the start of each iteration of the `while` loop (say iteration `d`), the queue contains all nodes at depth `d` in left-to-right order, and no other nodes.
- **Base case (`d = 0`):** `q` contains `[root]`, which is all nodes at depth `0`.
- **Inductive step:** Processing `levelSize` nodes pops every node at depth `d` in left-to-right order and enqueues their non-null children (`left` before `right`), so when the `for` loop finishes, `q` contains exactly all nodes at depth `d + 1` in left-to-right order.

---

## K. Additional Learning Information
- **Key Takeaway:** Snapshotting `q.size()` at the top of the BFS loop is the standard template for all level-by-level tree and graph problems.
- **Pattern:** P91 · BFS / Level Order.
- **Common Mistakes:**
  - Checking `q.size()` directly in the `for` loop condition (`for (int i = 0; i < q.size(); ++i)`), which breaks because `q.size()` grows as children are pushed!
  - Forgetting to guard against `root == nullptr` before `q.push(root)`.
- **Related Concepts:** Zigzag Level Order (LC 103), Binary Tree Right Side View (LC 199), Average of Levels in Binary Tree (LC 637).
