# I20 · Flatten Binary Tree to Linked List

## A. Problem Information
- **ID:** I20 (Num ID: 185)
- **Title:** Flatten Binary Tree to Linked List
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/flatten-binary-tree-to-linked-list/
- **Topic(s):** Trees, Linked List, Morris Traversal
- **Pattern:** P103 · Morris / Threading (Secondary: P90 · DFS Traversals)
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Temporarily thread nodes to traverse in O(1) space. Know the idea.`
- **Hint / What You Learn:** `Threading idea`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given the `root` of a binary tree, flatten the tree into a "linked list" in-place:
- The "linked list" should use the same `TreeNode` class where the `right` child pointer points to the next node in the list and the `left` child pointer is always `nullptr`.
- The "linked list" should be in the same order as a **pre-order traversal** of the binary tree.

- **Input:** `TreeNode* root`
- **Output:** `void` (in-place modification)
- **Constraints:**
  - Number of nodes in the tree is in `[0, 2000]`.
  - `-100 <= Node.val <= 100`
- **Follow-up:** Can you flatten the tree in-place (with $O(1)$ extra space)?

---

## D. Intuition
In preorder traversal (`curr`, then `curr->left`, then `curr->right`), the entire `curr->right` subtree is visited immediately **after** the last node of `curr->left` in preorder. That last node of `curr->left` is the **rightmost node** of `curr->left`.

So for any node `curr` that has a `left` child:
1. Find `pred`, the rightmost node in `curr->left`.
2. Connect `pred->right = curr->right`.
3. Move `curr->left` to `curr->right`, and set `curr->left = nullptr`.
4. Advance `curr = curr->right` and repeat.

Because we never use a stack or recursion, this achieves $O(1)$ auxiliary space!

---

## E. Optimal Approach
1. Initialize `TreeNode* curr = root`.
2. While `curr != nullptr`:
   - If `curr->left != nullptr`:
     - Find `pred = curr->left`, advancing `pred = pred->right` while `pred->right != nullptr`.
     - Set `pred->right = curr->right`.
     - Set `curr->right = curr->left`.
     - Set `curr->left = nullptr`.
   - Advance `curr = curr->right`.

---

## F. C++ Solution
The solution implements `Solution::flatten(TreeNode* root)` using the Morris-style threading approach in $O(n)$ time and $O(1)$ auxiliary space.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. Each edge in the tree is traversed at most twice: once when `curr` moves down the right spine, and at most once when `pred` walks down the right boundary of a left subtree.
- **Auxiliary Space Complexity:** $O(1)$, using only two pointers (`curr` and `pred`).
- **Total Space Complexity:** $O(n)$ for the input tree.

---

## H. Dry Run
Tree: `[1, 2, 5, 3, 4, null, 6]`
1. `curr = 1`: `1->left = 2`. Rightmost of `2`'s subtree is `4`.
   - `4->right = 5`, `1->right = 2`, `1->left = nullptr`.
2. `curr = 2`: `2->left = 3`. Rightmost of `3` is `3`.
   - `3->right = 4`, `2->right = 3`, `2->left = nullptr`.
3. `curr = 3` (`left == nullptr`) → `curr = 4` → `curr = 5` → `curr = 6` → `nullptr`.
4. Final right-skewed chain: `1 -> 2 -> 3 -> 4 -> 5 -> 6`, all `left` pointers `nullptr`.

---

## I. Edge Cases
- Empty tree (`root == nullptr`): loop does not execute.
- Single node: `curr->left == nullptr`, loop finishes in one step.
- Already right-skewed tree: `curr->left` is always `nullptr`, $O(n)$ single pass.

---

## J. Correctness Explanation
At each step, `curr` has no left-ancestors left to process, and its `left` subtree (if any) is spliced directly between `curr` and `curr->right` while preserving the relative preorder of `curr->left` and `curr->right`. Since `curr->left` is set to `nullptr` and `curr` advances to `curr->right` (the old `curr->left`), every node's left subtree is eventually flattened in exact preorder.

---

## K. Additional Learning Information
- **Key Takeaway:** Morris-style threading links the rightmost node of the left subtree to the right child, eliminating recursion/stack overhead.
- **Pattern:** P103 · Morris / Threading.
- **Common Mistakes:**
  - Forgetting to set `curr->left = nullptr` (leaves dangling left pointers).
  - Overwriting `curr->right` before attaching `pred->right = curr->right`.
- **Interview Tips:** Mention that reverse postorder (`Right -> Left -> Root`) with a `prev` pointer is an easy $O(h)$ recursive alternative, while the Morris-style threading solves the $O(1)$-space follow-up.
