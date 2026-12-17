# I11 · Binary Tree Right Side View

## A. Problem Information
- **ID:** I11
- **Title:** Binary Tree Right Side View
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/binary-tree-right-side-view/
- **Topic(s):** Trees and BST, Binary Tree, BFS
- **Pattern:** P102 · Binary Tree Views
- **Secondary Pattern(s):** P91 · BFS / Level Order
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Level order taking the last/first node per level; vertical order via (col,row) coordinates.
- **What You Learn (Hint / Learning):** Last node per level
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given the `root` of a binary tree, imagine yourself standing on the **right side** of it, and return the values of the nodes you can see ordered from **top to bottom**.

**Input:** `TreeNode* root`
**Output:** `vector<int>`

**Typical Constraints:**
- The number of nodes in the tree is in the range `[0, 100]`.
- `-100 <= Node.val <= 100`.

**Key Observations:**
1. At each depth `d`, the node visible from the right side is the **rightmost** node at depth `d` — regardless of whether it is a right child or a left child.
2. In a standard left-to-right level-order traversal (BFS), the rightmost node at level `d` is simply the **last** node popped in that level (`i == levelSize - 1`).

---

## D. Intuition
If you look at the tree from the right, each horizontal level contributes at most one visible node: the one furthest to the right. Using BFS with a per-level `levelSize` loop, nodes at depth `d` are visited strictly from left to right, so the `levelSize - 1`-th node is guaranteed to be the rightmost node at depth `d`.

---

## E. Optimal Approach
1. If `root == nullptr`, return `{}`.
2. Push `root` into `queue<TreeNode*> q`.
3. While `!q.empty()`:
   - `int levelSize = q.size()`.
   - For `i = 0` to `levelSize - 1`:
     - Pop `curr = q.front()`.
     - If `i == levelSize - 1`, append `curr->val` to `result`.
     - Enqueue `curr->left` and `curr->right` if non-null.
4. Return `result`.

**Alternative (Right-first DFS):**
- Traverse `root -> right -> left` passing `depth`. Whenever `depth == result.size()`, append `node->val`. This uses $O(h)$ auxiliary space instead of $O(w)$, which is better for wide trees and worse for skewed trees. Both are $O(n)$ time.

---

## F. C++ Solution
Uses BFS level-order traversal, recording the last node (`i == levelSize - 1`) of each level.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I11_binary_tree_right_side_view/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. Each node is enqueued and dequeued once.
- **Auxiliary Space Complexity:** $O(w) \subseteq O(n)$, where $w$ is the maximum width of the tree.
- **Total Space Complexity:** $O(n)$.

---

## H. Dry Run
Consider:
```
    1
   / \
  2   3
   \
    5
```
- Start: `q = [1]`.
- Level 0 (`size = 1`): `i = 0 == size - 1` -> `result.push_back(1)`. Enqueue `2, 3`.
- Level 1 (`size = 2`):
  - `i = 0`: pop `2`, enqueue `5`.
  - `i = 1 == size - 1`: pop `3`, `result.push_back(3)`.
- Level 2 (`size = 1`):
  - `i = 0 == size - 1`: pop `5`, `result.push_back(5)`.

Result: `[1, 3, 5]`. Notice `5` is a left-subtree descendant, yet visible from the right because `3` has no children.

---

## I. Edge Cases
- **Empty tree (`root == nullptr`):** Returns `{}`.
- **Single node:** Returns `[root->val]`.
- **Left-heavy tree (no right children at all):** Every node is the last node of its level, so all nodes appear in `result`.

---

## J. Correctness Explanation
By the BFS level-order invariant, the `levelSize` nodes processed in iteration `d` are all nodes at depth `d`, ordered strictly from left to right. Therefore, the node at `i = levelSize - 1` is the rightmost node at depth `d`, which is precisely the node visible from the right side at depth `d`.

---

## K. Additional Learning Information
- **Key Takeaway:** Right-side view (and left-side view) reduces directly to picking the last (or first) node of each BFS level.
- **Pattern:** P102 · Binary Tree Views.
- **Common Mistakes:**
  - Simply following `root = root->right` greedily, which misses nodes in the left subtree that extend deeper than the right subtree.
- **Related Concepts:** Binary Tree Level Order Traversal (LC 102), Top/Bottom View of Binary Tree, Vertical Order Traversal (LC 987).
