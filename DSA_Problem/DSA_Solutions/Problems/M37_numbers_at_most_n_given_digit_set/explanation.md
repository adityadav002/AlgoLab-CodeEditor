# M37 · Numbers At Most N Given Digit Set

## A. Problem Information
- **ID:** M37
- **Title:** Numbers At Most N Given Digit Set
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/numbers-at-most-n-given-digit-set/
- **Topic(s):** Dynamic Programming, Digit DP, Math
- **Pattern:** P166 · Digit DP
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Build digits left to right with state (position, tight, extra).
- **What You Learn (Hint/Learning):** Tight-bound counting
- **Complexity:** O(digits*states)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an array of sorted unique non-zero digits `digits` (`"1"` to `"9"`) and an integer `n`, return the number of positive integers that can be generated using only digits from `digits` (with repetition) that are $\le n$.
- **Input / Output:** `vector<string>& digits` (size $D \le 9$) and `int n`; output is an `int`.
- **Constraints:** $1 \le D \le 9$; `digits[i]` is a string of length 1 from `'1'` to `'9'`, sorted in non-decreasing order with no duplicates; $1 \le n \le 10^9$.
- **Key Observations:**
  - Every number with strictly fewer digits than `n` (length $1 \dots L-1$) is automatically $< n$, and there are $D^{\text{len}}$ such numbers for each length.
  - For numbers of exact length $L$, we walk left-to-right along the digits of `n` tracking the tight bound.

## D. Intuition
Any valid positive integer $\le n$ either:
1. Has length $\text{len} < L$: every position can independently take any of the $D$ digits, contributing $\sum_{\text{len}=1}^{L-1} D^{\text{len}}$.
2. Has length $L$: at the first position `i` where it differs from `n`, it must choose a digit $d \in \text{digits}$ strictly smaller than `s[i]`, after which all $L - 1 - i$ remaining positions are unconstrained ($D^{L - 1 - i}$ choices). If `s[i]` itself is in `digits`, we continue to `i + 1` along the tight prefix. If we match all $L$ digits, `n` itself is counted (`+1`).

## E. Optimal Approach
1. Convert `n` to string `s` of length `L`, and let `D = digits.size()`.
2. Precompute `powD[k] = D^k` for $0 \le k \le L$.
3. Add $\sum_{\text{len}=1}^{L-1} \text{powD}[\text{len}]$ to `ans`.
4. Loop `i` from `0` to `L - 1`:
   - Count `lessCount` = number of `d` in `digits` with `d[0] < s[i]`, and check `hasTarget` (`d[0] == s[i]`).
   - Add `lessCount * powD[L - 1 - i]` to `ans`.
   - If `!hasTarget`, return `ans` immediately.
5. Return `ans + 1`.

## F. C++ Solution
Uses iterative tight-bound Digit DP with precomputed powers of `D`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M37_numbers_at_most_n_given_digit_set/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(L \cdot D)$ where $L = \lfloor \log_{10} n \rfloor + 1 \le 10$ and $D \le 9$ (at most ~90 operations).
- **Auxiliary Space Complexity:** $O(L)$ for string `s` and `powD`.
- **Total Space Complexity:** $O(L + D)$.

## H. Dry Run
Input: `digits = ["1", "3", "5", "7"]`, `n = 100` (`s = "100"`, $L = 3, D = 4$).
- `powD = [1, 4, 16, 64]`.
- Shorter lengths: `ans = powD[1] + powD[2] = 4 + 16 = 20`.
- `i = 0`, `target = '1'`: `lessCount = 0`, `hasTarget = true`. `ans += 0`.
- `i = 1`, `target = '0'`: `lessCount = 0`, `hasTarget = false`. Returns `20`.

## I. Edge Cases
- Single-digit `n` (e.g., `n = 5`): Shorter-length loop runs 0 times; only `i = 0` runs.
- `n` contains `'0'` (e.g., `n = 100`): Since `digits` only has `'1'..'9'`, `hasTarget` becomes `false` at `'0'` and stops cleanly.
- `n` itself is formable (e.g., `digits = ["1","3"]`, `n = 31`): Loop finishes and returns `ans + 1`.

## J. Correctness Explanation
**Invariant:** Before iteration `i`, `ans` equals the count of all valid numbers $\le n$ of length $< L$ plus all valid numbers of length $L$ that first drop below `s` at some index $< i$. At index `i`, we add all valid numbers whose prefix `0..i-1` equals `s[0..i-1]` and whose $i$-th digit is $< s[i]$. If `s[i]` is absent from `digits`, no valid number can match `s[0..i]`, so we terminate. Otherwise, we proceed to `i + 1`, and finishing the loop means `n` itself is valid (`+1`).

## K. Additional Learning Information
- **Key Takeaway:** When the only constraint on digits is the tight bound `<= n` (and no leading-zero complexity because `digits` excludes `'0'`), Digit DP simplifies to a clean $O(L \cdot D)$ left-to-right loop.
- **Pattern:** P166 · Digit DP.
- **Common Mistakes:**
  - Forgetting `+ 1` when all digits of `n` are present in `digits`.
  - Using `int` for `powD` when `D = 9, L = 10` (`9^{10}` overflows 32-bit `int`!). Using `long long` prevents this.
- **Interview Tips:** Point out how this is a special case of general memoized Digit DP `(pos, tight, started)` where `started` is handled by summing shorter lengths upfront.
- **Related Concepts:** Count Numbers with Unique Digits (LC 357), Number of Digit One (LC 233).
