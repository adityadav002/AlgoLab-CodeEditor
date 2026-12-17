# I10 · Binary Tree Zigzag Level Order Traversal

## A. Problem Information
- **ID:** I10
- **Title:** Binary Tree Zigzag Level Order Traversal
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/
- **Topic(s):** Trees and BST, Binary Tree, BFS
- **Pattern:** P91 · BFS / Level Order
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Queue with a per-level loop over len(q).
- **What You Learn (Hint / Learning):** Direction flag
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given the `root` of a binary tree, return the **zigzag level order traversal** of its nodes' values:
- Level 0: left to right
- Level 1: right to left
- Level 2: left to right
- Alternating direction on each subsequent level.

**Input:** `TreeNode* root`
**Output:** `vector<vector<int>>`

**Typical Constraints:**
- The number of nodes in the tree is in the range `[0, 2000]`.
- `-100 <= Node.val <= 100`.

**Key Observations:**
1. The traversal order of nodes in the queue can remain standard left-to-right BFS; only the **placement** of values in the current level's output vector needs to alternate.
2. Pre-sizing `vector<int> level(levelSize)` lets us write `curr->val` directly at index `i` (when `leftToRight == true`) or `levelSize - 1 - i` (when `leftToRight == false`), avoiding an extra `std::reverse` pass.

---

## D. Intuition
Keep the BFS queue simple and invariant: always enqueue `left` then `right` so every level in the queue is strictly ordered left-to-right. Track a boolean `leftToRight` flag that flips after each level. During the per-level loop, write `curr->val` directly into its forward or mirrored index in a pre-allocated `level` vector.

---

## E. Optimal Approach
1. If `root == nullptr`, return `{}`.
2. Initialize `queue<TreeNode*> q` with `root`, and `bool leftToRight = true`.
3. While `!q.empty()`:
   - `int levelSize = q.size()`.
   - Allocate `vector<int> level(levelSize)`.
   - For `i = 0` to `levelSize - 1`:
     - Pop `curr = q.front()`.
     - Compute `idx = leftToRight ? i : (levelSize - 1 - i)`.
     - Set `level[idx] = curr->val`.
     - Enqueue `curr->left` and `curr->right` if non-null.
   - Push `level` to `result` and flip `leftToRight = !leftToRight`.
4. Return `result`.

---

## F. C++ Solution
Uses standard BFS with a `leftToRight` flag and index mirroring (`levelSize - 1 - i`) into a pre-sized level vector.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I10_binary_tree_zigzag_level_order_traversal/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. Each node is visited once and written directly to its final index in $O(1)$ time.
- **Auxiliary Space Complexity:** $O(w) \subseteq O(n)$, where $w$ is the maximum width of the tree (for the BFS queue).
- **Total Space Complexity:** $O(n)$ including the output.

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
- Start: `q = [3]`, `leftToRight = true`.
- Level 0 (`size = 1`): `idx = 0` -> `level = [3]`. Enqueue `9, 20`. `leftToRight = false`.
- Level 1 (`size = 2`):
  - `i = 0`: `curr = 9`, `idx = 2 - 1 - 0 = 1` -> `level[1] = 9`.
  - `i = 1`: `curr = 20`, `idx = 2 - 1 - 1 = 0` -> `level[0] = 20`. Enqueue `15, 7`.
  - `level = [20, 9]`. `leftToRight = true`.
- Level 2 (`size = 2`):
  - `i = 0`: `curr = 15`, `idx = 0` -> `level[0] = 15`.
  - `i = 1`: `curr = 7`, `idx = 1` -> `level[1] = 7`.
  - `level = [15, 7]`.

Result: `[[3], [20, 9], [15, 7]]`.

---

## I. Edge Cases
- **Empty tree (`root == nullptr`):** Returns `{}`.
- **Single node:** Returns `[[root->val]]`.
- **Skewed tree:** Each level has size `1`, so `levelSize - 1 - i == 0 == i`; returns `[[1], [2], ...]`.

---

## J. Correctness Explanation
By the standard BFS level-order invariant, the `levelSize` nodes popped in iteration `d` appear in left-to-right order (`i = 0, 1, ..., levelSize - 1`).
- When `d` is even (`leftToRight == true`), placing item `i` at `i` preserves left-to-right order.
- When `d` is odd (`leftToRight == false`), placing item `i` at `levelSize - 1 - i` reverses the sequence into right-to-left order.
Enqueuing `left` then `right` preserves the BFS invariant for iteration `d + 1`.

---

## K. Additional Learning Information
- **Key Takeaway:** Keep the BFS queue order unchanged (`left` then `right`) and only reverse the output placement using a direction flag.
- **Pattern:** P91 · BFS / Level Order.
- **Common Mistakes:**
  - Changing the child enqueue order (`right` before `left`) inside a normal `queue` — that scrambles the order of the *next* level unless you use a `deque` and pop from alternating ends.
- **Related Concepts:** Binary Tree Level Order Traversal (LC 102), Binary Tree Level Order Traversal II (LC 107).
