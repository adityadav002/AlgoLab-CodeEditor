# O15 · Distinct Prime Factors of Product of Array

## A. Problem Information
- **ID:** O15
- **Title:** Distinct Prime Factors of Product of Array
- **Platform:** LeetCode (Problem 2521)
- **URL:** https://leetcode.com/problems/distinct-prime-factors-of-product-of-array/
- **Topic(s):** Math and Number Theory
- **Pattern:** P182 · Prime Factorisation
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Divide by p up to sqrt(n); a remainder > 1 is prime; use an SPF sieve for many queries.
- **What You Learn (Hint / Learning):** Factorize each, union
- **Complexity:** O(sqrt n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an array of positive integers `nums` (`1 <= nums.length <= 10^4`, `2 <= nums[i] <= 1000`), return the number of **distinct prime factors** in the product of the elements of `nums`.

### Key Observations
- Multiplying all elements of `nums` is impossible in 64-bit integers because the product can be as large as $1000^{10000}$.
- By the Fundamental Theorem of Arithmetic, the set of prime factors of $\prod_{i} \text{nums}[i]$ is simply the **union** of the sets of prime factors of each `nums[i]`.
- Since `2 <= nums[i] <= 1000`, there are at most `999` distinct values in `nums`, so deduplicating `nums` first avoids factoring the same value repeatedly.

---

## D. Intuition
Instead of multiplying the array, factorize each distinct number `x` present in `nums`:
1. Mark which values in `[2, 1000]` appear in `nums` using a fixed boolean array `seenNum[1001]`.
2. For each `num` that appears, perform trial division for `p = 2` up to `p * p <= x`. Whenever `p` divides `x`, record `p` in `hasPrime` and divide out all powers of `p`.
3. If `x > 1` remains after the loop, `x` itself is a prime factor—record it too.
4. Count how many primes were recorded.

---

## E. Optimal Approach
1. Create `seenNum[1001]` initialized to `false`, and mark `seenNum[x] = true` for each `x` in `nums`.
2. Create `hasPrime[1001]` initialized to `false` and `distinctCount = 0`.
3. Iterate `num` from `2` to `1000`:
   - Skip if `!seenNum[num]`.
   - Factorize `x = num` by trial division up to `sqrt(x)`, marking any new prime factor in `hasPrime` and incrementing `distinctCount`.
   - If remainder `x > 1`, mark `hasPrime[x]` if not already marked.
4. Return `distinctCount`.

### Alternatives / Trade-offs
- **Smallest Prime Factor (SPF) Sieve:** Precomputing SPF up to `M = 1000` allows $O(\log M)$ factorization per number, giving $O(M \log \log M + n \log M)$ time. With `M = 1000` and deduplication, trial division already runs at most ~31 iterations per distinct value and uses $O(M)$ fixed stack memory without sieve setup.

---

## F. C++ Solution
Deduplicates `nums` into a fixed-size boolean array `[0..1000]` and factorizes each unique element via trial division up to $\sqrt{x}$.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O15_distinct_prime_factors_of_product_of_array/solution.cpp).

---

## G. Complexity Analysis
Let $n = \text{nums.length}$ and $M = \max(\text{nums}[i]) \le 1000$.
- **Time Complexity:** $O(n + U\sqrt{M})$, where $U \le \min(n, M)$ is the number of distinct values in `nums`. Since $M = 1000$, $U\sqrt{M} \le 1000 \times 31 \approx 3.1 \times 10^4$ operations.
- **Auxiliary Space Complexity:** $O(M)$ — two fixed-size `std::array<bool, 1001>` buffers.
- **Total Space Complexity:** $O(n + M)$.

---

## H. Dry Run
Let `nums = [2, 4, 3, 7, 10, 6]`:
- Unique values: `2, 3, 4, 6, 7, 10`.
- `2`: prime `2` -> `hasPrime = {2}` (`count = 1`).
- `3`: prime `3` -> `hasPrime = {2, 3}` (`count = 2`).
- `4`: `p = 2` divides `4` twice -> `2` already in `hasPrime`.
- `6`: `p = 2` (already in), remainder `3` (already in).
- `7`: remainder `7` -> `hasPrime = {2, 3, 7}` (`count = 3`).
- `10`: `p = 2` (already in), remainder `5` -> `hasPrime = {2, 3, 5, 7}` (`count = 4`).
- Returns `4`.

---

## I. Edge Cases
- `nums = [2]` (single prime): Returns `1`.
- `nums` with all identical composite numbers, e.g., `[12, 12, 12]`: Deduplication factors `12` once -> returns `2` (`2` and `3`).
- `nums[i]` is a large prime near `1000` (e.g., `997`): Trial division finishes with remainder `x = 997 > 1`, properly counted.

---

## J. Correctness Explanation
If $P = \prod_{i=0}^{n-1} \text{nums}[i]$, a prime $p$ divides $P$ if and only if $p$ divides at least one $\text{nums}[i]$ (by Euclid's lemma). Therefore, the set of distinct prime factors of $P$ is $\bigcup_{i=0}^{n-1} \text{PrimeFactors}(\text{nums}[i])$, which is unchanged by removing duplicate elements from `nums`. Trial division up to $\sqrt{x}$ finds the smallest prime factor of $x$ at each step; once all prime factors $\le \sqrt{x}$ are divided out, any remaining $x > 1$ must be prime because it has no factors in $[2, \sqrt{x}]$.

---

## K. Additional Learning Information
- **Key Takeaway:** Prime factors of a product equal the union of prime factors of each factor—never compute the product when only its prime factors are needed.
- **Pattern:** P182 · Prime Factorisation.
- **Common Mistakes:** Multiplying elements together (causes overflow), or forgetting the final `if (x > 1)` check after the `p * p <= x` loop.
- **Interview Tips:** Mention deduplication (`seenNum`) as a simple optimization when the value range `M` is small (`<= 1000`), and mention SPF sieve if `nums.length` and `M` were both large (`10^5`+).
- **Related Concepts:** Smallest Prime Factor (SPF) Sieve, Prime Factorization, Count Primes (LC 204).
