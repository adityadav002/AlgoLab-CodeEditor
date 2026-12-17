# I22 · Recover Binary Search Tree

## A. Problem Information
- **ID:** I22 (Num ID: 187)
- **Title:** Recover Binary Search Tree
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/recover-binary-search-tree/
- **Topic(s):** Trees, Binary Search Tree, Morris Traversal
- **Pattern:** P103 · Morris / Threading (Secondary: P93 · Iterative Traversals)
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Temporarily thread nodes to traverse in O(1) space. Know the idea.`
- **Hint / What You Learn:** `Find swapped inorder pair`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given the `root` of a binary search tree (BST), where the values of **exactly two** nodes of the tree were swapped by mistake. Recover the tree without changing its structure.

- **Input:** `TreeNode* root`
- **Output:** `void` (in-place value swap)
- **Constraints:**
  - The number of nodes in the tree is in `[2, 1000]`.
  - `-2^31 <= Node.val <= 2^31 - 1`
- **Follow-up:** A solution using $O(n)$ space is pretty straightforward. Could you devise a constant $O(1)$ space solution?

---

## D. Intuition
In a valid BST, an **inorder traversal** produces a strictly increasing sequence. If two elements in a sorted sequence are swapped, there are two possibilities:
1. **Adjacent swap** (e.g., `[1, 3, 2, 4]`): There is **1 inversion** where `prev->val > curr->val` (`3 > 2`). The swapped nodes are `first = prev` (`3`) and `second = curr` (`2`).
2. **Non-adjacent swap** (e.g., `[1, 5, 3, 4, 2, 6]`): There are **2 inversions**: first `5 > 3`, then `4 > 2`. The swapped nodes are `first = 5` (the `prev` of the first inversion) and `second = 2` (the `curr` of the second inversion).

Notice that setting `if (first == nullptr) first = prev; second = node;` handles **both** cases uniformly!
To achieve $O(1)$ auxiliary space, we use **Morris Inorder Traversal**, which temporarily threads each inorder predecessor's `right` pointer to `curr` and removes the thread when returning to `curr`.

---

## E. Optimal Approach
1. Maintain `first = nullptr`, `second = nullptr`, `prev = nullptr`, and `curr = root`.
2. Run Morris Inorder Traversal:
   - If `curr->left == nullptr`: visit `curr`, then `curr = curr->right`.
   - Else find `pred`, the rightmost node in `curr->left` (stopping if `pred->right == nullptr` or `pred->right == curr`).
     - If `pred->right == nullptr`: set `pred->right = curr` and `curr = curr->left`.
     - Else (`pred->right == curr`): restore `pred->right = nullptr`, visit `curr`, and `curr = curr->right`.
3. On each visit(node):
   - If `prev != nullptr && prev->val > node->val`:
     - If `first == nullptr`, set `first = prev`.
     - Always update `second = node`.
   - Set `prev = node`.
4. After the traversal finishes (so all temporary threads are cleaned up), swap `first->val` and `second->val`.

---

## F. C++ Solution
The solution implements `Solution::recoverTree(TreeNode* root)` using Morris Inorder Traversal for $O(n)$ time and $O(1)$ auxiliary space.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. Each edge is traversed at most 3 times in Morris traversal (finding predecessor, visiting left subtree, restoring thread).
- **Auxiliary Space Complexity:** $O(1)$, using only a constant number of pointers.
- **Total Space Complexity:** $O(n)$ for the input tree.

---

## H. Dry Run
Tree: `[1, 3, null, null, 2]` (inorder should be `1, 2, 3`, actual inorder is `3, 2, 1`)
1. Visit `3`: `prev = 3`.
2. Visit `2`: `prev->val (3) > 2` → `first = 3`, `second = 2`, `prev = 2`.
3. Visit `1`: `prev->val (2) > 1` → `first` already set (`3`), `second = 1`, `prev = 1`.
4. Swap `first->val` (`3`) and `second->val` (`1`).
5. Tree becomes `[3, 1, null, null, 2]`, whose inorder is `1, 2, 3`.

---

## I. Edge Cases
- Adjacent nodes in inorder are swapped (only 1 inversion): `first` and `second` are set on that single inversion.
- Minimum tree size ($n = 2$): one inversion is detected and swapped.
- `INT_MIN` / `INT_MAX` values: comparing `prev->val > node->val` directly avoids any arithmetic overflow.

---

## J. Correctness Explanation
Morris traversal visits every node in exact inorder sequence and restores every modified `pred->right = nullptr` before the loop terminates, leaving the tree's pointer structure untouched. Swapping two distinct elements $a < b$ in a strictly increasing array places $b$ earlier and $a$ later, creating inversions at $(b, \text{next})$ and $(\text{prev}, a)$ (or a single inversion $(b, a)$ if adjacent). Recording `first` as the first element of the first inversion and `second` as the second element of the last inversion uniquely identifies $b$ and $a$.

---

## K. Additional Learning Information
- **Key Takeaway:** Morris traversal gives $O(1)$ space inorder traversal; never break out of Morris traversal early without restoring active threads.
- **Pattern:** P103 · Morris / Threading.
- **Common Mistakes:**
  - Breaking out of the loop as soon as the second inversion is found, leaving temporary `pred->right` threads attached to the tree.
  - Only handling the 2-inversion case and failing when the swapped nodes are adjacent in inorder.
- **Interview Tips:** Mention both the $O(h)$ recursive/iterative stack solution and the $O(1)$ Morris traversal follow-up.
