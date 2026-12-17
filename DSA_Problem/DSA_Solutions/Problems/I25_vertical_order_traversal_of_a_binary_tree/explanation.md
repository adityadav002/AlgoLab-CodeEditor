# I25 · Vertical Order Traversal of a Binary Tree

## A. Problem Information
- **ID:** I25 (Num ID: 190)
- **Title:** Vertical Order Traversal of a Binary Tree
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/
- **Topic(s):** Trees, Hash Table, Sorting, Depth-First Search
- **Pattern:** P102 · Binary Tree Views
- **Difficulty:** Hard (Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** `Level order taking the last/first node per level; vertical order via (col,row) coordinates.`
- **Hint / What You Learn:** `Coordinates + sorting`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given the `root` of a binary tree, calculate the **vertical order traversal** of the binary tree:
- For each node at position `(row, col)`, its left and right children are at `(row + 1, col - 1)` and `(row + 1, col + 1)` respectively. The root is at `(0, 0)`.
- The vertical order traversal is a list of top-to-bottom orderings for each column index starting from the leftmost column to the rightmost column.
- If multiple nodes are in the **same row and same column**, sort them by their **values** in ascending order.

- **Input:** `TreeNode* root`
- **Output:** `vector<vector<int>>`
- **Constraints:**
  - The number of nodes in the tree is in `[1, 1000]`.
  - `0 <= Node.val <= 1000`

---

## D. Intuition
Each node has a well-defined 2D coordinate `(row, col)`. Regardless of whether we traverse with DFS or BFS, we can record `(row, node->val)` grouped by `col` in a `std::map<int, vector<pair<int, int>>>`.
Because `std::map` keeps keys (`col`) sorted in ascending order and `std::sort` on `pair<int, int>` sorts lexicographically by `(row, val)`, iterating through the map and sorting each column's list directly satisfies all ordering rules.

---

## E. Optimal Approach
1. Initialize `std::map<int, std::vector<std::pair<int, int>>> columns`.
2. Run DFS `dfs(node, row, col, columns)`:
   - If `node == nullptr`, return.
   - Append `(row, node->val)` to `columns[col]`.
   - Recurse on `(node->left, row + 1, col - 1)` and `(node->right, row + 1, col + 1)`.
3. Iterate over `columns` in ascending order of `col`:
   - Sort `nodes` by `(row, val)`.
   - Extract `val` into `colVals` and push into `result`.
4. Return `result`.

---

## F. C++ Solution
The solution implements `Solution::verticalTraversal(TreeNode* root)` using DFS coordinate assignment, `std::map` column grouping, and `(row, val)` sorting.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$, where $n$ is the number of nodes. Inserting into `std::map` takes $O(n \log C)$ where $C \le n$ is the number of distinct columns, and sorting all column buckets takes $\sum_c k_c \log k_c \le O(n \log n)$.
- **Auxiliary Space Complexity:** $O(n)$ for storing the coordinates in `columns` plus $O(h)$ for the recursion stack.
- **Total Space Complexity:** $O(n)$.

---

## H. Dry Run
Tree: `[3, 9, 20, null, null, 15, 7]`
1. Coordinates:
   - `3`: `(0, 0)`
   - `9`: `(1, -1)`
   - `20`: `(1, 1)`
   - `15`: `(2, 0)`
   - `7`: `(2, 2)`
2. `columns`:
   - `-1`: `[(1, 9)]` → `[9]`
   - `0`: `[(0, 3), (2, 15)]` → `[3, 15]`
   - `1`: `[(1, 20)]` → `[20]`
   - `2`: `[(2, 7)]` → `[7]`
3. Result: `[[9], [3, 15], [20], [7]]`.

---

## I. Edge Cases
- Multiple nodes at the exact same `(row, col)` (e.g., `[1, 2, 3, 4, 6, 5, 7]` where `5` and `6` are both at `(2, 0)`): `std::sort` on `(row, val)` orders `5` before `6`.
- Single node: returns `[[root->val]]`.

---

## J. Correctness Explanation
The DFS assigns every node its exact `(row, col)` coordinate by definition. `std::map` orders columns from smallest `col` to largest `col`. Within each column, `std::sort` orders pairs by `row` ascending (top-to-bottom), breaking ties at the same `(row, col)` by `val` ascending.

---

## K. Additional Learning Information
- **Key Takeaway:** Modeling vertical order as `(col, row, val)` coordinates with sorting cleanly handles same-row/same-column tie-breaking, unlike simple BFS level-by-level grouping.
- **Pattern:** P102 · Binary Tree Views.
- **Common Mistakes:**
  - Using BFS without sorting nodes at the same `(row, col)` by value (fails LC 987, which requires value-sorted tie-breaking, unlike LC 314).
- **Interview Tips:** Mention that if BFS is used instead of DFS, `row` is already non-decreasing, so only nodes sharing the same `(row, col)` need sorting.
