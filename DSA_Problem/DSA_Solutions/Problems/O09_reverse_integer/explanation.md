# O09 · Reverse Integer

## A. Problem Information
- **ID:** O09
- **Title:** Reverse Integer
- **Platform:** LeetCode (Problem 7)
- **URL:** https://leetcode.com/problems/reverse-integer/
- **Topic(s):** Math and Number Theory
- **Pattern:** P188 · Mathematical Observations
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Look for invariants, digit/carry patterns or factor counts before coding.
- **What You Learn (Hint / Learning):** Overflow checks
- **Complexity:** varies
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a signed 32-bit integer `x` (`-2^31 <= x <= 2^31 - 1`), return `x` with its digits reversed. If reversing `x` causes the value to go outside the signed 32-bit integer range `[-2^31, 2^31 - 1]`, return `0`.

**Constraint note:** Assume the environment does not allow you to store 64-bit integers (signed or unsigned).

### Key Observations
- In C++, `% 10` and `/ 10` truncate toward zero for negative numbers: e.g., `-123 % 10 == -3` and `-123 / 10 == -12`.
- `INT_MAX = 2147483647` (last digit `7`), `INT_MIN = -2147483648` (last digit `-8`).
- We must check for overflow **before** computing `rev * 10 + digit`.

---

## D. Intuition
To reverse `x` digit-by-digit without 64-bit types, we pop the last digit `digit = x % 10`, shrink `x /= 10`, and push `digit` onto `rev` via `rev = rev * 10 + digit`.
Before executing `rev * 10 + digit`:
- Positive overflow occurs iff `rev > INT_MAX / 10`, or `rev == INT_MAX / 10` and `digit > 7` (`INT_MAX % 10`).
- Negative overflow occurs iff `rev < INT_MIN / 10`, or `rev == INT_MIN / 10` and `digit < -8` (`INT_MIN % 10`).

---

## E. Optimal Approach
1. Initialize `rev = 0`.
2. While `x != 0`:
   - Extract `digit = x % 10` and update `x /= 10`.
   - Check positive overflow: `rev > INT_MAX / 10 || (rev == INT_MAX / 10 && digit > 7)` -> return `0`.
   - Check negative overflow: `rev < INT_MIN / 10 || (rev == INT_MIN / 10 && digit < -8)` -> return `0`.
   - Update `rev = rev * 10 + digit`.
3. Return `rev`.

### Alternatives / Trade-offs
- **String conversion:** Convert to string, reverse, compare lexicographically with `"2147483647"` / `"2147483648"`. Uses $O(\log_{10} |x|)$ extra space, whereas arithmetic extraction uses $O(1)$ space.
- **64-bit `long long`:** Prohibited by the problem's 32-bit-only assumption.

---

## F. C++ Solution
Uses 32-bit `int` only, checking `INT_MAX / 10` and `INT_MIN / 10` boundaries prior to each multiply-add step.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O09_reverse_integer/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(\log_{10} |x|)$ — at most 10 iterations for a 32-bit integer (effectively $O(1)$).
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(1)$.

---

## H. Dry Run
- **Example 1 (`x = -123`):**
  - Iter 1: `digit = -3`, `x = -12`, `rev = -3`.
  - Iter 2: `digit = -2`, `x = -1`, `rev = -32`.
  - Iter 3: `digit = -1`, `x = 0`, `rev = -321`.
  - Returns `-321`.
- **Example 2 (`x = 1534236469`):**
  - After 9 digits, `rev = 964632435 > INT_MAX / 10 (214748364)` -> immediately returns `0` before overflow.

---

## I. Edge Cases
- `x = 0`: Loop doesn't run, returns `0`.
- `x = 120`: Trailing zeros become leading zeros and are dropped, returns `21`.
- `x = INT_MIN (-2147483648)`: Safe because we never negate `x` (which would overflow); `-8` is extracted first, and at the last digit `rev = -846384741 < INT_MIN / 10`, returning `0`.
- `x = 1463847412`: Reverses to `2147483641 <= INT_MAX` -> valid, returns `2147483641`.

---

## J. Correctness Explanation
At each step, `rev` holds the reversal of the digits processed so far. Because `rev * 10 + digit` is strictly within `[INT_MIN, INT_MAX]` if and only if:
- `rev < INT_MAX / 10` (or `==` with `digit <= INT_MAX % 10`), and
- `rev > INT_MIN / 10` (or `==` with `digit >= INT_MIN % 10`),
the guard prevents undefined signed integer overflow in C++ and returns `0` whenever the reversed value would exceed 32-bit bounds.

---

## K. Additional Learning Information
- **Key Takeaway:** Always perform overflow checks **before** the arithmetic operation that could cause signed overflow (which is UB in C++), not after.
- **Pattern:** P188 · Mathematical Observations.
- **Common Mistakes:** Negating `x` when `x == INT_MIN` (causes UB), or using `long long` when the problem forbids 64-bit integers.
- **Interview Tips:** Explicitly mention that signed integer overflow is undefined behavior in C++ and show how `INT_MAX / 10` and `INT_MAX % 10` avoid it.
- **Related Concepts:** String to Integer (atoi) (LC 8), Palindrome Number (LC 9).
