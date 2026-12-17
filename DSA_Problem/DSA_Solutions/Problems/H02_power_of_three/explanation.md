# H02 · Power of Three

## A. Problem Information
- **ID:** H02
- **Title:** Power of Three
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/power-of-three/
- **Topic(s):** H Recursion Backtracking
- **Pattern:** P80 · Basic Recursion
- **Difficulty:** Easy (Level: Foundation)

## B. Original Information from Excel
- **Approach:** Define what f returns for a smaller input, trust it, and write the base case first.
- **What You Learn (Hint / Learning):** Recursive reduction
- **Complexity:** varies
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer `n`, return `true` if it is a power of three (i.e., there exists an integer `x >= 0` such that `n == 3^x`), and `false` otherwise.

**Constraints (LeetCode):**
- `-2^31 <= n <= 2^31 - 1`

**Key Observations:**
- Negative numbers and `0` are never powers of `3`.
- Recursively, `n` is a power of `3` if `n == 1`, or `n > 0 && n % 3 == 0 && isPowerOfThree(n / 3)`.
- Because `3` is a **prime** number, any positive divisor of `3^k` must itself be a power of `3` (`3^0, 3^1, ..., 3^k`). The largest power of `3` that fits in a signed 32-bit integer is `3^19 = 1162261467`.

## D. Intuition
While recursive or iterative division by `3` solves this in `O(log_3 n)` time, the primality of `3` gives an `O(1)` solution: every valid 32-bit signed power of `3` divides `3^19 = 1162261467`, and no non-power-of-3 positive integer can divide `3^19` because `3^19` has no prime factors other than `3`.

## E. Optimal Approach
1. Check `n > 0`.
2. Check `1162261467 % n == 0`.
3. Return the boolean result.

**Alternative / Trade-offs:**
- **Recursive reduction:** `if (n <= 0) return false; if (n == 1) return true; return n % 3 == 0 && isPowerOfThree(n / 3);` (`O(log_3 n)` time & stack space). Good for practicing recursion and works for any base (even non-prime bases like `4` or `6`).
- **Iterative division:** `O(log_3 n)` time, `O(1)` space.
- **Divisor trick:** `O(1)` time and `O(1)` space, but only works because `3` is prime and the integer bit-width is fixed (32-bit).

## F. C++ Solution
Uses the `O(1)` prime-power divisibility check against `3^19 = 1162261467`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H02_power_of_three/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(1)` — single comparison and modulo operation.
- **Auxiliary Space:** `O(1)`.
- **Total Space:** `O(1)`.

## H. Dry Run
- `n = 27`: `27 > 0` and `1162261467 % 27 == 0` -> `true`.
- `n = 0`: `0 > 0` is `false` -> `false`.
- `n = -3`: `-3 > 0` is `false` -> `false`.
- `n = 45`: `45 > 0`, `1162261467 % 45 == 27 != 0` -> `false`.

## I. Edge Cases
- **`n <= 0` (`0`, `-1`, `-27`, `INT_MIN`):** Must return `false` (`n > 0` guard prevents division by zero on `n == 0` and rejects negatives).
- **`n = 1` (`3^0`):** `1 > 0` and `1162261467 % 1 == 0` -> `true`.
- **`n = 1162261467` (`3^19`):** Largest valid 32-bit power of `3` -> `true`.

## J. Correctness Explanation
By the Fundamental Theorem of Arithmetic, the unique prime factorization of `3^19` is `3^19`. Therefore, a positive integer `n` divides `3^19` if and only if `n = 3^x` for some `0 <= x <= 19`. Since `3^20 = 3486784401 > 2^31 - 1`, no larger power of `3` exists within the 32-bit signed integer range.

## K. Additional Learning Information
- **Key Takeaway:** Knowing `3` is prime allows checking `3^max_exp % n == 0` in `O(1)` time (note: this does NOT work for composite bases like `4` or `6`!).
- **Pattern:** P80 · Basic Recursion (and Number Theory).
- **Common Mistakes:** Forgetting `n <= 0` (division by zero when `n == 0`); using floating-point `log(n) / log(3)` which suffers from precision errors (e.g., `n = 243`).
- **Interview Tips:** Mention both the recursive/iterative `O(log n)` reduction (which works for any base) and the `O(1)` prime-power trick.
- **Related Concepts:** Power of Two (LeetCode 231), Power of Four (LeetCode 342).
