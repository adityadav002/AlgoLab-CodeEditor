# M38 · Number of Digit One

## A. Problem Information
- **ID:** M38
- **Title:** Number of Digit One
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/number-of-digit-one/
- **Topic(s):** Dynamic Programming, Digit DP, Math
- **Pattern:** P166 · Digit DP
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Build digits left to right with state (position, tight, extra).
- **What You Learn (Hint/Learning):** Position-wise counting
- **Complexity:** O(digits*states)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an integer `n`, count the total number of digit `1` appearing in all non-negative integers $\le n$.
- **Input / Output:** `int n`; output is an `int`.
- **Constraints:** $0 \le n \le 10^9$.
- **Key Observations:**
  - Iterating from $1$ to $n$ would take $O(n \log n)$ time, which TLEs for $n = 10^9$.
  - Instead, we can count the contribution of each decimal digit position (`1`s, `10`s, `100`s, ...) independently in $O(\log_{10} n)$ time.

## D. Intuition
Consider any decimal place `factor = 10^k`. Split `n` around this position into three parts:
- `higher = n / (factor * 10)` (digits to the left)
- `cur = (n / factor) % 10` (the digit at this position)
- `lower = n % factor` (digits to the right)

How many numbers in `[0, n]` have a `1` at position `factor`?
- If `cur == 0`: the prefix `higher` cannot reach `1` at this position without exceeding `n`, so only prefixes `0 .. higher - 1` can have `1` here, each with `factor` choices for the lower digits → `higher * factor`.
- If `cur == 1`: prefixes `0 .. higher - 1` give `higher * factor`, plus prefix `higher` with `1` at this position allows lower digits `0 .. lower` → `higher * factor + (lower + 1)`.
- If `cur >= 2`: all prefixes `0 .. higher` can have `1` at this position with any of the `factor` lower combinations → `(higher + 1) * factor`.

## E. Optimal Approach
1. If `n <= 0`, return `0`.
2. Initialize `long long count = 0`.
3. Loop `long long factor = 1` while `factor <= n`, multiplying `factor *= 10` each step:
   - Compute `higher`, `cur`, `lower`.
   - Add the contribution to `count` according to `cur == 0`, `cur == 1`, or `cur >= 2`.
4. Return `static_cast<int>(count)`.

## F. C++ Solution
Uses $O(\log_{10} n)$ position-wise counting with `long long` for `factor` to prevent overflow.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M38_number_of_digit_one/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(\log_{10} n)$ — at most 10 iterations for $n \le 10^9$.
- **Auxiliary Space Complexity:** $O(1)$ — only scalar variables.
- **Total Space Complexity:** $O(1)$.

## H. Dry Run
Input: `n = 13`.
- `factor = 1`: `higher = 1`, `cur = 3`, `lower = 0`. Since `cur >= 2`: `count += (1 + 1) * 1 = 2` (from `1, 11`).
- `factor = 10`: `higher = 0`, `cur = 1`, `lower = 3`. Since `cur == 1`: `count += 0 * 10 + (3 + 1) = 4` (from `10, 11, 12, 13`).
- `factor = 100 > 13`: loop ends.

Result: `2 + 4 = 6`.

## I. Edge Cases
- `n = 0`: Returns `0`.
- `n = 10^9`: `factor * 10` reaches `10^10`, which overflows 32-bit `int` but is safe in `long long`.

## J. Correctness Explanation
**Invariant:** Total occurrences of digit `1` across all numbers in `[0, n]` equals the sum over all positions `k >= 0` of the number of integers in `[0, n]` whose $k$-th digit is `1`. The three cases (`cur == 0`, `cur == 1`, `cur >= 2`) partition all valid prefixes `0..higher` and lower suffixes `0..factor-1` without double-counting or omission.

## K. Additional Learning Information
- **Key Takeaway:** Position-wise counting solves digit-frequency problems up to $n = 10^{18}$ in $O(\log_{10} n)$ time and $O(1)$ space.
- **Pattern:** P166 · Digit DP (Position-wise Counting).
- **Common Mistakes:**
  - Using `int` for `factor`, causing signed integer overflow on `factor *= 10` when `n = 10^9`.
  - Off-by-one error `(lower + 1)` vs `lower` when `cur == 1` (forgetting `0` in `0..lower`).
- **Interview Tips:** Mention that general Digit DP `(pos, tight, ones_count)` also solves this in $O((\log_{10} n)^2)$ time, while position-wise counting optimizes it to $O(\log_{10} n)$ time and $O(1)$ space.
- **Related Concepts:** Digit Count in Range (LC 1067), Numbers At Most N Given Digit Set (LC 902).
