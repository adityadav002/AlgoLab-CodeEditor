# M01: Climbing Stairs

## A. Problem Information
- **ID:** M01 (No. 253)
- **Title:** Climbing Stairs
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/climbing-stairs/
- **Topic(s):** Dynamic Programming, Math, Memoization
- **Pattern:** P150 · 1D DP
- **Difficulty:** Easy (Level: Foundation)

---

## B. Original Information from Excel
- **Approach:** Define the state, write the transition from smaller states, set base cases, then optimise space.
- **What You Learn:** State + recurrence
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are climbing a staircase with `n` steps. Each time you can either climb `1` step or `2` steps. Return the number of distinct ways you can climb to the top.

- **Input:** `int n`
- **Output:** `int` — number of distinct ways to reach step `n`.
- **Constraints:**
  - `1 <= n <= 45`
- **Key Observations:**
  1. To reach step `i`, your last move must have been either a `1`-step jump from `i - 1` or a `2`-step jump from `i - 2`.
  2. Therefore, `ways(i) = ways(i - 1) + ways(i - 2)`, which is the Fibonacci recurrence.
  3. Since `n <= 45`, `ways(45) = 1,836,311,903`, which fits within a signed 32-bit `int` (max `2,147,483,647`).

---

## D. Intuition
Any valid sequence of steps to reach step `n` ends with either `+1` or `+2`. Removing that last move leaves a valid sequence to reach `n - 1` or `n - 2`, respectively. Because these two sets of sequences end differently, they are disjoint and cover all possibilities, so the total count is their sum.

---

## E. Optimal Approach
1. **State:** `dp[i]` = number of distinct ways to reach step `i`.
2. **Base Cases:** `dp[1] = 1` (`[1]`), `dp[2] = 2` (`[1+1]`, `[2]`).
3. **Transition:** `dp[i] = dp[i - 1] + dp[i - 2]` for `i >= 3`.
4. **Space Optimization:** Since `dp[i]` only depends on the two preceding states (`dp[i - 1]` and `dp[i - 2]`), maintain two rolling variables `prev2` and `prev1` instead of an `O(n)` array.
   - If `n <= 2`, return `n`.
   - Initialize `prev2 = 1`, `prev1 = 2`.
   - Loop `i` from `3` to `n`: `curr = prev1 + prev2`, shift `prev2 = prev1`, `prev1 = curr`.
   - Return `prev1`.

*(Note: Matrix exponentiation can compute this in `O(log n)` time for huge `n`, but for `n <= 45`, `O(n)` is optimal and minimal overhead.)*

---

## F. C++ Solution
Space-optimized iterative 1D DP using two rolling integer variables.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M01_climbing_stairs/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n)` — single loop from `3` to `n`.
- **Auxiliary Space:** `O(1)` — only three integer variables (`prev2`, `prev1`, `curr`).
- **Total Space:** `O(1)`.

---

## H. Dry Run
For `n = 5`:
- Initial: `prev2 = 1` (step 1), `prev1 = 2` (step 2).
- `i = 3`: `curr = 2 + 1 = 3` -> `prev2 = 2, prev1 = 3`.
- `i = 4`: `curr = 3 + 2 = 5` -> `prev2 = 3, prev1 = 5`.
- `i = 5`: `curr = 5 + 3 = 8` -> `prev2 = 5, prev1 = 8`.
- Return `8`.

---

## I. Edge Cases
1. **`n = 1`:** Returns `1` immediately.
2. **`n = 2`:** Returns `2` immediately.
3. **`n = 45`:** Returns `1836311903`, no 32-bit signed integer overflow.

---

## J. Correctness Explanation
By strong induction on `i`:
- Base cases `i = 1` (`1` way) and `i = 2` (`2` ways) are exact.
- For `i >= 3`, every valid path to `i` is uniquely formed by either taking a valid path to `i - 1` followed by a `1`-step, or a valid path to `i - 2` followed by a `2`-step. These two sets are disjoint (different final step) and exhaustive, so `dp[i] = dp[i - 1] + dp[i - 2]`.

---

## K. Additional Learning Information
- **Key Takeaway:** Always look for fixed-window dependencies (`dp[i-1], dp[i-2]`) to reduce `O(n)` DP space to `O(1)`.
- **Pattern:** 1D DP / Fibonacci Recurrence.
- **Common Mistakes:**
  - Off-by-one between `0`-indexed `dp[0] = 1, dp[1] = 1` and `1`-indexed `dp[1] = 1, dp[2] = 2`.
  - Naive recursion without memoization (`O(2^n)` TLE).
- **Interview Tips:** Start by explaining the recursive relation, then memoization, then bottom-up tabulation, and finally `O(1)` space optimization.
- **Related Concepts:** Fibonacci Numbers, Min Cost Climbing Stairs (M02), House Robber (M04), Matrix Exponentiation.
