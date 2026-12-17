# O12 · Super Pow

## A. Problem Information
- **ID:** O12
- **Title:** Super Pow
- **Platform:** LeetCode (Problem 372)
- **URL:** https://leetcode.com/problems/super-pow/
- **Topic(s):** Math and Number Theory
- **Pattern:** P183 · Modular Arithmetic (Secondary: P184 · Fast Exponentiation)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Apply mod at every step; fix negatives; division needs a modular inverse (Fermat for prime mod).
- **What You Learn (Hint / Learning):** Modular pow chains
- **Complexity:** O(1)-O(log m)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a positive integer `a` (`1 <= a <= 2^31 - 1`) and an extremely large positive integer represented as an array of digits `b` (`1 <= b.length <= 2000`, `0 <= b[i] <= 9`, no leading zeros), compute:
$$a^b \bmod 1337$$

### Key Observations
- `b` can have up to 2000 digits, so it cannot fit in any standard integer type (`long long` holds at most ~19 digits).
- `1337 = 7 * 191` is **not prime** (though Euler's totient $\phi(1337) = 6 \times 190 = 1140$ exists when $\gcd(a, 1337) = 1$, we do not even need totient reduction if we process `b` digit by digit).
- Using properties of exponents:
  $$a^{10k + d} \equiv (a^k)^{10} \cdot a^d \pmod{1337}$$

---

## D. Intuition
Suppose `b = [1, 2, 3]`, representing `123`. We can build the power left-to-right just like Horner's method:
- Start with `result = a^0 = 1`.
- Digit `1`: `result = (result^10 * a^1) % 1337 = a^1 % 1337`.
- Digit `2`: `result = (result^10 * a^2) % 1337 = a^12 % 1337`.
- Digit `3`: `result = (result^10 * a^3) % 1337 = a^123 % 1337`.

Each step only raises numbers to exponents in `[0, 10]` modulo `1337`, which takes at most 4 squarings and never overflows 32-bit `int` (`1336 * 1336 = 1,784,896 < INT_MAX`).

---

## E. Optimal Approach
1. Define helper `modPow(base, exp)`:
   - Reduce `base %= 1337` immediately so `base * base` cannot overflow `int` (even when `a = 2^31 - 1`).
   - Use binary exponentiation modulo `1337`.
2. Initialize `result = 1`.
3. For each `digit` in `b` from left to right:
   - `result = (modPow(result, 10) * modPow(a, digit)) % 1337`.
4. Return `result`.

### Alternatives / Trade-offs
- **Euler's Totient Theorem:** Since `1337 = 7 * 191`, we could reduce `b` modulo `1140` if `gcd(a, 1337) == 1` (or handle CRT mod `7` and mod `191` separately). While $O(|b|)$ as well, the Horner-style modular pow chain is simpler, requires no case split when $\gcd(a, 1337) \ne 1$, and works for any modulus.

---

## F. C++ Solution
Uses Horner-style digit-by-digit modular exponentiation modulo `1337`, reducing `base %= 1337` before squaring to prevent overflow.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O12_super_pow/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(|b|)$ — for each of the $|b|$ digits, `modPow(..., 10)` and `modPow(a, digit)` each perform at most $\lceil \log_2 10 \rceil = 4$ iterations ($O(1)$ per digit).
- **Auxiliary Space Complexity:** $O(1)$ — iterative `modPow`, no recursion or extra arrays.
- **Total Space Complexity:** $O(|b|)$ including input `b`, $O(1)$ auxiliary.

---

## H. Dry Run
Let `a = 2`, `b = [1, 0]` (`2^10 = 1024`):
- Initial `result = 1`.
- Digit `1`: `modPow(1, 10) = 1`, `modPow(2, 1) = 2` -> `result = (1 * 2) % 1337 = 2`.
- Digit `0`: `modPow(2, 10) = 1024`, `modPow(2, 0) = 1` -> `result = (1024 * 1) % 1337 = 1024`.
- Returns `1024`.

---

## I. Edge Cases
- `a = 1`: `modPow(1, digit) = 1`, returns `1`.
- `a = 2^31 - 1`: `base %= 1337` before any multiplication prevents `int` overflow.
- `b = [0]`: `result = (1^10 * a^0) % 1337 = 1`.
- `a` is a multiple of `1337`: `base %= 1337 == 0`, returns `0` (for `b > 0`).

---

## J. Correctness Explanation
**Invariant:** After processing prefix `b[0..i]`, `result` equals $a^{B_i} \bmod 1337$, where $B_i$ is the integer formed by digits `b[0..i]`.
- Base case (before loop): $B_{-1} = 0$, `result = 1 = a^0 mod 1337`.
- Inductive step: $B_i = 10 \cdot B_{i-1} + b[i]$. By modular arithmetic:
  $$a^{B_i} = (a^{B_{i-1}})^{10} \cdot a^{b[i]} \equiv \text{result}^{10} \cdot a^{b[i]} \pmod{1337}$$
Thus after all digits are processed, `result` equals $a^b \bmod 1337$.

---

## K. Additional Learning Information
- **Key Takeaway:** When the exponent is given as a huge digit array, combine Horner's rule (`B = 10 * B + d`) with exponent laws (`a^(10k + d) = (a^k)^10 * a^d`).
- **Pattern:** P183 · Modular Arithmetic, P184 · Fast Exponentiation.
- **Common Mistakes:** Assuming `1337` is prime and applying Fermat's Little Theorem `b mod 1336` (which is wrong because `1337 = 7 * 191` is composite!), or forgetting `base %= 1337` before `base * base`.
- **Interview Tips:** Point out why `base %= MOD` must happen before squaring and note that `1337` is composite (`7 * 191`), making the digit-by-digit approach cleaner than Euler's theorem.
- **Related Concepts:** Modular Exponentiation, Chinese Remainder Theorem, Euler's Totient Theorem.
