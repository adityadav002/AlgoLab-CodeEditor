# X15 · Kth Ancestor of a Tree Node

## A. Problem Information
- **ID:** X15 (Num ID: 337)
- **Title:** Kth Ancestor of a Tree Node
- **Platform:** LeetCode ([Problem 1483](https://leetcode.com/problems/kth-ancestor-of-a-tree-node/))
- **Topic(s):** Binary Search, Dynamic Programming, Tree, Depth-First Search, Binary Lifting
- **Pattern:** P202 · Binary Lifting
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Precompute up[k][v] = 2^k-th ancestor for k-th ancestor and LCA in O(log n).
- **What You Learn:** Binary lifting
- **Complexity:** O(n log n) build
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a rooted tree of `n` nodes labeled `0` to `n - 1` (root is `0`, `parent[0] = -1`), implement `TreeAncestor(int n, vector<int>& parent)` and `int getKthAncestor(int node, int k)` to return the `k`-th ancestor of `node`, or `-1` if there is no such ancestor.

- **Constraints:**
  - $1 \le k \le n \le 5 \times 10^4$
  - `parent.length == n`, `parent[0] == -1`
  - At most $5 \times 10^4$ queries.
- **Key Observations:**
  - Walking `parent` pointers one step at a time takes $O(n)$ per query ($O(n \cdot q) \approx 2.5 \times 10^9$ -> TLE).
  - Any integer $k$ can be decomposed into powers of 2 via its binary representation.

## D. Intuition
**Binary Lifting** precomputes jumps of size $2^0, 2^1, 2^2, \dots, 2^{\lfloor \log_2 n \rfloor}$ for every node using dynamic programming:
$$\text{up}[j][v] = \text{up}[j - 1][\text{up}[j - 1][v]]$$
That is, jumping $2^j$ steps from `v` is the same as jumping $2^{j-1}$ steps from `v` and then another $2^{j-1}$ steps from that intermediate ancestor. To answer `getKthAncestor(node, k)`, we decompose `k` into powers of 2 and perform at most $\lceil \log_2 n \rceil$ jumps.

## E. Optimal Approach
1. Compute `log_` such that `2^log_ > n` (for $n \le 5 \times 10^4$, `log_ <= 16`).
2. Initialize `up_[log_][n]` with `-1`.
3. Set `up_[0] = parent`.
4. For `j = 1` to `log_ - 1` and `v = 0` to `n - 1`:
   - `int mid = up_[j - 1][v];`
   - If `mid != -1`, `up_[j][v] = up_[j - 1][mid];`
5. In `getKthAncestor(node, k)`:
   - For `j = 0` to `log_ - 1` while `node != -1`:
     - If `(k >> j) & 1`, set `node = up_[j][node]`.
   - Return `node`.
6. **Alternatives & Trade-offs:**
   - *Euler Tour + Heavy-Light Decomposition:* Can answer in $O(\log n)$ with $O(n)$ space, but Binary Lifting is far simpler and $O(n \log n)$ space easily fits within limits.

## F. C++ Solution
Implemented using a `up_[j][v]` binary lifting table in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X15_kth_ancestor_of_a_tree_node/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:**
  - Constructor: $O(n \log n)$ to fill `up_`.
  - `getKthAncestor`: $O(\log n)$ per query (at most `log_` bit checks).
- **Auxiliary Space:** $O(n \log n)$ for the `up_` table.
- **Total Space:** $O(n \log n)$.

## H. Dry Run
Tree: `n = 7`, `parent = [-1, 0, 0, 1, 1, 2, 2]`.
- `up_[0] = [-1, 0, 0, 1, 1, 2, 2]`
- `up_[1] = [-1, -1, -1, 0, 0, 0, 0]` (2nd ancestors)
- `up_[2] = [-1, -1, -1, -1, -1, -1, -1]` (4th ancestors)
Query `getKthAncestor(5, 2)`: `k = 2 = (10)_2`.
- `j = 0`: bit 0 is `0`.
- `j = 1`: bit 1 is `1` -> `node = up_[1][5] = 0`.
Returns `0`.

## I. Edge Cases
- `k > depth(node)`: `node` becomes `-1` mid-loop, loop terminates early via `node != -1` and returns `-1`.
- `node == 0` (root): `up_[0][0] == -1`, so any $k \ge 1$ immediately returns `-1`.
- `n = 1`: `log_ = 1`, `up_[0] = [-1]`, works cleanly.

## J. Correctness Explanation
By induction on `j`, `up_[j][v]` is the $2^j$-th ancestor of `v` (or `-1` if `depth(v) < 2^j`), because $2^j = 2^{j-1} + 2^{j-1}$. Since any positive integer $k < 2^{\text{log\_}}$ has a unique binary representation $k = \sum_{b \in S} 2^b$, composing jumps of size $2^b$ for each set bit $b$ reaches the exact $k$-th ancestor (and stops at `-1` if we ever pass above the root).

## K. Additional Learning Information
- **Key Takeaway:** Binary Lifting turns $O(n)$ tree ancestor queries into $O(\log n)$ using $O(n \log n)$ preprocessing.
- **Pattern:** P202 · Binary Lifting.
- **Common Mistakes:**
  - Looping `v` in the outer loop and `j` in the inner loop when building `up_` (wrong dependency order: `up_[j - 1][mid]` for all `v` must be computed before `up_[j]`).
  - Not checking `mid != -1` before indexing `up_[j - 1][mid]`, causing out-of-bounds access.
- **Interview Tips:** Mention that Binary Lifting also directly solves Lowest Common Ancestor (LCA) in $O(\log n)$ per query.
- **Related Concepts:** Lowest Common Ancestor (LC 236), Minimum Edge Weight Equilibrium Queries in a Tree (LC 2846).
