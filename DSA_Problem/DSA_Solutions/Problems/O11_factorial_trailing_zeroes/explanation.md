# O11 · Factorial Trailing Zeroes

## A. Problem Information
- **ID:** O11
- **Title:** Factorial Trailing Zeroes
- **Platform:** LeetCode (Problem 172)
- **URL:** https://leetcode.com/problems/factorial-trailing-zeroes/
- **Topic(s):** Math and Number Theory
- **Pattern:** P188 · Mathematical Observations
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Look for invariants, digit/carry patterns or factor counts before coding.
- **What You Learn (Hint / Learning):** Count factors of 5
- **Complexity:** varies
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer `n` (`0 <= n <= 10^4`), return the number of trailing zeroes in `n!`.

### Key Observations
- Each trailing zero in base 10 comes from a factor of `10 = 2 * 5` in the prime factorization of `n!`.
- In `n! = 1 * 2 * 3 * ... * n`, factors of `2` are far more abundant than factors of `5` (every 2nd number is divisible by 2, while only every 5th is divisible by 5).
- Therefore, the number of trailing zeroes equals the exponent of `5` in `n!`, denoted $\nu_5(n!)$.

---

## D. Intuition
By **Legendre's Formula**, the exponent of a prime $p$ in $n!$ is:
$$\nu_p(n!) = \sum_{k=1}^{\infty} \left\lfloor \frac{n}{p^k} \right\rfloor$$
For $p = 5$:
- $\lfloor n / 5 \rfloor$ counts numbers $\le n$ with at least one factor of `5`.
- $\lfloor n / 25 \rfloor$ adds an extra count for numbers divisible by `25 = 5^2`.
- $\lfloor n / 125 \rfloor$ adds an extra count for `125 = 5^3`, and so on.

Instead of multiplying `5 * 5 * ...` (which could overflow for huge `n`), we repeatedly divide `n` by `5` and add `n` to our running sum.

---

## E. Optimal Approach
1. Initialize `zeros = 0`.
2. While `n >= 5`:
   - `n /= 5`
   - `zeros += n`
3. Return `zeros`.

### Alternatives / Trade-offs
- **Multiplying powers of 5 (`for (int p = 5; p <= n; p *= 5)`):** Risks integer overflow if `n` were near `INT_MAX`; dividing `n` by `5` each iteration avoids overflow completely.

---

## F. C++ Solution
Repeatedly divides `n` by `5` and accumulates the quotients in $O(\log_5 n)$ time.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O11_factorial_trailing_zeroes/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(\log_5 n)$ — `n` is divided by `5` each iteration.
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(1)$.

---

## H. Dry Run
- **Example (`n = 30`):**
  - Iter 1: `n = 30 / 5 = 6`, `zeros = 6`
  - Iter 2: `n = 6 / 5 = 1`, `zeros = 6 + 1 = 7`
  - `n < 5`, loop ends. Returns `7`.
  - Check: multiples of 5 in `1..30` are `5, 10, 15, 20, 25 (two 5s), 30` -> `1+1+1+1+2+1 = 7`.

---

## I. Edge Cases
- `n = 0`: `0! = 1` has `0` trailing zeroes; loop does not run, returns `0`.
- `n = 4`: `4! = 24` has `0` trailing zeroes; returns `0`.
- `n = 25`: `25 / 5 = 5`, `5 / 5 = 1` -> `6` trailing zeroes.

---

## J. Correctness Explanation
Since every multiple of `2` contributes at least one factor of `2` and $\lfloor n/2 \rfloor \ge \lfloor n/5 \rfloor$, $\lfloor n/4 \rfloor \ge \lfloor n/25 \rfloor$, etc., we always have $\nu_2(n!) \ge \nu_5(n!)$. Thus $\min(\nu_2(n!), \nu_5(n!)) = \nu_5(n!)$. By Legendre's formula, $\nu_5(n!) = \sum_{k \ge 1} \lfloor n / 5^k \rfloor$, and each step `n /= 5` computes $\lfloor n_{\text{orig}} / 5^k \rfloor$ using integer floor division identity $\lfloor \lfloor x / a \rfloor / b \rfloor = \lfloor x / (ab) \rfloor$.

---

## K. Additional Learning Information
- **Key Takeaway:** Trailing zeroes of `n!` depend only on factors of `5`, computed via Legendre's formula in $O(\log_5 n)$ time.
- **Pattern:** P188 · Mathematical Observations.
- **Common Mistakes:** Computing `n!` directly (overflows even `long long` at `n = 21`), or only counting `n / 5` and forgetting higher powers `25, 125, ...`.
- **Interview Tips:** Mention Legendre's formula and why `n /= 5` is safer than `p *= 5` against overflow.
- **Related Concepts:** Preimage Size of Factorial Zeroes Function (LC 793 — binary search on `trailingZeroes(x)`).
