# I01 · Maximum Depth of Binary Tree

## A. Problem Information
- **ID:** I01
- **Title:** Maximum Depth of Binary Tree
- **Platform:** LeetCode (104)
- **URL:** https://leetcode.com/problems/maximum-depth-of-binary-tree/
- **Topic(s):** Tree, Depth-First Search, Breadth-First Search, Binary Tree
- **Pattern:** P92 · Recursive Tree Patterns
- **Difficulty:** Easy

## B. Original Information from Excel
- **Approach:** Return a value up from the children; handle None; combine at the node.
- **What You Learn (Hint/Learning):** Recursive return value
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Goal:** Given the `root` of a binary tree, return its maximum depth (the number of nodes along the longest path from the root node down to the farthest leaf node).
- **Constraint Highlights:**
  - Number of nodes in `[0, 10^4]`
  - `-100 <= Node.val <= 100`
- **Key Observations:**
  - An empty tree (`root == nullptr`) has depth `0`.
  - A non-empty tree's depth is `1 + max(depth(left), depth(right))`.

## D. Intuition
Think bottom-up: each subtree reports its own maximum depth to its parent. The parent simply takes the larger of the two child depths and adds `1` for itself.

## E. Optimal Approach
1. Base case: if `root == nullptr`, return `0`.
2. Recursively compute `leftDepth = maxDepth(root->left)` and `rightDepth = maxDepth(root->right)`.
3. Return `1 + max(leftDepth, rightDepth)`.

**Alternative:** Iterative BFS (level-order traversal) counting levels; uses $O(W)$ queue space where $W$ is max tree width, whereas recursive DFS uses $O(H)$ stack space where $H$ is tree height.

## F. C++ Solution
Uses clean post-order recursion returning the height of each subtree.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I01_maximum_depth_of_binary_tree/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes; every node is visited exactly once.
- **Auxiliary Space:** $O(h)$ for the recursion call stack, where $h$ is the height of the tree ($O(\log n)$ for balanced trees, $O(n)$ worst-case for skewed trees).
- **Total Space:** $O(n)$ including the tree itself.

## H. Dry Run
Tree: `[3, 9, 20, null, null, 15, 7]`
1. `maxDepth(9)` -> `1 + max(0, 0) = 1`.
2. `maxDepth(15)` -> `1`, `maxDepth(7)` -> `1`.
3. `maxDepth(20)` -> `1 + max(1, 1) = 2`.
4. `maxDepth(3)` -> `1 + max(1, 2) = 3`.

## I. Edge Cases
- Empty tree (`root == nullptr`): returns `0`.
- Single node: returns `1`.
- Completely skewed tree (linked list of $n$ nodes): returns $n$.

## J. Correctness Explanation
By structural induction on the binary tree: an empty tree has depth `0`; if `maxDepth(root->left)` and `maxDepth(root->right)` correctly return the longest root-to-leaf node counts in their respective subtrees, then the longest path from `root` to any leaf goes through one of its two children and adds `root` itself, giving `1 + max(left, right)`.

## K. Additional Learning Information
- **Key Takeaway:** Most tree properties (height, size, diameter, balanced check) are naturally computed by returning values bottom-up from children.
- **Pattern:** Recursive Tree Patterns (`P92`).
- **Common Mistakes:** Confusing depth in nodes vs. edges (empty tree is `0`, single node is `1`).
- **Related Concepts:** Minimum Depth of Binary Tree, Balanced Binary Tree, Diameter of Binary Tree.
