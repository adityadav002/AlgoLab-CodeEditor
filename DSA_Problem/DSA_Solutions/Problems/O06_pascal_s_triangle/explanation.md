# Pascal's Triangle

## A. Problem Information
- **ID:** O06
- **Title:** Pascal's Triangle
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/pascals-triangle/
- **Topic(s):** O Math and Number Theory
- **Pattern:** P185 · Combinatorics / nCr
- **Difficulty:** Easy (Level: Easy)

## B. Original Information from Excel
- **Approach:** Pascal's triangle for small n; factorials + modular inverse for large n.
- **What You Learn (Hint/Learning):** Combinatorial recurrence
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer `numRows`, return the first `numRows` of **Pascal's triangle**. In Pascal's triangle, each number is the sum of the two numbers directly above it: row `i` (0-indexed) has `i + 1` elements, with `1` at both ends and `triangle[i][j] = triangle[i - 1][j - 1] + triangle[i - 1][j]` for `0 < j < i`.

**Constraints:**
- $1 \le \text{numRows} \le 30$

## D. Intuition
Each entry `(i, j)` in Pascal's triangle equals $\binom{i}{j}$. Using Pascal's identity:
$$\binom{i}{j} = \binom{i-1}{j-1} + \binom{i-1}{j}$$
we can compute every row directly from the previous row using only integer additions—no factorials, multiplications, or divisions required.

## E. Optimal Approach
1. Allocate `triangle` as a `vector<vector<int>>` of size `numRows`.
2. For `i` from `0` to `numRows - 1`:
   - Resize `triangle[i]` to `i + 1` and initialize all elements to `1` (which automatically sets the boundary values `triangle[i][0]` and `triangle[i][i]` to `1`).
   - For `j` from `1` to `i - 1`:
     - Set `triangle[i][j] = triangle[i - 1][j - 1] + triangle[i - 1][j]`.
3. Return `triangle`.

## F. C++ Solution
Builds Pascal's triangle row-by-row using `resize(i + 1, 1)` and Pascal's additive recurrence.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O06_pascal_s_triangle/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(\text{numRows}^2)$ — The total number of elements generated across all rows is $\sum_{i=0}^{\text{numRows}-1} (i + 1) = \frac{\text{numRows}(\text{numRows} + 1)}{2}$, each computed in $O(1)$.
- **Auxiliary Space Complexity:** $O(1)$ — Excluding the returned output triangle, only loop indices are used.
- **Total Space Complexity:** $O(\text{numRows}^2)$ for the output triangle.

## H. Dry Run
For `numRows = 4`:
- `i = 0`: `[1]`
- `i = 1`: `[1, 1]`
- `i = 2`: `j = 1` -> `1 + 1 = 2` -> `[1, 2, 1]`
- `i = 3`: `j = 1` -> `1 + 2 = 3`, `j = 2` -> `2 + 1 = 3` -> `[1, 3, 3, 1]`
Result: `[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]`.

## I. Edge Cases
- `numRows = 1`: Returns `[[1]]`.
- `numRows = 30`: Maximum value is $\binom{29}{14} = 77,558,760$, which fits comfortably within a 32-bit signed `int` ($< 2^{31} - 1$).

## J. Correctness Explanation
By induction on row `i`:
- Base case `i = 0`: `[1]` has $\binom{0}{0} = 1$.
- Inductive step: Assuming row `i - 1` contains $\binom{i-1}{0}, \dots, \binom{i-1}{i-1}$, row `i` sets endpoints to `1` ($\binom{i}{0} = \binom{i}{i} = 1$) and interior entries to $\binom{i-1}{j-1} + \binom{i-1}{j} = \binom{i}{j}$ by Pascal's identity.

## K. Additional Learning Information
- **Key Takeaway:** Pascal's identity computes all $\binom{i}{j}$ values up to row $N$ using only addition, avoiding factorial overflow.
- **Pattern:** Combinatorics / DP recurrence.
- **Common Mistakes:** Off-by-one errors in the inner loop bounds (`j < i`, not `j <= i`).
- **Interview Tips:** If asked for only the $k$-th row (Pascal's Triangle II, LC 119), we can compute it in $O(k)$ space using either a single 1D array updated right-to-left or the multiplicative formula $\binom{k}{j} = \binom{k}{j-1} \cdot \frac{k - j + 1}{j}$.
- **Related Concepts:** Binomial theorem, Pascal's Triangle II (LC 119), Modular combinatorics.
