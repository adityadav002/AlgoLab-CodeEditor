# I13 · Path Sum III

## A. Problem Information
- **ID:** I13
- **Title:** Path Sum III
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/path-sum-iii/
- **Topic(s):** Trees and BST, Binary Tree, Prefix Sum, Hash Map, DFS
- **Pattern:** P97 · Path Sum
- **Secondary Pattern(s):** P04 · Prefix Sum + Hash Map
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Pass the remaining sum down; backtrack paths; prefix sums + hash map for any-node paths.
- **What You Learn (Hint / Learning):** Prefix sums on a tree
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given the `root` of a binary tree and an integer `targetSum`, return the **number of paths** where the sum of the values along the path equals `targetSum`.

- The path **does not need to start or end** at the root or a leaf, **but it must go downwards** (i.e., traveling only from parent nodes to child nodes).

**Input:** `TreeNode* root`, `int targetSum`
**Output:** `int`

**Typical Constraints:**
- The number of nodes in the tree is in the range `[0, 1000]`.
- `-10^9 <= Node.val <= 10^9`.
- `-1000 <= targetSum <= 1000`.

**Key Observations:**
1. Because `Node.val` can be up to $10^9$ and `n <= 1000`, path sums can reach $\pm 10^{12}$, which **overflows 32-bit `int`**! We **must** use `long long` for running sums.
2. Any downward path from an ancestor `a` to a descendant `b` has sum `prefixSum(b) - prefixSum(parent(a))`.
3. Thus, at any node `b` with root-to-`b` sum `currSum`, the number of valid downward paths *ending at `b`* equals the number of ancestors `u` (including the empty prefix `0` before root) whose prefix sum equals `currSum - targetSum`.

---

## D. Intuition
This is the exact tree analog of **Subarray Sum Equals K (LC 560)**.
Along any single root-to-current-node path, the nodes form a 1D array!
If we maintain a hash map `prefixCount` storing how many times each prefix sum has appeared on the **current ancestor path** from `root` to `node->parent`:
- When we arrive at `node`, `currSum += node->val`.
- Any earlier prefix sum equal to `currSum - targetSum` corresponds to a downward path ending at `node` with sum `targetSum`.
- We add `node`'s `currSum` to `prefixCount` before recursing to children, and **decrement** it when backtracking out of `node` so that `node`'s prefix sum does not pollute sibling branches!

---

## E. Optimal Approach
1. Initialize `unordered_map<long long, int> prefixCount` with `prefixCount[0] = 1` (representing the empty path before `root`, so paths starting at `root` are counted).
2. Run `dfs(root, 0LL, static_cast<long long>(targetSum), prefixCount)`:
   - If `node == nullptr`, return `0`.
   - `currSum += node->val`.
   - Look up `currSum - targetSum` in `prefixCount` and initialize `count` to its frequency (or `0` if absent).
   - Increment `prefixCount[currSum]`.
   - Add `dfs(node->left, ...)` and `dfs(node->right, ...)` to `count`.
   - **Backtrack:** decrement `prefixCount[currSum]`.
   - Return `count`.

---

## F. C++ Solution
Uses DFS with a `long long` prefix-sum frequency map (`unordered_map<long long, int>`) and backtracking cleanup.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I13_path_sum_iii/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ average, where $n$ is the number of nodes. Each node is visited once with $O(1)$ average hash map operations.
- **Auxiliary Space Complexity:** $O(h)$ for the recursion stack and `prefixCount` (at most $h + 1$ active prefix sums on the current root-to-node path at any time).
- **Total Space Complexity:** $O(n)$ including the input tree.

---

## H. Dry Run
Consider:
```
      10
     /  \
    5   -3
   / \    \
  3   2   11
 / \   \
3  -2   1
```
`targetSum = 8`:
- Start: `prefixCount = {0: 1}`.
- `10`: `curr = 10`, look for `2` (0). `prefixCount = {0:1, 10:1}`.
- `5`: `curr = 15`, look for `7` (0). `prefixCount = {0:1, 10:1, 15:1}`.
- `3`: `curr = 18`, look for `10` (1 -> path `5->3`). `prefixCount[18] = 1`.
  - `3`: `curr = 21`, look for `13` (0).
  - `-2`: `curr = 16`, look for `8` (0).
  - Backtrack `3`: `prefixCount[18] = 0`.
- `2`: `curr = 17`, look for `9` (0). `prefixCount[17] = 1`.
  - `1`: `curr = 18`, look for `10` (1 -> path `5->2->1`).
  - Backtrack `2`: `prefixCount[17] = 0`.
- Backtrack `5`: `prefixCount[15] = 0`.
- `-3`: `curr = 7`, look for `-1` (0). `prefixCount[7] = 1`.
  - `11`: `curr = 18`, look for `10` (1 -> path `-3->11`).
  - Backtrack `-3`: `prefixCount[7] = 0`.

Total count: `3` (`5->3`, `5->2->1`, `-3->11`).

---

## I. Edge Cases
- **Empty tree (`root == nullptr`):** Returns `0`.
- **Large node values (`10^9`):** Handled by `long long currSum` without signed overflow.
- **`targetSum = 0` with node `0`:** Because we query `prefixCount[currSum - targetSum]` *before* incrementing `prefixCount[currSum]`, a single-node path `[0]` matches `prefixCount[0] = 1` (the empty prefix) and is not double-counted against itself!

---

## J. Correctness Explanation
Every downward path in the tree is uniquely determined by its start node `a` and end node `b` (where `a` is an ancestor of `b`, possibly `a == b`).
- When DFS is at `b`, `prefixCount` contains the exact multiset of prefix sums for all strict ancestors of `b` (plus `0` for the empty prefix above `root`), because we increment on entry and decrement on exit.
- Thus `prefixCount[currSum - targetSum]` counts the exact number of ancestors `a` such that `sum(a -> b) == targetSum`.
- Summing this count over all nodes `b` counts every valid downward path exactly once.

---

## K. Additional Learning Information
- **Key Takeaway:** Prefix Sum + Hash Map generalizes from 1D arrays to trees by adding a single backtracking decrement (`--prefixCount[currSum]`) when leaving a node.
- **Pattern:** P97 · Path Sum + P04 · Prefix Sum + Hash Map.
- **Common Mistakes:**
  - Using `int` for `currSum` (overflows when `Node.val = 10^9`).
  - Forgetting `--prefixCount[currSum]` on backtrack (causes cross-branch false positives).
  - Incrementing `prefixCount[currSum]` *before* querying `currSum - targetSum` (breaks when `targetSum == 0`).
- **Related Concepts:** Subarray Sum Equals K (LC 560), Path Sum II (LC 113).
