# Ugly Number

## A. Problem Information
- **ID:** O05
- **Title:** Ugly Number
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/ugly-number/
- **Topic(s):** O Math and Number Theory
- **Pattern:** P182 · Prime Factorisation
- **Difficulty:** Easy (Level: Easy)

## B. Original Information from Excel
- **Approach:** Divide by p up to sqrt(n); a remainder > 1 is prime; use an SPF sieve for many queries.
- **What You Learn (Hint/Learning):** Factor stripping
- **Complexity:** O(sqrt n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
An **ugly number** is a **positive** integer whose prime factors are limited to `2`, `3`, and `5`. Given an integer `n`, return `true` if `n` is an ugly number, and `false` otherwise.

**Constraints:**
- $-2^{31} \le n \le 2^{31} - 1$

## D. Intuition
Instead of finding all prime factors of `n` up to $\sqrt{n}$, we only care whether `n` has any prime factor other than `2`, `3`, or `5`. If we repeatedly divide out all factors of `2`, `3`, and `5` from `n`, the remaining quotient will be `1` if and only if `n` had no other prime factors.

## E. Optimal Approach
1. If `n <= 0`, return `false` (ugly numbers must be strictly positive).
2. For each allowed prime `p` in `{2, 3, 5}`:
   - While `n % p == 0`, divide `n /= p`.
3. Return `n == 1`.

## F. C++ Solution
Strips all factors of `2`, `3`, and `5` from `n` and checks whether the remaining value is `1`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O05_ugly_number/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(\log n)$ — Each division reduces `n` by at least a factor of `2`, so the `while` loops execute at most $\lfloor \log_2 n \rfloor \le 31$ times in total.
- **Auxiliary Space Complexity:** $O(1)$ — Only constant scalar variables are used.
- **Total Space Complexity:** $O(1)$.

## H. Dry Run
1. `n = 6`:
   - Divide by `2` -> `n = 3`.
   - Divide by `3` -> `n = 1`.
   - `n == 1` -> `true`.
2. `n = 14`:
   - Divide by `2` -> `n = 7`.
   - Not divisible by `3` or `5`.
   - `n == 7 != 1` -> `false`.

## I. Edge Cases
- `n <= 0` (`0`, `-6`, `INT_MIN`): Caught immediately by `if (n <= 0) return false;` (crucial because `0 % p == 0` would otherwise infinite-loop!).
- `n = 1`: Has no prime factors, so all its prime factors are vacuously in `{2, 3, 5}`; loops don't run, `1 == 1` -> `true`.

## J. Correctness Explanation
By the Fundamental Theorem of Arithmetic, every positive integer $n$ has a unique prime factorization $n = 2^a \cdot 3^b \cdot 5^c \cdot m$, where $\gcd(m, 30) = 1$. Stripping all factors of `2`, `3`, and `5` leaves exactly $m$. Therefore, $n$ has no prime factors outside $\{2, 3, 5\}$ if and only if $m = 1$.

## K. Additional Learning Information
- **Key Takeaway:** When checking if a number's prime factors belong to a small fixed set, strip those factors directly in $O(\log n)$ rather than factoring up to $\sqrt{n}$.
- **Pattern:** Factor stripping / Prime factorisation.
- **Common Mistakes:** Forgetting `n <= 0`, which causes an infinite loop on `n = 0` (`0 % 2 == 0` forever) and wrong answers on negative numbers like `-6`.
- **Interview Tips:** Clarify that `1` is considered an ugly number by definition.
- **Related Concepts:** Ugly Number II (LC 264, multi-pointer DP), Super Ugly Number (LC 313).
