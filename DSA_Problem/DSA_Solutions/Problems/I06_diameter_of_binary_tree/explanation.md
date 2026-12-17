# I06 · Diameter of Binary Tree

## A. Problem Information
- **ID:** I06
- **Title:** Diameter of Binary Tree
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/diameter-of-binary-tree/
- **Topic(s):** Trees and BST, Binary Tree, DFS
- **Pattern:** P94 · Tree Height / Diameter
- **Difficulty:** Easy

---

## B. Original Information from Excel
- **Approach:** Return height, but update a global answer with left+right at each node (answer != return value).
- **What You Learn (Hint / Learning):** Answer != return value
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given the `root` of a binary tree, return the length of the **diameter** of the tree.

- The **diameter** of a binary tree is the length of the **longest path** between any two nodes in the tree.
- This path **may or may not** pass through the `root`.
- The length of a path between two nodes is represented by the **number of edges** between them.

**Input:** `TreeNode* root`
**Output:** `int` (maximum number of edges on a simple path between any two nodes)

**Typical Constraints:**
- The number of nodes in the tree is in the range `[1, 10^4]`.
- `-100 <= Node.val <= 100`.

**Key Observations:**
1. Any simple path in a binary tree has a unique **highest node** (its lowest common ancestor / turning point) where the path goes down into the left subtree and/or down into the right subtree.
2. If a path's highest node is `u`, the longest possible path turning at `u` has length `height(u->left) + height(u->right)` (measuring height in number of nodes in the subtree, where `height(nullptr) = 0`).
3. The diameter of the tree is the maximum of `height(u->left) + height(u->right)` over all nodes `u` in the tree.

---

## D. Intuition
A naive approach would compute `height(u->left) + height(u->right)` separately at every node `u`, taking $O(n^2)$ time in a skewed tree.

Instead, notice that when we compute the height of the tree recursively via post-order DFS, we *already* visit every node `u` and obtain `leftHeight` and `rightHeight` as part of calculating `u`'s own height!
So we can decouple what the recursive function **returns** (the height of the subtree rooted at `u`, needed by `u`'s parent) from what it **updates** (a reference/global variable `maxDiameter` tracking the best `leftHeight + rightHeight` seen so far).

---

## E. Optimal Approach
1. Initialize `maxDiameter = 0`.
2. Define a recursive helper `height(node, maxDiameter)`:
   - Base case: if `node == nullptr`, return `0`.
   - Recursively compute `leftHeight = height(node->left, maxDiameter)`.
   - Recursively compute `rightHeight = height(node->right, maxDiameter)`.
   - Update `maxDiameter = max(maxDiameter, leftHeight + rightHeight)`.
   - Return `1 + max(leftHeight, rightHeight)` (the number of nodes on the longest downward path from `node`).
3. Call `height(root, maxDiameter)` and return `maxDiameter`.

**Why `leftHeight + rightHeight` equals edges:**
If `leftHeight` is the number of nodes in the longest downward path in `node->left`, there are `leftHeight` edges from `node` down to that deepest left leaf (1 edge from `node` to `node->left`, plus `leftHeight - 1` edges inside `node->left`). Similarly, `rightHeight` edges go down to the deepest right leaf. Thus, `leftHeight + rightHeight` is the exact edge count of the longest path turning at `node`.

---

## F. C++ Solution
Uses a single post-order DFS pass (`height`) that returns the subtree height while updating `maxDiameter` via reference.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I06_diameter_of_binary_tree/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes in the tree. Each node is visited exactly once, doing $O(1)$ work per node.
- **Auxiliary Space Complexity:** $O(h)$, where $h$ is the height of the tree, due to the recursion call stack. In the worst case (skewed tree), $h = n$, so $O(n)$; in a balanced tree, $h = O(\log n)$.
- **Total Space Complexity:** $O(n)$ including the input tree.

---

## H. Dry Run
Consider the tree:
```
      1
     / \
    2   3
   / \
  4   5
```
1. `height(4)`: `left=0, right=0` -> `maxDiameter = max(0, 0) = 0`, returns `1`.
2. `height(5)`: `left=0, right=0` -> `maxDiameter = max(0, 0) = 0`, returns `1`.
3. `height(2)`: `left=1, right=1` -> `maxDiameter = max(0, 1+1) = 2`, returns `1 + max(1,1) = 2`.
4. `height(3)`: `left=0, right=0` -> `maxDiameter = max(2, 0) = 2`, returns `1`.
5. `height(1)`: `left=2, right=1` -> `maxDiameter = max(2, 2+1) = 3`, returns `1 + max(2,1) = 3`.

Final answer: `3` (path `4 -> 2 -> 1 -> 3` or `5 -> 2 -> 1 -> 3`).

---

## I. Edge Cases
- **Empty tree (`root == nullptr`):** Returns `0` safely.
- **Single node (`[1]`):** `leftHeight = 0, rightHeight = 0`, returns `0` (0 edges).
- **Skewed tree (linked list of $n$ nodes):** Longest path starts at root and ends at the single leaf; `maxDiameter` becomes $n - 1$. Recursion depth is $n$.
- **Diameter does not pass through root:** E.g., root has only a deep left subtree with a wide fork inside it; `maxDiameter` is updated at that internal node and preserved.

---

## J. Correctness Explanation
Every simple path in a tree has a unique highest node `u` (closest to the root). By induction on subtree height:
- `height(v)` correctly returns the maximum number of nodes on any path from `v` down to a descendant (or `0` if `v == nullptr`).
- Therefore, at node `u`, the longest path whose highest node is `u` consists of the longest downward path in `u->left` (having `height(u->left)` edges from `u`) joined with the longest downward path in `u->right` (having `height(u->right)` edges from `u`), giving length `height(u->left) + height(u->right)`.
- Since the post-order traversal visits every node `u` in the tree and takes the maximum over all `u`, `maxDiameter` equals the global maximum path length.

---

## K. Additional Learning Information
- **Key Takeaway:** In tree DP / DFS problems, the value a recursive function returns to its parent does not have to be the final answer; often it returns a single-branch summary (height, max downward path) while updating the global answer (two-branch combination) as a side effect.
- **Pattern:** P94 · Tree Height / Diameter.
- **Common Mistakes:**
  - Confusing number of nodes with number of edges (off-by-one error).
  - Computing height in a separate function for every node, degrading time from $O(n)$ to $O(n^2)$.
  - Assuming the diameter must pass through the root.
- **Related Concepts:** Binary Tree Maximum Path Sum (LC 124), Longest Univalue Path (LC 687).
