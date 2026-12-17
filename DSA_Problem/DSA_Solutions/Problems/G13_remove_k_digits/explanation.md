# G13 · Remove K Digits

## A. Problem Information
- **ID:** G13
- **Title:** Remove K Digits
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/remove-k-digits/
- **Topic(s):** String, Stack, Greedy, Monotonic Stack
- **Pattern:** P70 · Monotonic Stack (Secondary: P126 · Sorting-Based Greedy)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Keep a stack with monotone values; each element is pushed/popped once. Use a sentinel to flush leftovers.
- **What You Learn (Hint/Learning):** Greedy monotonic stack
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a string `num` representing a non-negative integer, and an integer `k`, return the smallest possible integer (as a string without leading zeros) after removing `k` digits from `num`.

**Constraints:**
- `1 <= k <= num.length <= 10^5`
- `num` consists of only digits.
- `num` does not have any leading zeros except for the zero itself.

**Key Observations:**
- All remaining numbers after removing `k` digits have the same length `n - k` (before stripping leading zeros).
- For two numbers of the same length, the one with the **smaller leftmost differing digit** is strictly smaller.
- Therefore, greedily making earlier digits as small as possible is always optimal.

## D. Intuition
Scan `num` from left to right and build the result in a string `st` (acting as a monotonic non-decreasing stack). Whenever the current digit `c` is strictly smaller than `st.back()` and we still have removals left (`k > 0`), removing `st.back()` and replacing it with `c` at an earlier position strictly decreases the number. If we finish scanning and still have `k > 0` (meaning the digits in `st` are already non-decreasing), removing the last `k` digits from the right is optimal.

## E. Optimal Approach
1. Initialize an empty `string st` (serves as a monotonic non-decreasing stack).
2. For each digit `c` in `num`:
   - While `k > 0 && !st.empty() && st.back() > c`:
     - Pop `st.back()` and decrement `k`.
   - Push `c` onto `st` only if `!st.empty() || c != '0'` (this skips leading zeros on the fly).
3. If `k > 0` after the loop, pop `min(k, st.size())` characters from the end of `st`.
4. Return `"0"` if `st` is empty, otherwise return `st`.

**Alternatives & Trade-offs:**
- Pushing `'0'` normally and stripping leading zeros at the end works identically; skipping leading zeros during the push keeps `st` minimal throughout.

## F. C++ Solution
Uses `std::string` as an in-place monotonic non-decreasing stack, handling leftover `k` and leading zeros in `O(n)` time.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G13_remove_k_digits/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)`, where `n = num.size()`. Each digit is pushed once and popped at most once.
- **Auxiliary Space:** `O(1)` extra space beyond the output string `st` (or `O(n)` including `st`).
- **Total Space:** `O(n)`.

## H. Dry Run
`num = "1432219"`, `k = 3`

- `'1'`: `st = "1"`
- `'4'`: `st = "14"`
- `'3'`: `'4' > '3'`, `k=3 -> 2`, pop `'4'`, push `'3'`. `st = "13"`
- `'2'`: `'3' > '2'`, `k=2 -> 1`, pop `'3'`, push `'2'`. `st = "12"`
- `'2'`: `'2' <= '2'`, push `'2'`. `st = "122"`
- `'1'`: `'2' > '1'`, `k=1 -> 0`, pop `'2'`, push `'1'`. `st = "121"`
- `'9'`: `k=0`, push `'9'`. `st = "1219"`
- End: `k = 0`, return `"1219"`.

## I. Edge Cases
- **Leading zeros created after removal:** `num = "10200"`, `k = 1` -> `'1'` is popped by `'0'`, `'0'` is skipped because `st` is empty, remaining `"200"` is returned.
- **All digits removed / only zeros remain:** `num = "10"`, `k = 2` -> `st` is empty, returns `"0"`.
- **Already non-decreasing digits:** `num = "12345"`, `k = 2` -> no pops in loop; trailing `2` digits popped at the end -> `"123"`.
- **`k == num.length`:** returns `"0"`.

## J. Correctness Explanation
**Greedy Exchange Argument:**
Suppose `st` has `d_1 <= d_2 <= ... <= d_m` and we see `c < d_m`. Any valid result that keeps `d_m` instead of replacing it with a smaller digit `c` at that position will be lexicographically (and numerically, since lengths match) larger than a result that removes `d_m` and places `c` earlier. Once no inversions (`st.back() > c`) remain or `k == 0`, the remaining sequence is non-decreasing, so removing the largest digits at the rightmost positions minimizes the remaining value.

## K. Additional Learning Information
- **Key Takeaway:** Minimizing a number by removing `k` digits is equivalent to finding the lexicographically smallest subsequence of length `n - k`, solved by a monotonic non-decreasing stack.
- **Pattern:** Greedy Monotonic Stack (`P70 · Monotonic Stack`).
- **Common Mistakes:**
  - Forgetting the post-loop `while (k > 0 && !st.empty())` when `num` is already sorted (e.g., `"112"`, `k = 1`).
  - Returning `""` instead of `"0"` when all non-zero digits are removed.
- **Interview Tips:** Explain *why* equal digits (`st.back() == c`) should NOT be popped (saving `k` for a potential strictly smaller digit later is always at least as good).
- **Related Concepts:** Create Maximum Number, Smallest Subsequence of Distinct Characters, Remove Duplicate Letters.
