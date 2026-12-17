# M03: N-th Tribonacci Number

## A. Problem Information
- **ID:** M03 (No. 255)
- **Title:** N-th Tribonacci Number
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/n-th-tribonacci-number/
- **Topic(s):** Dynamic Programming, Math, Memoization
- **Pattern:** P150 · 1D DP (Secondary: P167 · Memoisation / Tabulation / Space Opt.)
- **Difficulty:** Easy (Level: Foundation)

---

## B. Original Information from Excel
- **Approach:** Define the state, write the transition from smaller states, set base cases, then optimise space.
- **What You Learn:** Space optimization
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
The Tribonacci sequence `T_n` is defined as:
- `T_0 = 0`, `T_1 = 1`, `T_2 = 1`
- `T_{n+3} = T_n + T_{n+1} + T_{n+2}` for `n >= 0`.
Given `n`, return the value of `T_n`.

- **Input:** `int n`
- **Output:** `int` — the `n`-th Tribonacci number.
- **Constraints:**
  - `0 <= n <= 37`
  - Answer is guaranteed to fit within a 32-bit signed integer (`T_37 = 2,082,876,103 <= 2^31 - 1`).
- **Key Observations:**
  1. Each term depends only on the previous 3 terms.
  2. We only need 3 rolling variables (`t0, t1, t2`) to compute `T_n` in `O(1)` space.

---

## D. Intuition
Just like Fibonacci uses 2 rolling variables to avoid storing an entire `dp` array of size `n + 1`, Tribonacci uses 3 rolling variables (`t0, t1, t2`) that slide forward one step per iteration.

---

## E. Optimal Approach
1. Handle base cases directly: if `n == 0`, return `0`; if `n <= 2`, return `1`.
2. Initialize `t0 = 0, t1 = 1, t2 = 1`.
3. For `i` from `3` to `n`:
   - `curr = t0 + t1 + t2`
   - Shift: `t0 = t1`, `t1 = t2`, `t2 = curr`
4. Return `t2`.

---

## F. C++ Solution
Iterative 1D DP with 3 rolling variables (`O(n)` time, `O(1)` space).

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M03_n_th_tribonacci_number/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n)` — loop runs `n - 2` times.
- **Auxiliary Space:** `O(1)` — four integer variables (`t0`, `t1`, `t2`, `curr`).
- **Total Space:** `O(1)`.

---

## H. Dry Run
For `n = 4`:
- Initial: `t0 = 0, t1 = 1, t2 = 1`.
- `i = 3`: `curr = 0 + 1 + 1 = 2` -> `t0 = 1, t1 = 1, t2 = 2`.
- `i = 4`: `curr = 1 + 1 + 2 = 4` -> `t0 = 1, t1 = 2, t2 = 4`.
- Return `4`.

---

## I. Edge Cases
1. **`n = 0`:** Returns `0`.
2. **`n = 1` or `n = 2`:** Returns `1`.
3. **`n = 37`:** Returns `2082876103`, fits in 32-bit signed `int` without overflow.

---

## J. Correctness Explanation
**Loop Invariant:** At the start of iteration `i` (`3 <= i <= n`), `t0 = T_{i-3}`, `t1 = T_{i-2}`, and `t2 = T_{i-1}`.
After computing `curr = t0 + t1 + t2 = T_i` and shifting `(t0, t1, t2) <- (t1, t2, curr)`, the invariant holds for `i + 1`. When the loop terminates after `i = n`, `t2 = T_n`.

---

## K. Additional Learning Information
- **Key Takeaway:** Any linear recurrence of fixed order `k` (`dp[i]` depends on `dp[i-1..i-k]`) can be space-optimized from `O(n)` to `O(k)` (which is `O(1)` for constant `k`).
- **Pattern:** 1D DP / Rolling Variables Space Optimization.
- **Common Mistakes:**
  - Updating `t0, t1, t2` in the wrong order without a temporary `curr` variable.
  - Using naive recursion (`O(3^n)` TLE).
- **Interview Tips:** Mention that for very large `n`, `3 x 3` matrix exponentiation computes `T_n` in `O(log n)` time.
- **Related Concepts:** Climbing Stairs (M01), Fibonacci Sequence, Matrix Exponentiation.
