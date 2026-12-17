# I02 · Invert Binary Tree

## A. Problem Information
- **ID:** I02
- **Title:** Invert Binary Tree
- **Platform:** LeetCode (226)
- **URL:** https://leetcode.com/problems/invert-binary-tree/
- **Topic(s):** Tree, Depth-First Search, Breadth-First Search, Binary Tree
- **Pattern:** P92 · Recursive Tree Patterns
- **Difficulty:** Easy

## B. Original Information from Excel
- **Approach:** Return a value up from the children; handle None; combine at the node.
- **What You Learn (Hint/Learning):** Swap + recurse
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Goal:** Given the `root` of a binary tree, invert (mirror) the tree by swapping every node's left and right children, and return its root.
- **Constraint Highlights:**
  - Number of nodes in `[0, 100]`
  - `-100 <= Node.val <= 100`
- **Key Observations:**
  - A tree is mirrored if and only if at every node, its left and right subtrees are swapped and each subtree is itself mirrored.

## D. Intuition
At each node, swap `root->left` and `root->right`, then recursively invert both subtrees.

## E. Optimal Approach
1. Base case: if `root == nullptr`, return `nullptr`.
2. Swap `root->left` and `root->right` using `std::swap`.
3. Recursively call `invertTree(root->left)` and `invertTree(root->right)`.
4. Return `root`.

*(Note: Both pre-order and post-order swapping produce the exact same inverted tree; in-order would require careful pointer handling and is not recommended.)*

## F. C++ Solution
Uses pre-order recursion to swap child pointers in place at every node.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I02_invert_binary_tree/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes (each node is visited once with $O(1)$ swap work).
- **Auxiliary Space:** $O(h)$ for the recursion stack ($O(\log n)$ balanced, $O(n)$ skewed).
- **Total Space:** $O(n)$ including the tree nodes.

## H. Dry Run
Tree: `[4, 2, 7, 1, 3, 6, 9]`
1. At `4`: swap children `2` and `7` -> left is `7`, right is `2`.
2. Recurse on `7`: swap `6` and `9` -> left is `9`, right is `6`.
3. Recurse on `2`: swap `1` and `3` -> left is `3`, right is `1`.
4. Result: `[4, 7, 2, 9, 6, 3, 1]`.

## I. Edge Cases
- Empty tree (`root == nullptr`): returns `nullptr`.
- Single node: swaps two `nullptr`s, returns `root`.
- Node with only one child: swaps the child to the opposite side and sets the original side to `nullptr`.

## J. Correctness Explanation
By structural induction: an empty tree is its own mirror. For any non-empty node `root`, swapping `root->left` and `root->right` places the original right subtree on the left and left subtree on the right; recursively inverting both ensures every descendant pair is also mirrored.

## K. Additional Learning Information
- **Key Takeaway:** Swapping pointers + recursing is the canonical top-down/bottom-up tree transformation pattern.
- **Pattern:** Recursive Tree Patterns (`P92`).
- **Common Mistakes:** Attempting in-order traversal and calling `invertTree(root->left)` twice on the same subtree after swapping.
- **Related Concepts:** Symmetric Tree (I04), Flip Equivalent Binary Trees.
