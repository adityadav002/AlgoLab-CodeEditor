# I23 · Binary Tree Maximum Path Sum

## A. Problem Information
- **ID:** I23 (Num ID: 188)
- **Title:** Binary Tree Maximum Path Sum
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/binary-tree-maximum-path-sum/
- **Topic(s):** Trees, Dynamic Programming, Depth-First Search
- **Pattern:** P104 · Tree DP (Secondary: P97 · Path Sum)
- **Difficulty:** Hard (Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** `Return a tuple of states per node (e.g. rob/skip); combine child tuples in the parent.`
- **Hint / What You Learn:** `Clamp negative gains`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
A **path** in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge connecting them. A node can only appear in the sequence **at most once**. Note that the path does not need to pass through the root.

The **path sum** of a path is the sum of the node's values in the path. Given the `root` of a binary tree, return the maximum **path sum** of any **non-empty** path.

- **Input:** `TreeNode* root`
- **Output:** `int`
- **Constraints:**
  - The number of nodes in the tree is in `[1, 3 * 10^4]`.
  - `-1000 <= Node.val <= 1000`

---

## D. Intuition
Every path in a binary tree has a unique **highest node** (its lowest common ancestor / turning point). At that node `u`, the best path peaking at `u` combines:
- `u->val`
- The best downward path starting from `u->left` (or `0` if negative, i.e., we don't include it)
- The best downward path starting from `u->right` (or `0` if negative)

However, when `u` reports back to its parent, a path cannot split into two branches at `u`. So `u` can only return `u->val + max(leftGain, rightGain)` as its single-branch contribution upward.

---

## E. Optimal Approach
1. Initialize global `maxSum = INT_MIN`.
2. Define `maxGain(node)`:
   - If `node == nullptr`, return `0`.
   - `leftGain = max(0, maxGain(node->left))`.
   - `rightGain = max(0, maxGain(node->right))`.
   - Update `maxSum = max(maxSum, node->val + leftGain + rightGain)`.
   - Return `node->val + max(leftGain, rightGain)`.
3. Call `maxGain(root)` and return `maxSum`.

---

## F. C++ Solution
The solution implements `Solution::maxPathSum(TreeNode* root)` using postorder Tree DP, clamping negative child contributions to `0`.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. Each node is visited once in postorder.
- **Auxiliary Space Complexity:** $O(h)$ for the recursion call stack ($O(\log n)$ balanced, $O(n)$ skewed).
- **Total Space Complexity:** $O(n)$ including the input tree.

---

## H. Dry Run
Tree: `[-10, 9, 20, null, null, 15, 7]`
1. `maxGain(9)` = `9`, `maxSum = 9`.
2. `maxGain(15)` = `15`, `maxSum = 15`.
3. `maxGain(7)` = `7`, `maxSum = 15`.
4. At `20`: `leftGain = 15`, `rightGain = 7`.
   - `priceNewPath = 20 + 15 + 7 = 42` → `maxSum = 42`.
   - Returns `20 + max(15, 7) = 35`.
5. At `-10`: `leftGain = 9`, `rightGain = 35`.
   - `priceNewPath = -10 + 9 + 35 = 34` → `maxSum` stays `42`.
6. Final answer: `42`.

---

## I. Edge Cases
- All negative values (e.g., `[-3]` or `[-2, -1]`): `maxSum` is initialized to `INT_MIN` (not `0`), so the least-negative single node (`-1`) is returned because the path must be non-empty.
- Single node: returns `root->val`.
- Max possible sum: $3 \times 10^4 \times 1000 = 3 \times 10^7$, which fits comfortably in 32-bit `int`.

---

## J. Correctness Explanation
Any non-empty simple path in a tree has a unique node $u$ closest to the root. The path consists of $u$, an optional simple downward path into `u->left`, and an optional simple downward path into `u->right`. Because `maxGain(child)` computes the maximum downward path sum starting at `child`, clamping it with `max(0, ...)` optimally decides whether to include each side. Testing `node->val + leftGain + rightGain` at every node $u$ therefore evaluates the maximum path sum across all possible highest nodes.

---

## K. Additional Learning Information
- **Key Takeaway:** Distinguish between what a node *updates globally* (the full V-shaped path peaking at `node`) and what it *returns to its parent* (at most one downward branch).
- **Pattern:** P104 · Tree DP.
- **Common Mistakes:**
  - Initializing `maxSum = 0` instead of `INT_MIN` (fails when all nodes are negative).
  - Returning `node->val + leftGain + rightGain` to the parent (creates an invalid branched path).
- **Interview Tips:** Relate this to Diameter of Binary Tree (LC 543) — it is the weighted-node generalization of the exact same Tree DP pattern.
