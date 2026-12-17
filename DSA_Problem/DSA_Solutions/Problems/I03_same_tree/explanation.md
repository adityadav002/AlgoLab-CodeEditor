# I03 · Same Tree

## A. Problem Information
- **ID:** I03
- **Title:** Same Tree
- **Platform:** LeetCode (100)
- **URL:** https://leetcode.com/problems/same-tree/
- **Topic(s):** Tree, Depth-First Search, Breadth-First Search, Binary Tree
- **Pattern:** P92 · Recursive Tree Patterns
- **Difficulty:** Easy

## B. Original Information from Excel
- **Approach:** Return a value up from the children; handle None; combine at the node.
- **What You Learn (Hint/Learning):** Parallel recursion
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Goal:** Given the roots of two binary trees `p` and `q`, return `true` if they are structurally identical and all corresponding nodes have the same value; otherwise return `false`.
- **Constraint Highlights:**
  - Number of nodes in both trees is in `[0, 100]`
  - `-10^4 <= Node.val <= 10^4`
- **Key Observations:**
  - Two trees are identical iff:
    1. Both roots are `nullptr`, OR
    2. Both roots are non-null, `p->val == q->val`, `isSameTree(p->left, q->left)`, and `isSameTree(p->right, q->right)`.

## D. Intuition
Walk both trees in lockstep (parallel recursion). At every pair `(p, q)`, check null-mismatch and value equality before recursing simultaneously on `(p->left, q->left)` and `(p->right, q->right)`.

## E. Optimal Approach
1. If `p == nullptr && q == nullptr`, return `true`.
2. If `p == nullptr || q == nullptr || p->val != q->val`, return `false`.
3. Return `isSameTree(p->left, q->left) && isSameTree(p->right, q->right)`.

## F. C++ Solution
Uses parallel DFS recursion comparing structure and node values simultaneously.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I03_same_tree/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(\min(n_p, n_q))$, where $n_p, n_q$ are the node counts of `p` and `q`. Mismatches short-circuit immediately.
- **Auxiliary Space:** $O(\min(h_p, h_q))$ for the recursion stack.
- **Total Space:** $O(n_p + n_q)$ including the input trees.

## H. Dry Run
`p = [1, 2, 3]`, `q = [1, 2, 3]`:
1. `(1, 1)`: non-null, values equal -> check `(2, 2)` and `(3, 3)`.
2. `(2, 2)`: values equal -> `(null, null)` returns `true`, `(null, null)` returns `true` -> `true`.
3. `(3, 3)`: values equal -> `(null, null)` returns `true`, `(null, null)` returns `true` -> `true`.
4. Returns `true && true = true`.

## I. Edge Cases
- Both trees empty (`nullptr, nullptr`): returns `true`.
- One tree empty, one non-empty: returns `false`.
- Same values but different structure (e.g., `[1, 2]` vs `[1, null, 2]`): caught by `p == nullptr || q == nullptr`.

## J. Correctness Explanation
By structural induction on the pair `(p, q)`: null cases handle structural boundaries exhaustively, `p->val != q->val` verifies node labels, and short-circuiting `&&` ensures both left and right subtrees must match.

## K. Additional Learning Information
- **Key Takeaway:** Parallel recursion compares two trees cleanly without serializing either tree.
- **Pattern:** Recursive Tree Patterns (`P92`).
- **Common Mistakes:** Dereferencing `p->val` before checking `p == nullptr || q == nullptr`.
- **Related Concepts:** Symmetric Tree (I04), Subtree of Another Tree.
