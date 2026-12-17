# M12 — Coin Change

## A. Problem Information
- **ID:** M12 (Num ID: 264)
- **Title:** Coin Change
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/coin-change/
- **Topic(s):** Dynamic Programming, Breadth-First Search, Array
- **Primary Pattern:** P153 · Unbounded Knapsack / Coin Change
- **Secondary Patterns:** -
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Items reusable; iterate capacity UPWARD; loop order decides combinations vs permutations.`
- **What You Learn:** `Min-count unbounded`
- **Complexity:** `O(n*W)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money. Return the **fewest number of coins** that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return `-1`. You may assume that you have an **infinite number** of each kind of coin.

- **Input:** `vector<int>& coins`, `int amount`
- **Output:** `int` — minimum number of coins, or `-1` if impossible.
- **Constraints:**
  - `1 <= coins.length <= 12`
  - `1 <= coins[i] <= 2^31 - 1`
  - `0 <= amount <= 10^4`
- **Key Observations:**
  - Each coin can be used an unlimited number of times (Unbounded Knapsack).
  - Greedy (always picking the largest coin `<= remaining`) does **not** work in general (e.g., `coins = [1, 3, 4]`, `amount = 6`: greedy picks `4 + 1 + 1` = 3 coins, optimal is `3 + 3` = 2 coins).
  - `coins[i]` can be as large as `2^31 - 1`, so we must avoid adding to `INT_MAX` or indexing out of bounds. Using `INF = amount + 1` prevents overflow.

---

## D. Intuition
Let `dp[a]` be the minimum number of coins needed to form amount `a`.
- Base case: `dp[0] = 0` (0 coins needed for amount 0).
- Transition: To form amount `a`, if the last coin used is `coin` (with `coin <= a`), we need `1 + dp[a - coin]` coins. Taking the minimum over all valid coins:
  $$\text{dp}[a] = \min_{\text{coin} \le a} (1 + \text{dp}[a - \text{coin}])$$
Because coins are reusable, we iterate `a` **upward** from `coin` to `amount` so that `dp[a - coin]` may already include the current `coin`.

---

## E. Optimal Approach
1. Set `INF = amount + 1` (since the smallest coin is `>= 1`, any valid combination uses at most `amount` coins).
2. Create `vector<int> dp(amount + 1, INF)` and set `dp[0] = 0`.
3. For each `coin` in `coins`:
   - If `coin > amount`, skip it.
   - For `a = coin` to `amount` (iterating upward):
     - `dp[a] = min(dp[a], dp[a - coin] + 1)`
4. Return `dp[amount] > amount ? -1 : dp[amount]`.

**Alternatives:**
- BFS starting from `0` (or `amount`) treating amounts as nodes and coins as edges also finds the shortest path in `O(n * amount)` time, and can terminate early when `amount` is reached, though 1D DP is simpler and has lower constant overhead.

---

## F. C++ Solution
Uses 1D bottom-up Unbounded Knapsack DP with `INF = amount + 1` to avoid integer overflow.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n * amount)` where `n = coins.size()`. Each coin iterates up to `amount` states in `O(1)` time.
- **Auxiliary Space:** `O(amount)` for the `dp` array of size `amount + 1`.
- **Total Space:** `O(n + amount)`.

---

## H. Dry Run
`coins = [1, 2, 5]`, `amount = 6`, `INF = 7`
- **Init:** `dp = [0, 7, 7, 7, 7, 7, 7]`
- **Coin `1`:** `dp = [0, 1, 2, 3, 4, 5, 6]`
- **Coin `2`:**
  - `a=2`: `min(2, dp[0]+1) = 1`
  - `a=3`: `min(3, dp[1]+1) = 2`
  - `a=4`: `min(4, dp[2]+1) = 2`
  - `a=5`: `min(5, dp[3]+1) = 3`
  - `a=6`: `min(6, dp[4]+1) = 3`
  - `dp = [0, 1, 1, 2, 2, 3, 3]`
- **Coin `5`:**
  - `a=5`: `min(3, dp[0]+1) = 1`
  - `a=6`: `min(3, dp[1]+1) = 2`
  - `dp = [0, 1, 1, 2, 2, 1, 2]`
- **Result:** `dp[6] = 2` (`5 + 1`).

---

## I. Edge Cases
- **`amount == 0`**: `dp[0] = 0`, loops don't run, returns `0`.
- **Impossible amount** (e.g. `coins = [2]`, `amount = 3`): `dp[3]` remains `INF = 4 > 3`, returns `-1`.
- **Coin larger than `amount`** (e.g. `coins = [2147483647]`, `amount = 2`): Skipped safely without overflow or out-of-bounds access.

---

## J. Correctness Explanation
- **Invariant:** After processing the first `k` coins, `dp[a]` equals the minimum number of coins from `coins[0..k-1]` summing to `a` (or `INF` if impossible).
- **Inductive Step:** When processing `coin`, iterating `a` from `coin` to `amount` ensures `dp[a - coin]` already reflects the minimum using `coins[0..k-1]` **plus any number of copies of `coin`**. Thus `dp[a - coin] + 1` considers all ways to use at least one `coin`, and `min(dp[a], dp[a - coin] + 1)` considers both using 0 copies and `>= 1` copies.

---

## K. Additional Learning Information
- **Key Takeaway:** Unbounded knapsack iterates capacity **upward**, and using `INF = amount + 1` prevents `INT_MAX + 1` overflow.
- **Pattern:** `P153 · Unbounded Knapsack / Coin Change`
- **Common Mistakes:**
  - Using `INT_MAX` as `INF` and doing `dp[a - coin] + 1`, which causes signed integer overflow.
  - Using a greedy approach.
- **Interview Tips:** Explain why greedy fails with a counterexample (`[1, 3, 4]`, target `6`).
- **Related Concepts:** Coin Change II, Perfect Squares, Combination Sum IV.
