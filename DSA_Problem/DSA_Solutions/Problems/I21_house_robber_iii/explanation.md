# I21 · House Robber III

## A. Problem Information
- **ID:** I21 (Num ID: 186)
- **Title:** House Robber III
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/house-robber-iii/
- **Topic(s):** Trees, Dynamic Programming, Depth-First Search
- **Pattern:** P104 · Tree DP (Secondary: P150 · 1D DP)
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Return a tuple of states per node (e.g. rob/skip); combine child tuples in the parent.`
- **Hint / What You Learn:** `Return (rob, skip)`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
The thief has found himself a new place for his thievery again. There is only one entrance to this area, called `root`. Besides the `root`, each house has one and only one parent house. After a tour, the smart thief realized that all houses in this place form a binary tree. It will automatically contact the police if **two directly-linked houses were broken into on the same night**.

Given the `root` of the binary tree, return the **maximum amount of money** the thief can rob without alerting the police.

- **Input:** `TreeNode* root`
- **Output:** `int`
- **Constraints:**
  - Number of nodes in the tree is in `[1, 10^4]`.
  - `0 <= Node.val <= 10^4`

---

## D. Intuition
At each node, there are two mutually exclusive choices:
1. **Rob `node`:** We gain `node->val`, and we **must skip** both `node->left` and `node->right`.
2. **Skip `node`:** We gain nothing from `node`, and for each child we are free to take whichever state (`rob` or `skip`) yields more money.

By returning a pair `{rob, skip}` from each subtree in a bottom-up postorder DFS, each node is computed in $O(1)$ from its two children without needing a memoization hash map.

---

## E. Optimal Approach
1. Define `dfs(node)` returning `pair<int, int>` = `{robThis, skipThis}`:
   - Base case: if `node == nullptr`, return `{0, 0}`.
   - Recursively compute `{leftRob, leftSkip} = dfs(node->left)` and `{rightRob, rightSkip} = dfs(node->right)`.
   - `robThis = node->val + leftSkip + rightSkip`.
   - `skipThis = max(leftRob, leftSkip) + max(rightRob, rightSkip)`.
   - Return `{robThis, skipThis}`.
2. In `rob(root)`, return `max(robRoot, skipRoot)`.

---

## F. C++ Solution
The solution implements `Solution::rob(TreeNode* root)` using bottom-up Tree DP returning `{rob, skip}` pairs.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. Each node is visited once and does $O(1)$ work.
- **Auxiliary Space Complexity:** $O(h)$ for the recursion call stack ($O(\log n)$ balanced, $O(n)$ skewed).
- **Total Space Complexity:** $O(n)$ including the input tree.

---

## H. Dry Run
Tree: `[3, 2, 3, null, 3, null, 1]`
1. Leaf `3` (under `2`): `{3, 0}`.
2. Node `2`: `rob = 2 + 0 = 2`, `skip = max(3, 0) = 3` → `{2, 3}`.
3. Leaf `1` (under `3`): `{1, 0}`.
4. Node `3` (right child of root): `rob = 3 + 0 = 3`, `skip = max(1, 0) = 1` → `{3, 1}`.
5. Root `3`:
   - `rob = 3 + 3 (leftSkip) + 1 (rightSkip) = 7`.
   - `skip = max(2, 3) + max(3, 1) = 3 + 3 = 6`.
6. Answer: `max(7, 6) = 7`.

---

## I. Edge Cases
- Single node (`[x]`): returns `x`.
- All node values `0`: returns `0`.
- Linear chain (skewed tree): equivalent to House Robber I; maximum sum fits easily in `int` ($10^4 \times 10^4 = 10^8$).

---

## J. Correctness Explanation
By structural induction on the subtree rooted at `node`, `leftRob`/`leftSkip` and `rightRob`/`rightSkip` are the exact optimal values for the left and right subtrees under the two boundary conditions. Because no edge connects `node->left` to `node->right`, their subproblems are independent:
- Robbing `node` forces skipping both children (`node->val + leftSkip + rightSkip`).
- Skipping `node` imposes no constraint on either child (`max(leftRob, leftSkip) + max(rightRob, rightSkip)`).
Thus `{robThis, skipThis}` is optimal for `node`'s subtree.

---

## K. Additional Learning Information
- **Key Takeaway:** Returning a fixed-size state tuple `(rob, skip)` from DFS turns Tree DP into a clean $O(n)$ single pass with no hash map overhead.
- **Pattern:** P104 · Tree DP.
- **Common Mistakes:**
  - Assuming that if `node` is skipped, its children *must* be robbed (sometimes skipping a child too yields a higher sum, e.g., `[4, 1, null, 2, null, 3]`).
  - Recomputing grandchildren directly without memoization, leading to exponential $O(2^n)$ time.
- **Interview Tips:** Highlight why `{rob, skip}` is cleaner and faster than `unordered_map<TreeNode*, int>` memoization.
