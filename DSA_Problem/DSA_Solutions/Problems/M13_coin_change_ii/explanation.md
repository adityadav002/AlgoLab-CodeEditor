# M13 — Coin Change II

## A. Problem Information
- **ID:** M13 (Num ID: 265)
- **Title:** Coin Change II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/coin-change-ii/
- **Topic(s):** Dynamic Programming, Array
- **Primary Pattern:** P153 · Unbounded Knapsack / Coin Change
- **Secondary Patterns:** -
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Items reusable; iterate capacity UPWARD; loop order decides combinations vs permutations.`
- **What You Learn:** `Combinations vs permutations`
- **Complexity:** `O(n*W)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money. Return the **number of combinations** that make up that amount. If that amount of money cannot be made up by any combination of the coins, return `0`. You may assume that you have an infinite number of each kind of coin.

- **Input:** `int amount`, `vector<int>& coins`
- **Output:** `int` — number of distinct combinations (order does not matter).
- **Constraints:**
  - `1 <= coins.length <= 300`
  - `1 <= coins[i] <= 5000`
  - All the values of `coins` are **unique**.
  - `0 <= amount <= 5000`
  - The answer is guaranteed to fit into a signed 32-bit integer.
- **Key Observations:**
  - We want **combinations** (`1 + 2` and `2 + 1` are the same), NOT permutations.
  - Although the final answer `dp[amount]` fits in a 32-bit signed `int`, intermediate counts for other amounts `a < amount` in some test cases can exceed `INT_MAX`. Using `uint64_t` for `dp` prevents signed integer overflow.

---

## D. Intuition
In Unbounded Knapsack counting, the **loop order** determines whether we count combinations or permutations:
- **Outer loop = coins, Inner loop = amount (upward):** We process coins one by one in a fixed order (`coin_0`, then `coin_1`, ...). Every combination is formed in non-decreasing coin-index order, so `{1, 2}` is counted once and `{2, 1}` is never generated. This counts **combinations**.
- **Outer loop = amount, Inner loop = coins:** At each amount `a`, any coin can be appended last, so `{1, 2}` and `{2, 1}` are both counted. This counts **permutations** (like Combination Sum IV).

---

## E. Optimal Approach
1. Create `vector<uint64_t> dp(amount + 1, 0)`.
2. Base case: `dp[0] = 1` (1 way to make amount 0: use no coins).
3. Outer loop over each `coin` in `coins`:
   - Inner loop `a` from `coin` to `amount` (upward):
     - `dp[a] += dp[a - coin];`
4. Return `static_cast<int>(dp[amount])`.

---

## F. C++ Solution
Uses 1D `uint64_t` DP with `coins` in the outer loop and `amount` iterated upward in the inner loop.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n * amount)` where `n = coins.size()`.
- **Auxiliary Space:** `O(amount)` for the `dp` array of size `amount + 1`.
- **Total Space:** `O(n + amount)`.

---

## H. Dry Run
`amount = 5`, `coins = [1, 2, 5]`
- **Init:** `dp = [1, 0, 0, 0, 0, 0]`
- **Coin `1`:** `dp = [1, 1, 1, 1, 1, 1]`
- **Coin `2`:**
  - `a=2`: `dp[2] += dp[0] -> 2`
  - `a=3`: `dp[3] += dp[1] -> 2`
  - `a=4`: `dp[4] += dp[2] -> 3`
  - `a=5`: `dp[5] += dp[3] -> 3`
  - `dp = [1, 1, 2, 2, 3, 3]`
- **Coin `5`:**
  - `a=5`: `dp[5] += dp[0] -> 4`
- **Result:** `dp[5] = 4` (`5`, `2+2+1`, `2+1+1+1`, `1+1+1+1+1`).

---

## I. Edge Cases
- **`amount == 0`**: Returns `1` (the empty combination).
- **No coin `<= amount`**: Loops do nothing; returns `0` for `amount > 0`.
- **Large intermediate counts**: Handled safely via `uint64_t`.

---

## J. Correctness Explanation
- **Invariant:** After processing the first `k` coins, `dp[a]` holds the exact number of multisets (combinations) drawn from `coins[0..k-1]` whose sum is `a`.
- **Inductive Step:** When adding `coin_k`, any multiset summing to `a` using `coins[0..k]` either uses `0` copies of `coin_k` (already counted in `dp[a]`) or uses `>= 1` copies of `coin_k` (bijectively obtained by adding one `coin_k` to a multiset from `coins[0..k]` summing to `a - coin_k`, which is `dp[a - coin_k]` because `a` is iterated upward).

---

## K. Additional Learning Information
- **Key Takeaway:** Outer loop over items = **combinations**; outer loop over capacity/amount = **permutations**.
- **Pattern:** `P153 · Unbounded Knapsack / Coin Change`
- **Common Mistakes:**
  - Swapping the two loops and accidentally counting permutations.
  - Using `int` for `dp` and hitting signed integer overflow on intermediate `dp[a]` states.
- **Interview Tips:** Be ready to explain why swapping the loops changes combinations to permutations.
- **Related Concepts:** Coin Change (min count), Combination Sum IV (permutations).
