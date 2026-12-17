# I18 · Delete Node in a BST

## A. Problem Information
- **ID:** I18 (Num ID: 183)
- **Title:** Delete Node in a BST
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/delete-node-in-a-bst/
- **Topic(s):** Trees, Binary Search Tree
- **Pattern:** P100 · BST Operations
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Search/insert by comparison; delete via 3 cases; validate with (low, high) bounds, not just the parent.`
- **Hint / What You Learn:** `Three deletion cases`
- **Complexity:** `O(h)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a `root` node reference of a BST and a `key`, delete the node with the given `key` in the BST and return the (possibly updated) root node reference.

- **Input:** `TreeNode* root`, `int key`
- **Output:** `TreeNode*` (root of the modified BST)
- **Constraints:**
  - Number of nodes in the tree is in `[0, 10^4]`.
  - `-10^5 <= Node.val <= 10^5`
  - Each node has a **unique** value.
  - `root` is a valid BST.
  - `-10^5 <= key <= 10^5`

---

## D. Intuition
First, locate the target node using standard BST binary search (`key < root->val` goes left, `key > root->val` goes right). Once found, deleting a node has three structural cases:
1. **Leaf node (0 children):** Simply delete it and return `nullptr`.
2. **One child:** Bypass the node by returning its single non-null child.
3. **Two children:** We cannot simply remove the node without breaking BST ordering. Instead, replace its value with its **in-order successor** (the smallest node in `root->right`, found by going all the way left) — or equivalently its in-order predecessor — and then recursively delete that successor from `root->right` (which is guaranteed to have at most one child, namely a right child).

---

## E. Optimal Approach
1. If `root == nullptr`, return `nullptr`.
2. If `key < root->val`, set `root->left = deleteNode(root->left, key)`.
3. Else if `key > root->val`, set `root->right = deleteNode(root->right, key)`.
4. Else (`key == root->val`):
   - If `root->left == nullptr`, save `root->right`, `delete root`, and return `rightChild`.
   - If `root->right == nullptr`, save `root->left`, `delete root`, and return `leftChild`.
   - Otherwise (2 children): find `successor = findMin(root->right)`, copy `root->val = successor->val`, and call `root->right = deleteNode(root->right, successor->val)`.
5. Return `root`.

---

## F. C++ Solution
The solution implements `Solution::deleteNode(TreeNode* root, int key)` handling all three deletion cases and freeing the removed node's memory.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(h)$, where $h$ is the height of the tree. Searching takes $O(h)$, finding the successor in the right subtree and deleting it together take at most $O(h)$ along a single root-to-leaf path.
- **Auxiliary Space Complexity:** $O(h)$ for the recursion call stack ($O(\log n)$ balanced, $O(n)$ skewed).
- **Total Space Complexity:** $O(n)$ including the tree nodes.

---

## H. Dry Run
Tree: `[5, 3, 6, 2, 4, null, 7]`, `key = 3`
1. `3 < 5` → `5->left = deleteNode(3, 3)`.
2. At `3`: `key == 3`, has two children (`2` and `4`).
3. `findMin(3->right)` returns `4`.
4. `3->val` becomes `4`.
5. `4->right = deleteNode(4, 4)` → `4` has no left child, returns `nullptr`.
6. Tree becomes `[5, 4, 6, 2, null, null, 7]`.

---

## I. Edge Cases
- Empty tree (`root == nullptr`): returns `nullptr`.
- `key` not present in the tree: reaches `nullptr` and returns the tree unchanged.
- Deleting the `root` node itself: handled seamlessly because `deleteNode` returns the new subtree root.

---

## J. Correctness Explanation
When `root` has 0 or 1 child, replacing `root` with its only child (or `nullptr`) preserves the relative order of all remaining nodes. When `root` has 2 children, the in-order successor `s` is strictly greater than all nodes in `root->left` and strictly smaller than all other nodes in `root->right`. Placing `s->val` at `root` and deleting `s` from `root->right` maintains the BST invariant everywhere, and since `s` has no left child, deleting `s` hits Case 1 or Case 2 and terminates.

---

## K. Additional Learning Information
- **Key Takeaway:** Two-child deletion in a BST reduces to a 0/1-child deletion by swapping with the in-order successor (minimum of right subtree) or predecessor (maximum of left subtree).
- **Pattern:** P100 · BST Operations.
- **Common Mistakes:**
  - Forgetting to assign `root->left = deleteNode(...)` or `root->right = deleteNode(...)`.
  - Deleting `root` before reading `root->left` / `root->right`.
- **Interview Tips:** Mention that iterative deletion can reduce auxiliary space to $O(1)$, and that using `delete` avoids memory leaks in C++.
