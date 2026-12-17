# I04 · Symmetric Tree

## A. Problem Information
- **ID:** I04
- **Title:** Symmetric Tree
- **Platform:** LeetCode (101)
- **URL:** https://leetcode.com/problems/symmetric-tree/
- **Topic(s):** Tree, Depth-First Search, Breadth-First Search, Binary Tree
- **Pattern:** P92 · Recursive Tree Patterns
- **Difficulty:** Easy

## B. Original Information from Excel
- **Approach:** Return a value up from the children; handle None; combine at the node.
- **What You Learn (Hint/Learning):** Mirror comparison
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Goal:** Given the `root` of a binary tree, determine whether it is a mirror of itself (i.e., symmetric around its center).
- **Constraint Highlights:**
  - Number of nodes in `[1, 1000]`
  - `-100 <= Node.val <= 100`
- **Key Observations:**
  - A tree is symmetric iff its left subtree and right subtree are mirror images of each other.
  - Two trees `left` and `right` are mirror images iff `left->val == right->val`, `left->left` mirrors `right->right` (outer pair), and `left->right` mirrors `right->left` (inner pair).

## D. Intuition
Reuse the parallel-recursion idea from Same Tree (I03), but instead of matching `(left->left, right->left)`, cross the pointers to compare `(left->left, right->right)` and `(left->right, right->left)`.

## E. Optimal Approach
1. If `root == nullptr`, return `true`.
2. Call helper `isMirror(root->left, root->right)`:
   - If `left == nullptr && right == nullptr`, return `true`.
   - If `left == nullptr || right == nullptr || left->val != right->val`, return `false`.
   - Return `isMirror(left->left, right->right) && isMirror(left->right, right->left)`.

## F. C++ Solution
Uses a recursive mirror-comparison helper `isMirror(left, right)`.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I04_symmetric_tree/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes (each node is visited at most once).
- **Auxiliary Space:** $O(h)$ for the recursion stack ($O(\log n)$ balanced, $O(n)$ skewed).
- **Total Space:** $O(n)$ including the input tree.

## H. Dry Run
Tree: `[1, 2, 2, 3, 4, 4, 3]`
1. `isMirror(2, 2)`: values equal.
2. Outer pair `isMirror(3, 3)`: values equal, children null -> `true`.
3. Inner pair `isMirror(4, 4)`: values equal, children null -> `true`.
4. Returns `true`.

## I. Edge Cases
- Single node (`[1]`): `isMirror(nullptr, nullptr)` returns `true`.
- Asymmetric structure with equal values (`[1, 2, 2, null, 3, null, 3]`): `isMirror(null, 3)` returns `false`.

## J. Correctness Explanation
`isMirror(a, b)` returns `true` iff `a` and `b` are reflections across the vertical axis. Checking `a->left` against `b->right` and `a->right` against `b->left` enforces reflection symmetry at every depth.

## K. Additional Learning Information
- **Key Takeaway:** Mirror comparison is simply parallel recursion with swapped left/right child pairings.
- **Pattern:** Recursive Tree Patterns (`P92`).
- **Common Mistakes:** Comparing `(left->left, right->left)` instead of `(left->left, right->right)`.
- **Related Concepts:** Same Tree (I03), Invert Binary Tree (I02).
