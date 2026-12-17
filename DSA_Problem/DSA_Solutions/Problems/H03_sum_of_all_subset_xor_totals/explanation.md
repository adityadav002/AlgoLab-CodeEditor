# H03 · Sum of All Subset XOR Totals

## A. Problem Information
- **ID:** H03
- **Title:** Sum of All Subset XOR Totals
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/sum-of-all-subset-xor-totals/
- **Topic(s):** H Recursion Backtracking
- **Pattern:** P81 · Subsets (Secondary: P170 · AND / OR / XOR Basics)
- **Difficulty:** Easy (Level: Foundation)

## B. Original Information from Excel
- **Approach:** Include/exclude each element (or loop from start); record at every node; append a COPY of the path.
- **What You Learn (Hint / Learning):** Include/exclude tree
- **Complexity:** O(2^n * n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
The XOR total of an array is the bitwise XOR of all its elements (or `0` if empty). Given an array `nums`, return the sum of all XOR totals for every subset of `nums`. Subsets with the same elements at different indices should be counted separately.

**Constraints (LeetCode):**
- `1 <= nums.length <= 12`
- `1 <= nums[i] <= 20`

**Key Observations:**
- With `n <= 12`, an `O(2^n)` include/exclude backtracking search easily passes (`2^12 = 4096`).
- Even better, analyzing each bit position independently reveals an `O(n)` closed-form solution!

## D. Intuition
Consider any bit position `b`:
- If **no** element in `nums` has bit `b` set, then every subset has `0` at bit `b` in its XOR total.
- If **at least one** element `x` in `nums` has bit `b` set, we can pair up all `2^n` subsets into `2^(n-1)` pairs `(S, S ^ {x})` (one without `x`, one with `x`). In every pair, toggling `x` flips bit `b` of the XOR total, so **exactly one** subset in each pair has bit `b` set!
- Thus, every bit that appears in `OR(nums)` contributes `2^(n - 1) * (1 << b)` to the total sum, which simplifies to `(OR of all nums) * 2^(n - 1)`.

## E. Optimal Approach
1. Compute `allOr`, the bitwise OR of all elements in `nums`.
2. Return `allOr << (n - 1)` (which equals `allOr * 2^(n - 1)`).

**Alternative / Trade-offs:**
- **Include/Exclude Backtracking:** `dfs(i, currXor)` branches into `dfs(i + 1, currXor ^ nums[i]) + dfs(i + 1, currXor)`, returning `currXor` at `i == n`. Takes `O(2^n)` time and `O(n)` recursion stack. Great for practicing the subset recursion tree, whereas the bit-OR formula is `O(n)` time and `O(1)` space.

## F. C++ Solution
Computes the bitwise OR of all elements in `nums` and shifts left by `n - 1`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H03_sum_of_all_subset_xor_totals/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)` — single pass to compute the bitwise OR.
- **Auxiliary Space:** `O(1)`.
- **Total Space:** `O(n)` for the input vector (`O(1)` extra).

## H. Dry Run
`nums = [5, 1, 6]` (`n = 3`):
- `allOr = 5 | 1 | 6 = 0b101 | 0b001 | 0b110 = 0b111 = 7`.
- `7 << (3 - 1) = 7 << 2 = 28`.
- Check subsets: `[] (0), [5] (5), [1] (1), [6] (6), [5,1] (4), [5,6] (3), [1,6] (7), [5,1,6] (2)` -> `0+5+1+6+4+3+7+2 = 28`.

## I. Edge Cases
- **Single element `nums = [x]` (`n = 1`):** `allOr = x`, `x << 0 = x`. Subsets are `[] (0)` and `[x] (x)`, sum = `x`.
- **Duplicate elements `nums = [2, 2]`:** `allOr = 2`, `2 << 1 = 4`. Subsets: `[] (0), [2] (2), [2] (2), [2,2] (0)`, sum = `4`.

## J. Correctness Explanation
By linearity of expectation / bit decomposition, the sum of XOR totals over all `2^n` subsets `S` is:
`sum_S sum_b ((XOR(S) >> b) & 1) * 2^b = sum_b 2^b * count(S : bit b of XOR(S) is 1)`.
If bit `b` is `0` in all elements, `count = 0`. Otherwise, pick an element `x` with bit `b` set; the involution `S <-> S symmetric_diff {x}` partitions the `2^n` subsets into `2^(n-1)` pairs where exactly one subset in each pair has bit `b` equal to `1`. Hence `count = 2^(n-1)`, and summing `2^b * 2^(n-1)` over all set bits in `allOr` yields `allOr * 2^(n-1)`.

## K. Additional Learning Information
- **Key Takeaway:** Bitwise contributions across all subsets often collapse via symmetry/pairing arguments into `O(n)` formulas.
- **Pattern:** P81 · Subsets / P170 · AND / OR / XOR Basics.
- **Common Mistakes:** Using `<< n` instead of `<< (n - 1)`; forgetting `n == 1` shifts by `0`.
- **Interview Tips:** Present the `O(2^n)` include/exclude recursion first if asked for backtracking, then impress the interviewer by deriving the `O(n)` bit-OR optimization.
- **Related Concepts:** Subsets (H04), Bitwise XOR properties.
