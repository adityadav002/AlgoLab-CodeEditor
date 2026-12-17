# N08 · Sum of Two Integers

## A. Problem Information
- **Problem ID:** N08 (Num ID: 299)
- **Title:** Sum of Two Integers
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/sum-of-two-integers/
- **Topic(s):** Bit Manipulation, Math
- **Pattern:** P170 · AND / OR / XOR Basics
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Know the identities x&(x-1), x&-x, x^x=0; always parenthesise bit operations.`
- **Hint / What You Learn:** `XOR + carry`
- **Complexity:** `O(1)-O(log n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given two integers `a` and `b`, return the sum of the two integers **without** using the operators `+` and `-`.
- **Input:** `int a, int b` ($-1000 \le a, b \le 1000$).
- **Output:** `int` — `a + b`.
- **Key Observations:**
  1. Binary addition without carry is bitwise XOR (`a ^ b`).
  2. The carry bits generated at each position are `(a & b) << 1`.
  3. In C++, left-shifting a negative signed `int` is undefined behavior, so the shift should be performed on `uint32_t`.

---

## D. Intuition
In hardware half-adders/full-adders, adding two bits produces a **sum** (`a ^ b`) and a **carry** (`a & b` shifted left by 1). Adding `a` and `b` is equivalent to adding `(a ^ b)` and `((a & b) << 1)`. Each iteration pushes the carries one position to the left until no carries remain (`b == 0`).

---

## E. Optimal Approach
1. Loop while `b != 0`:
   - Compute `uint32_t carry = static_cast<uint32_t>(a & b) << 1;`
   - Update `a = a ^ b;` (sum without carry)
   - Update `b = static_cast<int>(carry);` (new carry to add)
2. Return `a`.

---

## F. C++ Solution
Iterative bitwise adder using `uint32_t` for the left-shifted carry to prevent signed overflow UB on negative numbers.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/N08_sum_of_two_integers/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(1)$ (at most 32 iterations for 32-bit integers, since the lowest set bit of `b` strictly increases by at least 1 each step).
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(1)$.

---

## H. Dry Run
Suppose `a = 5` (`0101_2`), `b = 3` (`0011_2`):
1. `carry = (0101 & 0011) << 1 = 0001 << 1 = 0010_2` (2); `a = 0101 ^ 0011 = 0110_2` (6); `b = 2`.
2. `carry = (0110 & 0010) << 1 = 0010 << 1 = 0100_2` (4); `a = 0110 ^ 0010 = 0100_2` (4); `b = 4`.
3. `carry = (0100 & 0100) << 1 = 0100 << 1 = 1000_2` (8); `a = 0100 ^ 0100 = 0000_2` (0); `b = 8`.
4. `carry = (0000 & 1000) << 1 = 0`; `a = 0000 ^ 1000 = 1000_2` (8); `b = 0`.
Loop ends (`b == 0`). Returns `8`.

---

## I. Edge Cases
- **`a = 0` or `b = 0`:** Returns the other number immediately.
- **Negative numbers (e.g., `a = -2, b = 3` or `a = -5, b = -7`):** Two's complement arithmetic works identically; casting `(a & b)` to `uint32_t` before `<< 1` ensures the 32-bit carry wraps cleanly without signed shift UB.

---

## J. Correctness Explanation
1. **Invariant:** At the start of every iteration, `a + b` (mod $2^{32}$) equals the original sum `a_0 + b_0`. This holds because for any 32-bit integers, $a + b = (a \oplus b) + 2 \cdot (a \ \& \ b) \pmod{2^{32}}$.
2. **Termination:** In each step, `carry` is shifted left by 1, so the number of trailing zeros in `b` strictly increases by at least 1. After at most 32 iterations, `b` becomes `0`, at which point `a` equals `a + 0 = a_0 + b_0`.

---

## K. Additional Learning Information
- **Key Takeaway:** Addition = XOR (sum without carry) + shifted AND (carry), repeated until carry is 0.
- **Pattern:** `P170 · AND / OR / XOR Basics`.
- **Common Mistakes:**
  - Writing `(a & b) << 1` directly on signed `int` (triggers UndefinedBehaviorSanitizer in C++ when negative numbers carry out of bit 31).
- **Interview Tips:** Explain the half-adder analogy and why `uint32_t` is needed for the shift in C++.
- **Related Concepts:** Bitwise subtraction (`getSum(a, getSum(~b, 1))`), Binary Addition.
