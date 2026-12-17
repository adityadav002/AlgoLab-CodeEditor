# I16 · Validate Binary Search Tree

## A. Problem Information
- **ID:** I16 (Num ID: 181)
- **Title:** Validate Binary Search Tree
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/validate-binary-search-tree/
- **Topic(s):** Trees, Binary Search Tree, Depth-First Search
- **Pattern:** P100 · BST Operations
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Search/insert by comparison; delete via 3 cases; validate with (low, high) bounds, not just the parent.`
- **Hint / What You Learn:** `Pass bounds down`
- **Complexity:** `O(h)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given the `root` of a binary tree, determine if it is a valid binary search tree (BST).

A valid BST is defined as follows:
1. The left subtree of a node contains only nodes with keys **strictly less than** the node's key.
2. The right subtree of a node contains only nodes with keys **strictly greater than** the node's key.
3. Both the left and right subtrees must also be binary search trees.

- **Input:** `TreeNode* root`
- **Output:** `bool` (`true` if valid BST, `false` otherwise)
- **Constraints:**
  - Number of nodes in the tree is in `[1, 10^4]`.
  - `-2^31 <= Node.val <= 2^31 - 1`
- **Key Observation:** Checking only `node->left->val < node->val < node->right->val` is insufficient because a node in the right subtree of an ancestor must still be strictly greater than that ancestor (e.g., a node in `root->right->left` could be smaller than `root->val` while still being smaller than `root->right->val`).

---

## D. Intuition
Every node in a BST is constrained by an open interval `(low, high)` inherited from its ancestors:
- Moving to a left child tightens the upper bound to `node->val`: `(low, node->val)`.
- Moving to a right child tightens the lower bound to `node->val`: `(node->val, high)`.

Because node values can be `INT_MIN` (`-2^31`) or `INT_MAX` (`2^31 - 1`), using `int` for `low` and `high` would cause false failures or overflow. Using `long long` with `LLONG_MIN` and `LLONG_MAX` as the initial bounds safely accommodates all 32-bit signed integers.

---

## E. Optimal Approach
1. Define a recursive helper `validate(node, low, high)`.
2. Base case: if `node == nullptr`, return `true`.
3. Check if `low < node->val < high`. If `node->val <= low || node->val >= high`, return `false`.
4. Recursively validate:
   - `validate(node->left, low, node->val)`
   - `validate(node->right, node->val, high)`
5. Return `true` only if both subtrees are valid.

**Alternative:** Iterative or Morris in-order traversal checking that each visited value is strictly greater than the previous value. Morris traversal achieves $O(1)$ auxiliary space, whereas recursive bounds checking is simpler and uses $O(h)$ call-stack space.

---

## F. C++ Solution
The solution implements `Solution::isValidBST(TreeNode* root)` using top-down `(low, high)` bounds with `long long` limits to avoid boundary issues at `INT_MIN` and `INT_MAX`.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes in the tree. Every node is visited at most once (early termination on the first violation).
- **Auxiliary Space Complexity:** $O(h)$, where $h$ is the height of the tree, due to the recursion call stack ($O(\log n)$ for a balanced BST, $O(n)$ in the worst case for a skewed tree).
- **Total Space Complexity:** $O(n)$ including the input tree nodes.

---

## H. Dry Run
Consider tree: `[5, 1, 4, null, null, 3, 6]`
```
    5
   / \
  1   4
     / \
    3   6
```
1. `validate(5, -inf, +inf)`: `-inf < 5 < +inf` -> ok.
   - Left: `validate(1, -inf, 5)`: `-inf < 1 < 5` -> ok, children `nullptr` -> `true`.
   - Right: `validate(4, 5, +inf)`: `4 <= 5` -> returns `false`!
2. Overall result: `false`.

---

## I. Edge Cases
- Single node with `INT_MIN` or `INT_MAX`: handled safely by `long long` bounds (`LLONG_MIN < INT_MIN < LLONG_MAX`).
- Duplicate values (e.g., `[2, 2, 2]`): strict inequality `val <= low || val >= high` rejects duplicates.
- Deeply skewed tree ($n = 10^4$): recursion depth is $10^4$, which fits within standard stack limits.

---

## J. Correctness Explanation
**Invariant:** For any subtree rooted at `node`, `validate(node, low, high)` returns `true` if and only if the subtree is a valid BST and every key $x$ in the subtree satisfies $\text{low} < x < \text{high}$.
- **Base case:** An empty tree vacuously satisfies both conditions.
- **Inductive step:** If `node->val` lies in $(\text{low}, \text{high})$, then by the inductive hypothesis on `node->left` with $(\text{low}, \text{node->val})$ and `node->right` with $(\text{node->val}, \text{high})$, all keys in the left subtree are in $(\text{low}, \text{node->val})$ (hence $< \text{node->val}$) and all keys in the right subtree are in $(\text{node->val}, \text{high})$ (hence $> \text{node->val}$). Thus the entire subtree at `node` is a valid BST within $(\text{low}, \text{high})$.

---

## K. Additional Learning Information
- **Key Takeaway:** Always propagate ancestor constraints `(low, high)` down the tree rather than only comparing a node with its immediate children.
- **Pattern:** P100 · BST Operations.
- **Common Mistakes:**
  - Only checking `node->left->val < node->val < node->right->val`.
  - Using `INT_MIN` and `INT_MAX` as sentinel bounds without `long long` (fails when a node actually holds `INT_MIN` or `INT_MAX`).
  - Allowing `<=` instead of strict `<` for BSTs without duplicates.
- **Interview Tips:** Mention both the `(low, high)` top-down approach and the in-order strictly-increasing approach, noting that Morris in-order can reduce auxiliary space to $O(1)$.
