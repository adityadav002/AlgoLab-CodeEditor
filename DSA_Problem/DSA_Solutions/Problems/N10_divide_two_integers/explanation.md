# Divide Two Integers

## A. Problem Information
- **ID:** N10
- **Title:** Divide Two Integers
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/divide-two-integers/
- **Topic(s):** N Bit Manipulation
- **Pattern:** P170 · AND / OR / XOR Basics (Primary), P40 · Binary Search (standard) (Secondary)
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Know the identities x&(x-1), x&-x, x^x=0; always parenthesise bit operations.
- **What You Learn (Hint/Learning):** Shift-subtract
- **Complexity:** O(1)-O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given two 32-bit signed integers `dividend` and `divisor`, divide `dividend` by `divisor` **without** using multiplication (`*`), division (`/`), or modulo (`%`) operators.

The integer division should truncate toward zero (discarding the fractional part). For example, `8.345` truncates to `8`, and `-2.7335` truncates to `-2`.

Return the quotient after dividing `dividend` by `divisor`. If the quotient is strictly greater than $2^{31} - 1$, return $2^{31} - 1$; if strictly less than $-2^{31}$, return $-2^{31}$.

**Constraints:**
- $-2^{31} \le \text{dividend}, \text{divisor} \le 2^{31} - 1$
- $\text{divisor} \ne 0$

## D. Intuition
Repeatedly subtracting `divisor` from `dividend` one by one takes $O(\text{dividend} / \text{divisor})$ time, which is up to $2^{31}$ steps and will Time Limit Exceed (TLE).

Instead of subtracting $1 \times \text{divisor}$ at a time, we can subtract large powers-of-two multiples: $2^k \times \text{divisor}$. Just like binary long division, any non-negative integer quotient $q$ can be uniquely written in binary:
$$q = \sum_{i=0}^{31} b_i 2^i, \quad b_i \in \{0, 1\}$$
Starting from the highest bit $i = 31$ down to $0$, if $2^i \times |divisor| \le |dividend_{rem}|$, then bit $i$ of the quotient is $1$, and we subtract $2^i \times |divisor|$ from $|dividend_{rem}|$.

## E. Optimal Approach
1. **Handle 32-bit Overflow:** The only case where 32-bit signed division overflows is `dividend == INT_MIN` ($-2^{31}$) and `divisor == -1`, because $2^{31}$ exceeds `INT_MAX` ($2^{31} - 1$). Return `INT_MAX` immediately.
2. **Determine Sign:** The result is negative if and only if `dividend` and `divisor` have opposite signs: `(dividend < 0) ^ (divisor < 0)`.
3. **Convert to Positive Magnitudes:** Convert both `dividend` and `divisor` to `long long` and take `llabs(...)` so `-2^31` can be represented positively without overflow.
4. **Shift-and-Subtract (Bits 31 down to 0):**
   - For `i = 31` down to `0`:
   - Check `(a >> i) >= b`. Checking `a >> i >= b` instead of `a >= (b << i)` guarantees that `b << i` never overflows `long long` even when `b` is large.
   - If true, add `1LL << i` to `quotient` and subtract `b << i` from `a`.
5. **Apply Sign & Return:** Negate `quotient` if `negative` is true and cast back to `int`.

**Trade-off:** Using `long long` is clean and standard. An alternative when strictly restricted to 32-bit integers is to negate both operands into negative `int`s (since $-2^{31}$ fits in `int`, whereas $+2^{31}$ does not).

## F. C++ Solution
The solution implements the 32-step shift-and-subtract binary long division using `long long` magnitudes and explicit overflow handling for `INT_MIN / -1`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/N10_divide_two_integers/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(1)$ — The loop always executes 32 iterations (`i` from `31` down to `0`), each performing $O(1)$ bitwise and arithmetic operations. (Equivalently $O(\log N)$ where $N = 2^{31}$ is the word size.)
- **Auxiliary Space Complexity:** $O(1)$ — Only a constant number of scalar variables are used.
- **Total Space Complexity:** $O(1)$.

## H. Dry Run
Suppose `dividend = 43`, `divisor = -8`:
1. Not `INT_MIN / -1`.
2. `negative = (43 < 0) ^ (-8 < 0) = false ^ true = true`.
3. `a = 43`, `b = 8`, `quotient = 0`.
4. Loop `i = 31` down to `0`:
   - For `i >= 3`: `43 >> 3 = 5 < 8` -> skip.
   - `i = 2`: `43 >> 2 = 10 >= 8` -> `quotient += 4` (`4`), `a -= (8 << 2)` (`43 - 32 = 11`).
   - `i = 1`: `11 >> 1 = 5 < 8` -> skip.
   - `i = 0`: `11 >> 0 = 11 >= 8` -> `quotient += 1` (`5`), `a -= (8 << 0)` (`11 - 8 = 3`).
5. `negative` is `true`, so `result = -5`. Return `-5`.

## I. Edge Cases
- `dividend = INT_MIN, divisor = -1`: Returns `INT_MAX` (avoids overflow).
- `dividend = INT_MIN, divisor = 1`: Returns `INT_MIN` (`quotient = 2^31`, negated to `-2^31`).
- `dividend = 0, divisor = 5`: `a = 0`, no bit matches, returns `0`.
- `abs(dividend) < abs(divisor)`: `quotient = 0`, returns `0`.
- `divisor = INT_MIN`: `(a >> i) >= b` is only true for `i = 0` when `a == 2^31` (`dividend = INT_MIN`), returning `1`.

## J. Correctness Explanation
**Invariant:** Before processing bit `i`, `a` equals $|dividend| - quotient \times |divisor|$, and all bits $> i$ of the true quotient have already been determined, with $0 \le a < 2^{i+1} |divisor|$.

At step `i`, $(a \gg i) \ge b \iff \lfloor a / 2^i \rfloor \ge b \iff a \ge b \cdot 2^i$. Since $a < 2^{i+1} b$, subtracting $b \cdot 2^i$ when $a \ge b \cdot 2^i$ ensures the new remainder satisfies $0 \le a' < b \cdot 2^i$, preserving the invariant for $i - 1$. After $i = 0$, $0 \le a < b$ and $|dividend| = quotient \cdot b + a$, which is the exact truncated quotient.

## K. Additional Learning Information
- **Key Takeaway:** Bitwise shift-subtract computes integer division in $O(\text{word\_size})$ steps without `*`, `/`, or `%`.
- **Pattern:** Binary representation / Shift-and-subtract.
- **Common Mistakes:**
  - Forgetting `INT_MIN / -1` overflow.
  - Computing `b << i` before checking `(a >> i) >= b`, which can cause signed shift overflow.
  - Calling `abs(INT_MIN)` on a 32-bit `int` (undefined behavior).
- **Interview Tips:** Mention both the `long long` approach and how to do it in pure 32-bit signed integers (working in the negative domain) if the interviewer forbids 64-bit types.
- **Related Concepts:** Binary exponentiation, bit-by-bit construction, two's complement arithmetic.
