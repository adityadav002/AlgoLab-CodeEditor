# M14 — Perfect Squares

## A. Problem Information
- **ID:** M14 (Num ID: 266)
- **Title:** Perfect Squares
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/perfect-squares/
- **Topic(s):** Dynamic Programming, Math, Breadth-First Search
- **Primary Pattern:** P153 · Unbounded Knapsack / Coin Change
- **Secondary Patterns:** -
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Items reusable; iterate capacity UPWARD; loop order decides combinations vs permutations.`
- **What You Learn:** `Coin change in disguise`
- **Complexity:** `O(n*W)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer `n`, return the **least number of perfect square numbers** that sum to `n`. A perfect square is an integer that is the square of an integer (e.g., `1, 4, 9, 16, ...`).

- **Input:** `int n`
- **Output:** `int` — minimum count of perfect squares summing to `n`.
- **Constraints:**
  - `1 <= n <= 10^4`
- **Key Observations:**
  - This is literally **Coin Change** (M12) where the target amount is `n` and the coin denominations are all perfect squares `<= n`: `{1, 4, 9, ..., floor(sqrt(n))^2}`.
  - Since `1` is always a valid perfect square, every `n` has a valid representation (at most `n` ones).

---

## D. Intuition
Let `dp[x]` be the minimum number of perfect squares that sum to `x`.
- Base case: `dp[0] = 0`.
- For each perfect square `sq = i * i <= n`, we can use `sq` any number of times (Unbounded Knapsack).
- Transition (iterating `x` upward from `sq` to `n`):
  $$\text{dp}[x] = \min(\text{dp}[x], \text{dp}[x - \text{sq}] + 1)$$

---

## E. Optimal Approach
1. Create `vector<int> dp(n + 1, n + 1)` and set `dp[0] = 0` (`n + 1` acts as infinity since `dp[x] <= x <= n`).
2. For `i = 1` while `i * i <= n`:
   - Let `sq = i * i`.
   - For `x = sq` to `n`:
     - `dp[x] = min(dp[x], dp[x - sq] + 1)`.
3. Return `dp[n]`.

**Alternatives:**
- **BFS:** Treating `n` as the root and subtracting squares `1, 4, 9, ...` level by level finds the shortest path in `O(n * sqrt(n))` worst-case time (often faster in practice due to early exit).
- **Math (Lagrange's Four-Square & Legendre's Three-Square Theorems):** Every positive integer is the sum of at most 4 squares, allowing an `O(sqrt(n))` check for 1, 2, 3, or 4. However, the DP approach is general and directly illustrates the Unbounded Knapsack pattern.

---

## F. C++ Solution
Uses 1D Unbounded Knapsack DP where the items are perfect squares `i * i <= n`.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n * sqrt(n))` — There are `floor(sqrt(n))` perfect squares `<= n`, and for each we iterate up to `n`.
- **Auxiliary Space:** `O(n)` — For the `dp` array of size `n + 1`.
- **Total Space:** `O(n)`.

---

## H. Dry Run
`n = 12`
- Perfect squares `<= 12`: `1, 4, 9`.
- **Init:** `dp = [0, 13, 13, ..., 13]`
- **`sq = 1`:** `dp[x] = x` for `x = 0..12`.
- **`sq = 4`:**
  - `dp[4] = min(4, dp[0]+1) = 1`
  - `dp[8] = min(8, dp[4]+1) = 2`
  - `dp[12] = min(12, dp[8]+1) = 3`
- **`sq = 9`:**
  - `dp[9] = min(2, dp[0]+1) = 1`
  - `dp[10] = 2`, `dp[11] = 3`, `dp[12] = min(3, dp[3]+1) = 3`
- **Result:** `dp[12] = 3` (`4 + 4 + 4`).

---

## I. Edge Cases
- **`n = 1`**: `i = 1, sq = 1`, `dp[1] = 1`.
- **`n` is itself a perfect square** (e.g., `n = 16`): `dp[16] = min(..., dp[0] + 1) = 1`.

---

## J. Correctness Explanation
- **Invariant:** After processing all squares `1^2, 2^2, ..., k^2`, `dp[x]` equals the minimum number of squares from `{1^2, ..., k^2}` summing to `x`.
- Since `1^2 = 1` is processed first, every `x` is reachable (`dp[x] <= x`), and iterating `x` upward allows unlimited reuse of each square `i^2`.

---

## K. Additional Learning Information
- **Key Takeaway:** Many number-partitioning DP problems are Coin Change in disguise once you identify the implicit "coin denominations."
- **Pattern:** `P153 · Unbounded Knapsack / Coin Change`
- **Common Mistakes:**
  - Using greedy (subtracting the largest square `<= n`): fails on `n = 12` (greedy gives `9 + 1 + 1 + 1` = 4, optimal is `4 + 4 + 4` = 3).
- **Interview Tips:** Mention the DP solution first, then optionally note the BFS and `O(sqrt(n))` number-theory alternatives.
- **Related Concepts:** Coin Change, Integer Break, Lagrange's Four-Square Theorem.
