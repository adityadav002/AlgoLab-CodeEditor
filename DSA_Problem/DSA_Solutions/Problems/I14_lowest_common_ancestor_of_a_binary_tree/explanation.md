# I14 · Lowest Common Ancestor of a Binary Tree

## A. Problem Information
- **ID:** I14
- **Title:** Lowest Common Ancestor of a Binary Tree
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/
- **Topic(s):** Trees and BST, Binary Tree, DFS
- **Pattern:** P96 · Lowest Common Ancestor
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Binary tree: both sides non-null => current node. BST: walk by value comparison.
- **What You Learn (Hint / Learning):** Both-sides-non-null rule
- **Complexity:** O(n) / O(h)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a binary tree, find the **lowest common ancestor (LCA)** of two given nodes `p` and `q` in the tree.

According to the definition of LCA: "The lowest common ancestor is defined between two nodes `p` and `q` as the lowest node in `T` that has both `p` and `q` as descendants (where we allow **a node to be a descendant of itself**)."

**Input:** `TreeNode* root`, `TreeNode* p`, `TreeNode* q`
**Output:** `TreeNode*`

**Typical Constraints:**
- The number of nodes in the tree is in the range `[2, 10^5]`.
- `-10^9 <= Node.val <= 10^9`.
- All `Node.val` are **unique**.
- `p != q`, and both `p` and `q` will exist in the tree.

**Key Observations:**
1. Since `p` and `q` are guaranteed to exist in the tree, if `root == p` (or `root == q`), then `p` is an ancestor of `q` (or `q` is in the other branch), so `root` can be returned immediately without even searching below `root`!
2. For any node `root`, if `p` is found in `root->left` and `q` is found in `root->right` (or vice versa), then `root` is the exact split point — their LCA.

---

## D. Intuition
Think of `lowestCommonAncestor(root, p, q)` as a bottom-up signal:
- If `root` is `nullptr`, return `nullptr` (neither `p` nor `q` found here).
- If `root == p` or `root == q`, return `root` (we found one of the targets, and if the other target is in `root`'s subtree, `root` itself is the LCA!).
- Otherwise, search `left` and `right`:
  - If **both** `leftRes` and `rightRes` are non-null, one target is on the left and the other is on the right, so `root` is the LCA!
  - If only one side is non-null, propagate that non-null result upward (it is either the single found target or the already-determined LCA).

---

## E. Optimal Approach
1. Base case: if `root == nullptr || root == p || root == q`, return `root`.
2. Recurse on `leftRes = lowestCommonAncestor(root->left, p, q)`.
3. Recurse on `rightRes = lowestCommonAncestor(root->right, p, q)`.
4. If `leftRes != nullptr && rightRes != nullptr`, return `root`.
5. Otherwise, return `leftRes != nullptr ? leftRes : rightRes`.

---

## F. C++ Solution
Single-pass post-order DFS implementing the "both sides non-null => current node" rule.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I14_lowest_common_ancestor_of_a_binary_tree/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. Each node is visited at most once.
- **Auxiliary Space Complexity:** $O(h)$ for the recursion call stack, where $h$ is the height of the tree ($O(\log n)$ balanced, $O(n)$ worst-case skewed).
- **Total Space Complexity:** $O(n)$ including the input tree.

---

## H. Dry Run
Consider:
```
        3
       / \
      5   1
     / \
    6   2
       / \
      7   4
```
Case 1: `p = 5`, `q = 1`:
- At `3`: `leftRes = LCA(5, 5, 1)` immediately returns `5`. `rightRes = LCA(1, 5, 1)` immediately returns `1`.
- Both non-null -> returns `3`.

Case 2: `p = 5`, `q = 4`:
- At `3`: `leftRes = LCA(5, 5, 4)` immediately returns `5`.
- `rightRes = LCA(1, 5, 4)`: `1` has no children -> returns `nullptr`.
- Only `leftRes` is non-null -> returns `5`. (Correct, since `5` is an ancestor of `4`!)

---

## I. Edge Cases
- **One node is an ancestor of the other (`p = 5, q = 4`):** Handled cleanly because returning `p` immediately at `5` lets the other side return `nullptr`, propagating `5` up as the LCA.
- **Two-node tree (`root = p`, `root->left = q`):** Immediately returns `root`.
- **Skewed tree:** $O(n)$ recursion depth.

---

## J. Correctness Explanation
Assuming `p` and `q` both exist in the tree:
- For any subtree rooted at `u`:
  - If `u` contains neither `p` nor `q`, `LCA(u)` returns `nullptr`.
  - If `u` contains only one of `p` or `q`, `LCA(u)` returns that node.
  - If `u` contains both `p` and `q`:
    - Either `u` itself is `p` (or `q`), in which case `u` is returned immediately and is indeed the LCA.
    - Or one is in `u->left` and one is in `u->right`, in which case both recursive calls return non-null and `u` is returned.
    - Or both are in the same child subtree (say `u->left`), in which case `LCA(u->left)` returns their LCA and `LCA(u->right)` returns `nullptr`, so `u` propagates `LCA(u->left)` upward.

---

## K. Additional Learning Information
- **Key Takeaway:** The both-sides-non-null rule finds the LCA in a single $O(n)$ DFS without storing parent pointers or root-to-node paths.
- **Pattern:** P96 · Lowest Common Ancestor.
- **Common Mistakes:**
  - Using this exact code when `p` or `q` might *not* exist in the tree (if `p` is missing and `q` exists, this returns `q` instead of `nullptr`; if existence isn't guaranteed, track `foundP` and `foundQ` booleans).
  - Comparing `root->val == p->val` instead of pointer equality `root == p` (pointer comparison works even if values aren't unique).
- **Related Concepts:** LCA of a BST (LC 235), LCA of a Binary Tree II (LC 1644), Binary Lifting for $O(\log n)$ LCA queries.
