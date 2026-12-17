# N02 · Power of Two

## A. Problem Information
- **Problem ID:** N02 (Num ID: 293)
- **Title:** Power of Two
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/power-of-two/
- **Topic(s):** Bit Manipulation, Math
- **Pattern:** P172 · Power of Two
- **Difficulty:** Foundation (`Easy`)

---

## B. Original Information from Excel
- **Approach:** `n > 0 and n & (n-1) == 0.`
- **Hint / What You Learn:** `n & (n-1)`
- **Complexity:** `O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given a signed 32-bit integer `n`, return `true` if `n` is a power of two (i.e., there exists an integer $x \ge 0$ such that $n = 2^x$), and `false` otherwise.
- **Input:** `int n` ($-2^{31} \le n \le 2^{31} - 1$).
- **Output:** `bool`.
- **Key Observations:**
  1. Powers of two are strictly positive ($n > 0$).
  2. In binary, a positive integer is a power of two if and only if it has **exactly one** set bit (`1`).

---

## D. Intuition
Using `n & (n - 1)` clears the lowest set bit of `n`. If `n > 0` and has only one set bit, clearing that single bit yields `0`. If `n` has two or more set bits, at least one set bit remains, so `n & (n - 1)` is non-zero.

---

## E. Optimal Approach
1. Check `n > 0` (rejects `0` and all negative numbers, including `INT_MIN`).
2. Check `(n & (n - 1)) == 0`.
3. Return the logical AND of both conditions.

*Alternative:* Divide `n` by `2` repeatedly while `n % 2 == 0` ($O(\log n)$), or check `(1 << 30) % n == 0` for `n > 0`. The bit trick `n > 0 && (n & (n - 1)) == 0` is $O(1)$ and avoids division/modulo.

---

## F. C++ Solution
Single-expression $O(1)$ bitwise check with `n > 0` guard.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/N02_power_of_two/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(1)$.
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(1)$.

---

## H. Dry Run
- **`n = 16` (`10000_2`):** `n > 0` is `true`. `n - 1 = 15` (`01111_2`). `16 & 15 = 0`. Returns `true`.
- **`n = 12` (`01100_2`):** `n > 0` is `true`. `n - 1 = 11` (`01011_2`). `12 & 11 = 8 != 0`. Returns `false`.
- **`n = 0`:** `n > 0` is `false`. Short-circuits and returns `false`.

---

## I. Edge Cases
- **`n = 0`:** `0 & -1 == 0`, so omitting `n > 0` would falsely return `true`.
- **`n = INT_MIN` (`-2147483648`):** In C++, `INT_MIN - 1` is signed integer overflow (undefined behavior). Checking `n > 0` first short-circuits before evaluating `n - 1`.
- **`n = 1` ($2^0$):** `1 > 0` and `1 & 0 == 0` -> returns `true`.

---

## J. Correctness Explanation
Every positive integer $n$ has at least one `1` bit in its binary representation. Since `n & (n - 1)` clears only the least significant `1` bit and preserves all higher bits, `n & (n - 1) == 0` holds if and only if $n$ has no higher `1` bits—meaning $n$ has at most one `1` bit. Combined with `n > 0` (at least one `1` bit), this holds if and only if $n$ has exactly one `1` bit, i.e., $n = 2^k$ for some $k \ge 0$.

---

## K. Additional Learning Information
- **Key Takeaway:** `n > 0 && (n & (n - 1)) == 0` is the standard $O(1)$ power-of-two test.
- **Pattern:** `P172 · Power of Two`.
- **Common Mistakes:**
  - Forgetting parentheses around `n & (n - 1)` — in C++, `==` has higher precedence than `&`, so `n & (n - 1) == 0` parses as `n & ((n - 1) == 0)`!
  - Omitting `n > 0`, which fails on `0` and causes signed overflow on `INT_MIN`.
- **Interview Tips:** Point out operator precedence (`&` vs `==`) and why `n > 0` must come first.
- **Related Concepts:** Power of Four (`n > 0 && (n & (n - 1)) == 0 && (n & 0x55555555) != 0`), Brian Kernighan's Algorithm (`N01`).
