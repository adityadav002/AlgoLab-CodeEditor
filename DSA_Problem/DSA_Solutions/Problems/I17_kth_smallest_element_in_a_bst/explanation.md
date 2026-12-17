# I17 · Kth Smallest Element in a BST

## A. Problem Information
- **ID:** I17 (Num ID: 182)
- **Title:** Kth Smallest Element in a BST
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/kth-smallest-element-in-a-bst/
- **Topic(s):** Trees, Binary Search Tree, Depth-First Search
- **Pattern:** P101 · Kth Smallest (BST)
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `In-order traversal with a counter and early exit.`
- **Hint / What You Learn:** `Inorder with early exit`
- **Complexity:** `O(h + k)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given the `root` of a binary search tree and an integer `k`, return the `k`-th smallest value (1-indexed) of all the values of the nodes in the tree.

- **Input:** `TreeNode* root`, `int k`
- **Output:** `int` (the `k`-th smallest key)
- **Constraints:**
  - The number of nodes in the tree is `n`.
  - `1 <= k <= n <= 10^4`
  - `0 <= Node.val <= 10^4`
- **Key Observation:** An in-order traversal (Left → Node → Right) of a BST visits nodes in strictly non-decreasing (sorted) order.

---

## D. Intuition
Instead of collecting all $n$ elements into an array and returning `arr[k - 1]`, we can maintain a counter during in-order traversal and stop immediately as soon as we visit the `k`-th node. This avoids visiting the remaining $n - k$ nodes and avoids $O(n)$ extra storage.

---

## E. Optimal Approach
1. Initialize `count = 0` and `result = -1`.
2. Perform recursive in-order traversal `inorder(node, k)`:
   - If `node == nullptr` or `count >= k`, return immediately (early exit).
   - Recurse on `node->left`.
   - If `count >= k`, return immediately.
   - Increment `count`. If `count == k`, store `result = node->val` and return.
   - Recurse on `node->right`.
3. Return `result`.

**Follow-up (Frequent Insert/Delete):** If the BST is modified often and we need `kthSmallest` frequently, augment each `TreeNode` with `leftSubtreeSize` (or `subtreeSize`) so each query runs in $O(h)$ time without traversing $k$ nodes.

---

## F. C++ Solution
The solution implements `Solution::kthSmallest(TreeNode* root, int k)` using recursive in-order traversal with early exit once `count == k`.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(h + k)$, where $h$ is the height of the tree. We descend at most $h$ levels to reach the smallest element, then visit $k$ nodes in in-order before exiting early.
- **Auxiliary Space Complexity:** $O(h)$ for the recursion call stack ($O(\log n)$ balanced, $O(n)$ worst-case skewed).
- **Total Space Complexity:** $O(n)$ including the input tree.

---

## H. Dry Run
Tree: `[3, 1, 4, null, 2]`, `k = 1`
```
    3
   / \
  1   4
   \
    2
```
1. `inorder(3, 1)` → goes left to `1`.
2. `inorder(1, 1)` → left is `nullptr`.
3. Process `1`: `count` becomes `1 == k` → `result = 1`, return.
4. Back at `3`: `count >= k` is true → early return.
5. Returns `1`.

---

## I. Edge Cases
- `k = 1`: returns the leftmost node's value.
- `k = n`: visits all $n$ nodes and returns the rightmost node's value.
- Single-node tree (`n = 1, k = 1`): returns `root->val`.

---

## J. Correctness Explanation
By the BST property, every key in `node->left` is $\le$ `node->val` $\le$ every key in `node->right`. An in-order traversal visits `node->left`, then `node`, then `node->right`. By structural induction, nodes are visited in sorted ascending order. Incrementing `count` at each visit guarantees that `count == k` occurs at the exact `k`-th smallest node, and the `count >= k` guard prevents any further state mutation.

---

## K. Additional Learning Information
- **Key Takeaway:** In-order traversal of a BST yields sorted order; adding an early-exit condition turns an $O(n)$ traversal into $O(h + k)$.
- **Pattern:** P101 · Kth Smallest (BST).
- **Common Mistakes:**
  - Forgetting to check `count >= k` before recursing right or after returning from the left subtree, causing unnecessary work or overwriting `result`.
  - Using 0-indexed `k` instead of 1-indexed `k`.
- **Interview Tips:** Always be ready to discuss the LeetCode follow-up: augmenting nodes with subtree sizes reduces query time to $O(h)$ when updates and queries are interleaved.
