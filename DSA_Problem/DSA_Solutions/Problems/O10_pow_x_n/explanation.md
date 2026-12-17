# O10 · Pow(x, n)

## A. Problem Information
- **ID:** O10
- **Title:** Pow(x, n)
- **Platform:** LeetCode (Problem 50)
- **URL:** https://leetcode.com/problems/powx-n/
- **Topic(s):** Math and Number Theory, Recursion
- **Pattern:** P184 · Fast Exponentiation (Secondary: P80 · Basic Recursion)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Square-and-halve. Handle negative exponents and INT_MIN.
- **What You Learn (Hint / Learning):** Fast exponentiation
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Implement `pow(x, n)`, which calculates `x` raised to the power `n` ($x^n$).
- `-100.0 < x < 100.0`
- `-2^31 <= n <= 2^31 - 1`
- `n` is an integer.
- Either `x` is not zero or `n > 0`.
- `-10^4 <= x^n <= 10^4`.

### Key Observations
- Naive multiplication takes $O(|n|)$ steps, which times out for $|n| = 2^{31}$.
- `n = INT_MIN = -2147483648`: negating `n` directly in 32-bit `int` overflows (`-INT_MIN` cannot be represented as a 32-bit signed `int`). Promoting `n` to `long long` avoids this.

---

## D. Intuition
Using **binary exponentiation (exponentiation by squaring)**:
- $x^n = (x^2)^{n/2}$ if $n$ is even.
- $x^n = x \cdot (x^2)^{(n-1)/2}$ if $n$ is odd.
And if $n < 0$, $x^n = (1/x)^{-n}$.

This halves the exponent at each step, reducing the number of multiplications from $|n|$ to $\lfloor \log_2 |n| \rfloor + 1$.

---

## E. Optimal Approach
1. Store `long long exp = n;` to safely handle `n == INT_MIN`.
2. If `exp < 0`, set `x = 1.0 / x` and `exp = -exp`.
3. Initialize `result = 1.0`.
4. Loop while `exp > 0`:
   - If `exp` is odd (`exp & 1`), multiply `result *= x`.
   - Square the base: `x *= x`.
   - Halve the exponent: `exp >>= 1`.
5. Return `result`.

### Alternatives / Trade-offs
- **Recursive binary exponentiation:** Equally $O(\log |n|)$ time, but uses $O(\log |n|)$ call-stack space instead of $O(1)$ iterative space.

---

## F. C++ Solution
Iterative binary exponentiation using `long long` for the exponent to handle `INT_MIN` cleanly in $O(1)$ space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O10_pow_x_n/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(\log |n|)$ — `exp` is right-shifted by 1 bit in every iteration (at most 32 iterations).
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(1)$.

---

## H. Dry Run
- **Example (`x = 2.0, n = 10`):**
  - `exp = 10` (even): `x = 4.0`, `exp = 5`, `result = 1.0`
  - `exp = 5` (odd): `result = 4.0`, `x = 16.0`, `exp = 2`
  - `exp = 2` (even): `x = 256.0`, `exp = 1`, `result = 4.0`
  - `exp = 1` (odd): `result = 4.0 * 256.0 = 1024.0`, `x = 65536.0`, `exp = 0`
  - Returns `1024.0`.
- **Example (`x = 2.0, n = -2`):**
  - `exp = -2 < 0` -> `x = 0.5`, `exp = 2`.
  - Iter 1 (`exp = 2`): `x = 0.25`, `exp = 1`.
  - Iter 2 (`exp = 1`): `result = 0.25`, `exp = 0`.
  - Returns `0.25`.

---

## I. Edge Cases
- `n = 0`: Loop doesn't execute, returns `1.0` (including `0^0 = 1` by problem convention).
- `n = INT_MIN (-2147483648)`: `long long exp = n; exp = -exp;` becomes `2147483648` without overflow.
- `x = 1.0` or `x = -1.0` with large `n`: Works in $\le 32$ steps.

---

## J. Correctness Explanation
**Loop Invariant:** Before each iteration, the desired answer equals $\text{result} \cdot x^{\text{exp}}$.
- Initially: `1.0 * x^exp = x^exp`.
- When `exp` is odd (`exp = 2k + 1`): `(result * x) * (x^2)^k = result * x^(2k + 1) = result * x^exp`.
- When `exp` is even (`exp = 2k`): `result * (x^2)^k = result * x^(2k) = result * x^exp`.
- When `exp` reaches `0`, the desired answer is `result * x^0 = result`.

---

## K. Additional Learning Information
- **Key Takeaway:** Always promote `int n` to `long long` before negating when `n` can be `INT_MIN`.
- **Pattern:** P184 · Fast Exponentiation.
- **Common Mistakes:** Writing `n = -n` on a 32-bit `int` (UB when `n == INT_MIN`), or using recursion when $O(1)$ space is trivial.
- **Interview Tips:** State the loop invariant `result * x^exp = const` to prove correctness cleanly.
- **Related Concepts:** Modular Exponentiation (LC 372 Super Pow), Matrix Exponentiation for $O(\log n)$ linear recurrences.
