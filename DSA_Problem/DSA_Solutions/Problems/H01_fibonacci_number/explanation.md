# H01 · Fibonacci Number

## A. Problem Information
- **ID:** H01
- **Title:** Fibonacci Number
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/fibonacci-number/
- **Topic(s):** H Recursion Backtracking
- **Pattern:** P80 · Basic Recursion
- **Difficulty:** Easy (Level: Foundation)

## B. Original Information from Excel
- **Approach:** Define what f returns for a smaller input, trust it, and write the base case first.
- **What You Learn (Hint / Learning):** Base case + recurrence
- **Complexity:** varies
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
The Fibonacci numbers form a sequence such that each number is the sum of the two preceding ones, starting from `0` and `1`:
- `F(0) = 0`
- `F(1) = 1`
- `F(n) = F(n - 1) + F(n - 2)` for `n > 1`

Given `n`, compute `F(n)`.

**Constraints (LeetCode):**
- `0 <= n <= 30`

**Key Observations:**
- Naive recursion `fib(n - 1) + fib(n - 2)` recomputes overlapping subproblems exponentially many times (`O(2^n)`).
- Since `F(n)` only depends on the previous two values `F(n - 1)` and `F(n - 2)`, we only need two rolling variables.

## D. Intuition
While the recurrence `F(n) = F(n - 1) + F(n - 2)` is naturally recursive, computing it bottom-up from `i = 2` up to `n` using two variables (`prev2`, `prev1`) eliminates both redundant calls and recursion stack overhead.

## E. Optimal Approach
1. Handle base cases: if `n <= 1`, return `n`.
2. Initialize `prev2 = 0` (`F(0)`) and `prev1 = 1` (`F(1)`).
3. Loop `i` from `2` to `n`:
   - `curr = prev1 + prev2`
   - Shift: `prev2 = prev1`, `prev1 = curr`
4. Return `prev1`.

**Alternative / Trade-offs:**
- **Naive Recursion:** `O(2^n)` time, `O(n)` call stack — good for learning base cases, too slow for large `n`.
- **Memoized Recursion (Top-Down DP):** `O(n)` time, `O(n)` space.
- **Matrix Exponentiation / Fast Doubling:** `O(log n)` time, `O(1)` space — optimal asymptotically for huge `n` (with modular arithmetic), though unnecessary overhead for `n <= 30`.

## F. C++ Solution
Uses space-optimized bottom-up iteration with two rolling integers (`prev2` and `prev1`).

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H01_fibonacci_number/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)` — single loop of `n - 1` iterations.
- **Auxiliary Space:** `O(1)` — only three integer variables.
- **Total Space:** `O(1)`.

## H. Dry Run
For `n = 5`:
- `n > 1`, so `prev2 = 0`, `prev1 = 1`.
- `i = 2`: `curr = 1 + 0 = 1`, `prev2 = 1`, `prev1 = 1`.
- `i = 3`: `curr = 1 + 1 = 2`, `prev2 = 1`, `prev1 = 2`.
- `i = 4`: `curr = 2 + 1 = 3`, `prev2 = 2`, `prev1 = 3`.
- `i = 5`: `curr = 3 + 2 = 5`, `prev2 = 3`, `prev1 = 5`.
- Returns `5`.

## I. Edge Cases
- **`n = 0`:** Returns `0` immediately via `n <= 1`.
- **`n = 1`:** Returns `1` immediately via `n <= 1`.
- **`n = 30`:** `F(30) = 832040`, well within 32-bit signed `int`.

## J. Correctness Explanation
**Loop Invariant:** Before iteration `i` (`2 <= i <= n`), `prev2 == F(i - 2)` and `prev1 == F(i - 1)`.
- Initially (`i = 2`): `prev2 = 0 = F(0)` and `prev1 = 1 = F(1)`.
- Each step computes `curr = F(i - 1) + F(i - 2) = F(i)` and shifts `(prev2, prev1) <- (F(i - 1), F(i))`.
- After `i = n`, `prev1 == F(n)`.

## K. Additional Learning Information
- **Key Takeaway:** Always check if a recursive recurrence has overlapping subproblems; if so, memoize or convert to bottom-up iteration.
- **Pattern:** P80 · Basic Recursion (and Rolling 1D DP).
- **Common Mistakes:** Missing the `n == 0` base case; using naive recursion without memoization for larger constraints.
- **Interview Tips:** Mention naive recursion -> memoization -> `O(1)` space iteration -> `O(log n)` matrix exponentiation progression.
- **Related Concepts:** Climbing Stairs (LeetCode 70), Tribonacci Number (LeetCode 1137).
