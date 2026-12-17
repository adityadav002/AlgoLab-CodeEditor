# I07 · Balanced Binary Tree

## A. Problem Information
- **ID:** I07
- **Title:** Balanced Binary Tree
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/balanced-binary-tree/
- **Topic(s):** Trees and BST, Binary Tree, DFS
- **Pattern:** P95 · Balanced Tree Check
- **Difficulty:** Easy

---

## B. Original Information from Excel
- **Approach:** Return height, or -1 as the 'unbalanced' signal, for an O(n) check.
- **What You Learn (Hint / Learning):** Height with sentinel
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a binary tree, determine if it is **height-balanced**.

A height-balanced binary tree is a binary tree in which the depth of the two subtrees of **every** node never differs by more than `1`.

**Input:** `TreeNode* root`
**Output:** `bool` (`true` if height-balanced, `false` otherwise)

**Typical Constraints:**
- The number of nodes in the tree is in the range `[0, 5000]`.
- `-10^4 <= Node.val <= 10^4`.

**Key Observations:**
1. A tree is height-balanced if and only if:
   - Its left subtree is height-balanced,
   - Its right subtree is height-balanced, and
   - `|height(left) - height(right)| <= 1`.
2. An empty tree (`nullptr`) is balanced with height `0`.

---

## D. Intuition
A top-down approach calls `height(root->left)` and `height(root->right)` at `root` and then recurses on `isBalanced(root->left)` and `isBalanced(root->right)`. That recomputes heights repeatedly, leading to $O(n \log n)$ or $O(n^2)$ time.

Instead, we can use **bottom-up post-order DFS**. Since valid heights are always non-negative integers (`>= 0`), we can use `-1` as a **sentinel value** meaning "this subtree is already unbalanced." Once any subtree returns `-1`, we immediately short-circuit and propagate `-1` up to the root.

---

## E. Optimal Approach
1. Define `checkHeight(node)`:
   - If `node == nullptr`, return `0`.
   - Compute `leftHeight = checkHeight(node->left)`. If `leftHeight == -1`, return `-1` immediately (short-circuit).
   - Compute `rightHeight = checkHeight(node->right)`. If `rightHeight == -1`, return `-1` immediately.
   - If `abs(leftHeight - rightHeight) > 1`, return `-1`.
   - Otherwise, return `1 + max(leftHeight, rightHeight)`.
2. In `isBalanced(root)`, return `checkHeight(root) != -1`.

**Trade-off / Alternative:**
- Returning `pair<bool, int>` (`{isBalanced, height}`) is equally $O(n)$ and avoids magic sentinels, though the `-1` sentinel is cleaner and uses zero extra struct/pair overhead.

---

## F. C++ Solution
Uses bottom-up post-order DFS with `-1` as the unbalanced sentinel, short-circuiting as soon as an imbalance is found.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I07_balanced_binary_tree/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. Each node is visited at most once (and potentially fewer if short-circuited early).
- **Auxiliary Space Complexity:** $O(h)$ for the recursion stack, where $h$ is the tree height ($O(\log n)$ for balanced trees, $O(n)$ worst case for skewed trees).
- **Total Space Complexity:** $O(n)$ including the input tree.

---

## H. Dry Run
Consider the unbalanced tree:
```
        1
       / \
      2   2
     / \
    3   3
   / \
  4   4
```
1. `checkHeight(4)` (both leaves) -> returns `1`.
2. `checkHeight(3)` (left): `left=1, right=1`, `|1-1| <= 1` -> returns `2`.
3. `checkHeight(3)` (right): `left=0, right=0` -> returns `1`.
4. `checkHeight(2)` (left): `left=2, right=1`, `|2-1| <= 1` -> returns `3`.
5. `checkHeight(2)` (right): `left=0, right=0` -> returns `1`.
6. `checkHeight(1)`: `left=3, right=1`, `|3-1| = 2 > 1` -> returns `-1`.

`isBalanced(1)` sees `-1 != -1` -> returns `false`.

---

## I. Edge Cases
- **Empty tree (`root == nullptr`):** `checkHeight(nullptr)` returns `0 != -1`, so `isBalanced` returns `true`.
- **Single node:** `leftHeight = 0, rightHeight = 0`, returns `1 != -1` -> `true`.
- **Skewed tree of 3 nodes (`1 -> 2 -> 3`):** At node `1`, `leftHeight = 2, rightHeight = 0` (or vice versa), `|2 - 0| > 1` -> returns `-1` -> `false`.
- **Unbalanced deep inside one subtree while root heights look close:** Caught at the deep node and propagated up via `-1`.

---

## J. Correctness Explanation
By structural induction on the tree:
- Base case: `nullptr` is balanced and has height `0`.
- Inductive step: For a node `u`, `checkHeight(u->left)` returns `-1` iff `u->left` is unbalanced, and otherwise returns its exact height. The same holds for `u->right`.
- Therefore, `u` is balanced iff neither child returned `-1` and `|leftHeight - rightHeight| <= 1`. When balanced, `1 + max(leftHeight, rightHeight)` is its exact height; when unbalanced, `-1` is returned.

---

## K. Additional Learning Information
- **Key Takeaway:** Combine multiple bottom-up tree queries (balance check + height calculation) into a single $O(n)$ post-order pass, using an out-of-range sentinel (`-1`) to signal failure.
- **Pattern:** P95 · Balanced Tree Check.
- **Common Mistakes:**
  - Only checking `|height(root->left) - height(root->right)| <= 1` at the root without verifying that all subtrees are also balanced.
  - Using top-down recursion that recomputes `height()` at every node ($O(n^2)$).
- **Related Concepts:** Maximum Depth of Binary Tree (LC 104), AVL Trees.
