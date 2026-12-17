# M24 · Unique Binary Search Trees

## A. Problem Information
- **ID:** M24 (`num_id`: 276)
- **Title:** Unique Binary Search Trees
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/unique-binary-search-trees/
- **Topic(s):** Dynamic Programming, Trees, Math (Catalan Numbers)
- **Pattern:** P159 · Interval DP (Matrix Chain etc.) (Secondary: P104 · Tree DP)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `dp[l][r] over increasing lengths with a split point k between l and r.`
- **Hint / What You Learn:** Catalan-style splits
- **Complexity:** `O(n^3)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer `n`, return the number of structurally unique **BST's** (binary search trees) which has exactly `n` nodes of unique values from `1` to `n`.

- **Input:** Integer `n` (`1 <= n <= 19`).
- **Output:** Integer count of structurally unique BSTs.
- **Key Observations:**
  - Any contiguous range of `m` distinct values `[l, r]` has the exact same number of structurally unique BSTs as `[1, m]` because BST structure depends only on relative ordering, not absolute values.
  - Thus `dp[l][r]` simplifies from `O(n^3)` interval DP to `O(n^2)` 1D DP `dp[m]`, which is the `n`-th Catalan number `C_n`, computable in `O(n)` time.
  - For `n = 19`, `C_19 = 1,767,263,190`, which fits in a 32-bit signed `int`, though intermediate products in the Catalan recurrence require `long long`.

## D. Intuition
To form a BST with `m` nodes (`1..m`), choose any `k` (`1 <= k <= m`) as the root:
- The left subtree must contain the `k - 1` smaller values (`1..k-1`), which can be arranged in `dp[k - 1]` ways.
- The right subtree must contain the `m - k` larger values (`k+1..m`), which can be arranged in `dp[m - k]` ways.
- Since left and right choices are independent, root `k` contributes `dp[k - 1] * dp[m - k]` trees. Summing over all `k = 1..m` gives the Catalan recurrence.

## E. Optimal Approach
1. **DP Formulation (`O(n^2)` time, `O(n)` space):**
   - `dp[0] = 1`, `dp[1] = 1`.
   - `dp[m] = sum_{k=1..m} dp[k - 1] * dp[m - k]`.
2. **Closed-Form Catalan Recurrence (`O(n)` time, `O(1)` space):**
   - `C_0 = 1`, and `C_{i+1} = C_i * 2 * (2i + 1) / (i + 2)`.
   - Multiply first using `long long` before dividing by `(i + 2)` (which always divides evenly).

We use the `O(n)` time, `O(1)` space Catalan recurrence in `solution.cpp`.

## F. C++ Solution
Computes the `n`-th Catalan number iteratively using 64-bit `long long` arithmetic to prevent intermediate overflow, then casts to `int`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M24_unique_binary_search_trees/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)`, performing `n` constant-time arithmetic steps.
- **Auxiliary Space Complexity:** `O(1)`.
- **Total Space Complexity:** `O(1)`.

## H. Dry Run
Let `n = 3`.
- Start: `catalan = 1` (`C_0 = 1`).
- `i = 0`: `catalan = 1 * 2 * 1 / 2 = 1` (`C_1 = 1`).
- `i = 1`: `catalan = 1 * 2 * 3 / 3 = 2` (`C_2 = 2`).
- `i = 2`: `catalan = 2 * 2 * 5 / 4 = 5` (`C_3 = 5`).
Result: `5`.

## I. Edge Cases
- `n = 1`: returns `1`.
- `n = 19` (maximum constraint): `catalan` reaches `1,767,263,190`; intermediate `1,767,263,190 * 2 * 37` is `~1.3e11`, which would overflow 32-bit `int` but fits safely in 64-bit `long long`.

## J. Correctness Explanation
Every BST on `n` distinct keys is uniquely determined by its root `k` (`1 <= k <= n`), its left subtree (a BST on `k - 1` keys), and its right subtree (a BST on `n - k` keys). By induction, the count satisfies `C_0 = 1` and `C_n = sum_{k=1..n} C_{k-1} C_{n-k}`, which is the defining recurrence of the Catalan numbers `C_n = (2n)! / ((n + 1)! n!)`. The ratio `C_{i+1} / C_i = 2(2i + 1) / (i + 2)` follows directly from simplifying the factorials.

## K. Additional Learning Information
- **Key Takeaway:** Interval DP `dp[l][r]` where cost depends only on interval length `r - l + 1` collapses to 1D DP, and here further reduces to Catalan numbers in `O(n)` time.
- **Pattern:** P159 · Interval DP / P104 · Tree DP.
- **Common Mistakes:** Using 32-bit `int` for the Catalan multiplication step (causing signed overflow for `n >= 16`), or dividing before multiplying (losing precision).
- **Interview Tips:** Derive the `O(n^2)` DP from the BST root-split intuition first, then recognize it as the Catalan sequence to optimize to `O(n)` time and `O(1)` space.
- **Related Concepts:** Unique Binary Search Trees II, Valid Parentheses Combinations, Matrix Chain Multiplication.
