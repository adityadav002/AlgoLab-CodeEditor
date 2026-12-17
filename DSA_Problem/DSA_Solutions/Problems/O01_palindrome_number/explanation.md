# Palindrome Number

## A. Problem Information
- **ID:** O01
- **Title:** Palindrome Number
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/palindrome-number/
- **Topic(s):** O Math and Number Theory
- **Pattern:** P188 · Mathematical Observations
- **Difficulty:** Easy (Level: Foundation)

## B. Original Information from Excel
- **Approach:** Look for invariants, digit/carry patterns or factor counts before coding.
- **What You Learn (Hint/Learning):** Digit reversal
- **Complexity:** varies
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer `x`, return `true` if `x` is a palindrome (reads the same forward and backward), and `false` otherwise.

**Constraints:**
- $-2^{31} \le x \le 2^{31} - 1$

**Follow-up:** Could you solve it without converting the integer to a string?

## D. Intuition
Converting `x` to a string uses $O(\log_{10} x)$ extra space. Reversing the *entire* integer can overflow a 32-bit signed `int` (e.g., `2147483647` reversed).

The key observation is that we only need to reverse the **second half** of the digits! As we pop digits from the end of `x` and push them onto `reversedHalf`, we stop as soon as `x <= reversedHalf`. At that point, `reversedHalf` has at least as many digits as `x`, so it can never overflow, and we just compare `x` with `reversedHalf` (even length) or `reversedHalf / 10` (odd length).

## E. Optimal Approach
1. Reject immediate non-palindromes:
   - Any negative number (`x < 0`) cannot be a palindrome because of the `-` sign.
   - Any non-zero number ending in `0` (`x % 10 == 0 && x != 0`) cannot be a palindrome because a non-zero integer cannot start with `0`.
2. Reverse the second half:
   - Initialize `reversedHalf = 0`.
   - While `x > reversedHalf`:
     - `reversedHalf = reversedHalf * 10 + x % 10`
     - `x /= 10`
3. Return `x == reversedHalf || x == reversedHalf / 10`.

## F. C++ Solution
Reverses only the lower half of the digits in-place using arithmetic, avoiding both string conversion and 32-bit integer overflow.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O01_palindrome_number/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(\log_{10} x)$ — In each iteration we divide `x` by `10`, running for roughly half the number of digits in `x` (at most 5 iterations for a 32-bit `int`).
- **Auxiliary Space Complexity:** $O(1)$ — Only scalar integer variables are used.
- **Total Space Complexity:** $O(1)$.

## H. Dry Run
1. `x = 1221` (even digits):
   - Iter 1: `reversedHalf = 1`, `x = 122`
   - Iter 2: `reversedHalf = 12`, `x = 12`
   - Loop ends (`12 > 12` is false). `x == reversedHalf` (`12 == 12`) -> `true`.
2. `x = 12321` (odd digits):
   - Iter 1: `reversedHalf = 1`, `x = 1232`
   - Iter 2: `reversedHalf = 12`, `x = 123`
   - Iter 3: `reversedHalf = 123`, `x = 12`
   - Loop ends (`12 > 123` is false). `x == reversedHalf / 10` (`12 == 123 / 10`) -> `true`.

## I. Edge Cases
- `x = 0`: Passes the initial check (`x != 0` is false), loop doesn't run, `0 == 0` -> `true`.
- `x < 0` (e.g., `-121`): Returns `false` immediately.
- `x = 10`, `x = 100`: Caught by `x % 10 == 0 && x != 0`, returns `false` (important because otherwise `10` would become `x = 1, reversedHalf = 0` or `x = 0, reversedHalf = 1` -> `0 == 1/10` would wrongly give `true`!).
- `x = INT_MAX` (`2147483647`): Reverses at most 5 digits (`74638`), no overflow, returns `false`.

## J. Correctness Explanation
Because `x != 0` and `x % 10 != 0`, the reversed half cannot have leading zeros. At termination, `x <= reversedHalf`, meaning `reversedHalf` has either the same number of digits as the remaining `x` (when the original length was even) or one more digit (when the original length was odd, holding the middle digit as its least significant digit). Comparing `x == reversedHalf` or `x == reversedHalf / 10` checks exact digit-by-digit symmetry.

## K. Additional Learning Information
- **Key Takeaway:** Reversing half the number solves integer palindrome checking in $O(1)$ space without overflow.
- **Pattern:** Digit manipulation / Half-reversal.
- **Common Mistakes:**
  - Forgetting `x % 10 == 0 && x != 0`, which causes `10` to evaluate `0 == 1 / 10` (`true`)!
  - Reversing the full integer in `int`, causing signed overflow on inputs like `2147483647`.
- **Interview Tips:** Always explain *why* `x % 10 == 0 && x != 0` is necessary for correctness of the half-reversal loop.
- **Related Concepts:** Reverse Integer (LC 7), Valid Palindrome (LC 125).
