# I08 · Path Sum

## A. Problem Information
- **ID:** I08
- **Title:** Path Sum
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/path-sum/
- **Topic(s):** Trees and BST, Binary Tree, DFS
- **Pattern:** P97 · Path Sum
- **Difficulty:** Easy

---

## B. Original Information from Excel
- **Approach:** Pass the remaining sum down; backtrack paths; prefix sums + hash map for any-node paths.
- **What You Learn (Hint / Learning):** Root-to-leaf check
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given the `root` of a binary tree and an integer `targetSum`, return `true` if the tree has a **root-to-leaf** path such that adding up all the values along the path equals `targetSum`.

A **leaf** is a node with no children (`left == nullptr && right == nullptr`).

**Input:** `TreeNode* root`, `int targetSum`
**Output:** `bool`

**Typical Constraints:**
- The number of nodes in the tree is in the range `[0, 5000]`.
- `-1000 <= Node.val <= 1000`.
- `-1000 <= targetSum <= 1000`.

**Key Observations:**
1. The path **must** start at `root` and **must** end at a **leaf** node (not at a `nullptr` child of a non-leaf node).
2. Node values can be negative, so we cannot prune early when the running sum exceeds `targetSum`.

---

## D. Intuition
As we traverse down from the root, we know the remaining sum needed from the current node to a leaf: `remaining - node->val`.
When we reach a leaf (`node->left == nullptr && node->right == nullptr`), we simply check whether `remaining == 0`. For internal nodes, a valid path exists if either the left subtree or the right subtree has a valid path with the updated remaining sum.

---

## E. Optimal Approach
1. Call a recursive helper `dfs(root, static_cast<long long>(targetSum))` (using `long long` avoids any signed overflow even for extreme `int` inputs).
2. In `dfs(node, remaining)`:
   - If `node == nullptr`, return `false`.
   - Subtract `node->val` from `remaining`.
   - If `node` is a leaf (`node->left == nullptr && node->right == nullptr`), return `remaining == 0`.
   - Otherwise, return `dfs(node->left, remaining) || dfs(node->right, remaining)`.

---

## F. C++ Solution
Top-down DFS passing the remaining target sum down to leaves, short-circuiting as soon as a valid root-to-leaf path is found.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I08_path_sum/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. Each node is visited at most once.
- **Auxiliary Space Complexity:** $O(h)$, where $h$ is the height of the tree, for the recursion call stack ($O(\log n)$ balanced, $O(n)$ worst-case skewed).
- **Total Space Complexity:** $O(n)$ including the input tree.

---

## H. Dry Run
Consider tree:
```
      5
     / \
    4   8
   /   / \
  11  13  4
 /  \      \
7    2      1
```
`targetSum = 22`:
1. `dfs(5, 22)` -> `rem = 17` -> recurse left `dfs(4, 17)`.
2. `dfs(4, 17)` -> `rem = 13` -> recurse left `dfs(11, 13)`.
3. `dfs(11, 13)` -> `rem = 2` -> recurse left `dfs(7, 2)`:
   - `dfs(7, 2)` -> `rem = -5`, leaf -> `false`.
4. `dfs(11, 13)` -> recurse right `dfs(2, 2)`:
   - `dfs(2, 2)` -> `rem = 0`, leaf -> returns `true`!
5. Short-circuits `||` all the way back up and returns `true`.

---

## I. Edge Cases
- **Empty tree (`root == nullptr, targetSum == 0`):** Must return `false` (there is no root-to-leaf path). Our `if (node == nullptr) return false;` handles this correctly.
- **Root has one child (`[1, 2], targetSum = 1`):** Node `1` is NOT a leaf because it has a left child `2`. Checking `node->left == nullptr && node->right == nullptr` ensures `1` does not falsely return `true` when `remaining` reaches `0` at `1`.
- **Negative node values / negative targetSum:** Handled naturally because we never prune early.

---

## J. Correctness Explanation
`dfs(node, remaining)` returns `true` if and only if there is a path from `node` to a leaf in `node`'s subtree whose values sum to `remaining`:
- If `node == nullptr`, no node-to-leaf path exists, so `false`.
- If `node` is a leaf, the only node-to-leaf path is `[node]`, which sums to `remaining` iff `remaining - node->val == 0`.
- If `node` is an internal node, any path from `node` to a leaf must go through `node->left` or `node->right` with remaining sum `remaining - node->val`.

---

## K. Additional Learning Information
- **Key Takeaway:** Always check `node->left == nullptr && node->right == nullptr` for leaf conditions rather than checking `remaining == 0` at `nullptr` (which would falsely accept a non-leaf node with one child).
- **Pattern:** P97 · Path Sum.
- **Common Mistakes:**
  - Checking `if (node == nullptr) return remaining == 0;` — this fails on `[1, 2]` with `targetSum = 1`.
  - Returning `true` for empty tree when `targetSum == 0`.
- **Related Concepts:** Path Sum II (LC 113), Path Sum III (LC 437), Sum Root to Leaf Numbers (LC 129).
