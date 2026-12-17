# I15 · Lowest Common Ancestor of a BST

## A. Problem Information
- **ID:** I15
- **Title:** Lowest Common Ancestor of a BST
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/
- **Topic(s):** Trees and BST, Binary Search Tree
- **Pattern:** P96 · Lowest Common Ancestor
- **Secondary Pattern(s):** P100 · BST Operations
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Binary tree: both sides non-null => current node. BST: walk by value comparison.
- **What You Learn (Hint / Learning):** Use BST ordering
- **Complexity:** O(n) / O(h)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a **binary search tree (BST)**, find the lowest common ancestor (LCA) node of two given nodes `p` and `q` in the BST.

**Input:** `TreeNode* root`, `TreeNode* p`, `TreeNode* q`
**Output:** `TreeNode*`

**Typical Constraints:**
- The number of nodes in the tree is in the range `[2, 10^5]`.
- `-10^9 <= Node.val <= 10^9`.
- All `Node.val` are **unique**.
- `p != q`, and both `p` and `q` will exist in the BST.

**Key Observations:**
1. By the BST property, all nodes in `curr->left` have values strictly less than `curr->val`, and all nodes in `curr->right` have values strictly greater than `curr->val`.
2. If both `p->val` and `q->val` are less than `curr->val`, both `p` and `q` lie in `curr->left`, so the LCA must also lie in `curr->left`.
3. If both are greater than `curr->val`, both lie in `curr->right`, so the LCA must lie in `curr->right`.
4. Otherwise, `curr` is the **split point** (either `p` and `q` are on opposite sides, or `curr` itself is `p` or `q`), which makes `curr` the LCA!

---

## D. Intuition
Unlike a general binary tree where we must search both subtrees ($O(n)$), in a BST the node values act as a signpost. Starting at `root`, as long as `p` and `q` are on the *same side* of `curr`, we walk down to that side in $O(1)$ space. The very first node where `p` and `q` diverge (or where `curr` equals `p` or `q`) is their lowest common ancestor.

---

## E. Optimal Approach
1. Set `TreeNode* curr = root`.
2. While `curr != nullptr`:
   - If `p->val < curr->val && q->val < curr->val`, move `curr = curr->left`.
   - Else if `p->val > curr->val && q->val > curr->val`, move `curr = curr->right`.
   - Else, return `curr`.
3. Return `nullptr` (unreachable when `p` and `q` exist in the BST).

---

## F. C++ Solution
Iterative BST walk using value comparisons in $O(h)$ time and $O(1)$ auxiliary space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I15_lowest_common_ancestor_of_a_bst/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(h)$, where $h$ is the height of the BST ($O(\log n)$ for a balanced BST, $O(n)$ worst case for a skewed BST).
- **Auxiliary Space Complexity:** $O(1)$, because the traversal is purely iterative with no recursion stack.
- **Total Space Complexity:** $O(n)$ including the input tree.

---

## H. Dry Run
Consider BST:
```
        6
       / \
      2   8
     / \ / \
    0  4 7  9
      / \
     3   5
```
Case 1: `p = 2, q = 8`:
- `curr = 6`: `2 < 6` and `8 > 6` -> neither both `<` nor both `>` -> returns `6`.

Case 2: `p = 2, q = 4`:
- `curr = 6`: `2 < 6 && 4 < 6` -> `curr = 2`.
- `curr = 2`: `2 < 2` is false -> returns `2`.

---

## I. Edge Cases
- **One node is an ancestor of the other (`p = 2, q = 4`):** At `curr = 2`, `p->val == curr->val`, so neither `<` nor `>` holds for both, and `2` is returned.
- **Skewed BST:** Walks down the single chain in $O(n)$ time, still $O(1)$ space (no stack overflow risk).

---

## J. Correctness Explanation
**Invariant:** At each iteration, both `p` and `q` are descendants of `curr`.
- Initially `curr = root`, so the invariant holds.
- If `p->val < curr->val && q->val < curr->val`, by the BST property both `p` and `q` must be in `curr->left`, so moving `curr = curr->left` preserves the invariant while strictly decreasing the distance to `p` and `q`.
- Symmetrically for `curr->right`.
- When neither holds, `p` and `q` cannot both be in the same child subtree of `curr`, so `curr` is the lowest common ancestor.

---

## K. Additional Learning Information
- **Key Takeaway:** Always exploit the BST ordering property when given a BST instead of falling back to general binary tree $O(n)$ DFS; iterative traversal gives $O(1)$ space.
- **Pattern:** P96 · Lowest Common Ancestor + P100 · BST Operations.
- **Common Mistakes:**
  - Ignoring the BST property and running the $O(n)$ binary tree LCA algorithm.
  - Using recursion instead of a `while` loop, using $O(h)$ stack space unnecessarily.
- **Related Concepts:** LCA of a Binary Tree (LC 236), Search in a BST (LC 700), Validate BST (LC 98).
