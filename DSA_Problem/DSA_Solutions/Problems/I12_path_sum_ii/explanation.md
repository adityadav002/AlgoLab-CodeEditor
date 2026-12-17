# I12 · Path Sum II

## A. Problem Information
- **ID:** I12
- **Title:** Path Sum II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/path-sum-ii/
- **Topic(s):** Trees and BST, Binary Tree, DFS, Backtracking
- **Pattern:** P97 · Path Sum
- **Secondary Pattern(s):** P84 · Choose-Explore-Unchoose
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Pass the remaining sum down; backtrack paths; prefix sums + hash map for any-node paths.
- **What You Learn (Hint / Learning):** Backtracking on a tree
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given the `root` of a binary tree and an integer `targetSum`, return **all root-to-leaf paths** where the sum of the node values in the path equals `targetSum`. Each path should be returned as a list of the node values, not node references.

**Input:** `TreeNode* root`, `int targetSum`
**Output:** `vector<vector<int>>`

**Typical Constraints:**
- The number of nodes in the tree is in the range `[0, 5000]`.
- `-1000 <= Node.val <= 1000`.
- `-1000 <= targetSum <= 1000`.

**Key Observations:**
1. Unlike Path Sum I (which returns `bool`), we must collect **every** valid root-to-leaf path.
2. Passing `currentPath` by value to every recursive call would copy the vector at every node ($O(n^2)$). Instead, passing `currentPath` by reference and using **choose-explore-unchoose** (`push_back` before recursing, `pop_back` after) avoids unnecessary copying.

---

## D. Intuition
Maintain a single mutable `currentPath` vector representing the path from `root` to the current `node`. As we descend into `node`, we append `node->val` and subtract it from `remaining`. If `node` is a leaf and `remaining == 0`, we copy `currentPath` into `result`. Regardless, before returning to `node`'s parent, we `pop_back()` `node->val` to restore `currentPath` for sibling branches.

---

## E. Optimal Approach
1. Initialize `vector<vector<int>> result` and `vector<int> currentPath`.
2. Call `dfs(root, static_cast<long long>(targetSum), currentPath, result)`:
   - If `node == nullptr`, return.
   - **Choose:** `currentPath.push_back(node->val)` and `remaining -= node->val`.
   - **Check leaf:** If `node->left == nullptr && node->right == nullptr && remaining == 0`, append a copy of `currentPath` to `result`.
   - **Explore:** Otherwise, recurse on `node->left` and `node->right`.
   - **Unchoose (Backtrack):** `currentPath.pop_back()`.
3. Return `result`.

---

## F. C++ Solution
Backtracking DFS passing `currentPath` by reference and `remaining` sum as `long long`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I12_path_sum_ii/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n^2)$ worst case, $O(n)$ when few paths match. Visiting all nodes takes $O(n)$, and copying a valid path of length $O(n)$ into `result` takes $O(n)$ per valid leaf. In a tree where $\Theta(n)$ leaves all have valid paths of length $\Theta(n)$ (e.g., a caterpillar/binary tree with zero-sum nodes), total output size is $\Theta(n^2)$, which is a lower bound for any algorithm returning all paths.
- **Auxiliary Space Complexity:** $O(h)$ for `currentPath` and the recursion stack (excluding the output `result`), where $h$ is the tree height.
- **Total Space Complexity:** $O(n^2)$ worst case due to the output `result`.

---

## H. Dry Run
Consider:
```
      5
     / \
    4   8
   /   / \
  11  13  4
 /  \    / \
7    2  5   1
```
`targetSum = 22`:
- `5 -> 4 -> 11 -> 7` (sum 27 != 22) -> pop `7`.
- `5 -> 4 -> 11 -> 2` (sum 22 == 22, leaf) -> `result.push_back({5,4,11,2})` -> pop `2`, pop `11`, pop `4`.
- `5 -> 8 -> 13` (sum 26 != 22) -> pop `13`.
- `5 -> 8 -> 4 -> 5` (sum 22 == 22, leaf) -> `result.push_back({5,8,4,5})` -> pop `5`.
- `5 -> 8 -> 4 -> 1` (sum 18 != 22) -> pop `1`, pop `4`, pop `8`, pop `5`.

Result: `[[5, 4, 11, 2], [5, 8, 4, 5]]`.

---

## I. Edge Cases
- **Empty tree (`root == nullptr`):** Returns `{}`.
- **Single node equal to `targetSum`:** Leaf check passes, returns `[[root->val]]`.
- **Negative values:** Handled cleanly; no early pruning.

---

## J. Correctness Explanation
**Invariant:** Upon entering `dfs(node, ...)`, `currentPath` holds the exact sequence of node values on the path from `root` to `node`'s parent, and `remaining` equals `targetSum` minus the sum of those values.
- Pushing `node->val` and subtracting it from `remaining` extends the invariant to `node`.
- Checking `node->left == nullptr && node->right == nullptr && remaining == 0` identifies all and only valid root-to-leaf paths.
- Popping `node->val` before returning restores `currentPath` to its state upon entry, so sibling subtrees see the exact path to their parent.

---

## K. Additional Learning Information
- **Key Takeaway:** Use `push_back` + `pop_back` on a single reference vector when collecting paths in a tree to avoid $O(n)$ vector copies at non-matching nodes.
- **Pattern:** P97 · Path Sum + P84 · Choose-Explore-Unchoose.
- **Common Mistakes:**
  - Forgetting `currentPath.pop_back()` before returning (leaving stale nodes in `currentPath` for sibling branches).
  - Passing `currentPath` by value, causing unnecessary memory allocations at every node.
- **Related Concepts:** Path Sum (LC 112), Path Sum III (LC 437), Binary Tree Paths (LC 257).
