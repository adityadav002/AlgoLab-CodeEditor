# O08 · Count Primes

## A. Problem Information
- **ID:** O08
- **Title:** Count Primes
- **Platform:** LeetCode (Problem 204)
- **URL:** https://leetcode.com/problems/count-primes/
- **Topic(s):** Math and Number Theory
- **Pattern:** P181 · Sieve / Primes
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Mark multiples starting at p^2; trial division only up to sqrt(n).
- **What You Learn (Hint / Learning):** Sieve from p^2
- **Complexity:** O(n log log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer `n` (`0 <= n <= 5 * 10^6`), return the number of prime numbers that are **strictly less than** `n`.

### Key Observations
- `0` and `1` are not prime.
- If `n <= 2`, there are `0` primes strictly less than `n`.
- Testing each number individually via $O(\sqrt{n})$ trial division takes $O(n\sqrt{n})$, which is too slow for $n = 5 \times 10^6$.

---

## D. Intuition
Instead of testing each number in isolation, the **Sieve of Eratosthenes** eliminates composite numbers by marking multiples of each prime `p`:
- Any composite number `c < n` has at least one prime factor `p <= sqrt(c) < sqrt(n)`.
- All multiples `2p, 3p, ..., (p-1)p` have already been marked by smaller prime factors `< p`, so when we process prime `p`, we can start marking at `p * p`.

---

## E. Optimal Approach
1. Handle `n <= 2` by returning `0`.
2. Allocate a byte array `isPrime` of size `n` initialized to `1`, and set `isPrime[0] = isPrime[1] = 0`.
   - Using `std::vector<uint8_t>` instead of `std::vector<bool>` avoids bit-packing/unpacking overhead while using only `~5 MB` for `n = 5 * 10^6`.
3. For `p` from `2` while `p * p < n`:
   - If `isPrime[p]` is `1`, mark every `multiple = p * p, p * p + p, ... < n` as `0`.
4. Sum `isPrime[i]` for `2 <= i < n` and return the count.

### Alternatives / Trade-offs
- **Odd-only sieve:** Stores only odd numbers `(n / 2)` to halve memory and inner-loop iterations, at the cost of slightly more index arithmetic.
- **Segmented sieve:** Reduces space to $O(\sqrt{n})$ when `n` is much larger (e.g., $10^9$), unnecessary for $n \le 5 \times 10^6$.

---

## F. C++ Solution
Implements the Sieve of Eratosthenes starting inner-loop marking at `p * p` using `std::vector<uint8_t>`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O08_count_primes/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n \log \log n)$ — the sum of `n / p` over all primes `p <= sqrt(n)` is $O(n \log \log n)$, plus $O(n)$ initialization and counting.
- **Auxiliary Space Complexity:** $O(n)$ — `isPrime` array of `n` bytes.
- **Total Space Complexity:** $O(n)$.

---

## H. Dry Run
For `n = 10`:
- `isPrime` indices `0..9`: initially `[0, 0, 1, 1, 1, 1, 1, 1, 1, 1]`.
- `p = 2` (`2*2 = 4 < 10`): mark `4, 6, 8` as `0`.
- `p = 3` (`3*3 = 9 < 10`): mark `9` as `0`.
- `p = 4`: `4*4 = 16 >= 10`, loop terminates.
- Remaining `1`s at indices `2, 3, 5, 7` -> count = `4`.

---

## I. Edge Cases
- `n = 0` or `n = 1` or `n = 2`: Returns `0` (strictly less than `n`).
- `n = 3`: Only `2` is `< 3` -> returns `1`.
- `p * p` overflow: Since `n <= 5 * 10^6`, `p <= 2236`, so `p * p` is at most `~5 * 10^6`, well within 32-bit `int`.

---

## J. Correctness Explanation
Every composite number `c` in `[2, n - 1]` has a smallest prime factor `p`. Since `c = p * q` with `q >= p`, we have `p^2 <= c < n`, so `p` is visited in the outer loop (`p * p < n`). Furthermore, `c` cannot have been marked before `p` (since `p` is its smallest prime factor), and `c >= p^2`, so `c` is guaranteed to be marked `0` during `p`'s inner loop. Conversely, no prime `q` is ever a multiple `k * p` with `k >= p >= 2`, so primes remain `1`.

---

## K. Additional Learning Information
- **Key Takeaway:** Starting the sieve inner loop at `p * p` and stopping the outer loop at `p * p < n` are the two essential optimizations of the Sieve of Eratosthenes.
- **Pattern:** P181 · Sieve / Primes.
- **Common Mistakes:** Counting `n` itself when `n` is prime (the problem asks for strictly less than `n`), or overflowing `p * p` for larger `n` (use `long long` if `n` can exceed `46340^2`).
- **Interview Tips:** Mention why `p * p` is safe as a starting point and why `vector<uint8_t>` is often faster than `vector<bool>` in C++.
- **Related Concepts:** Smallest Prime Factor (SPF) sieve, Segmented Sieve, Prime Counting Function $\pi(n) \approx n / \ln n$.
