# M25 · Best Time to Buy and Sell Stock with Cooldown

## A. Problem Information
- **ID:** M25 (`num_id`: 277)
- **Title:** Best Time to Buy and Sell Stock with Cooldown
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/
- **Topic(s):** Dynamic Programming, State Machine
- **Pattern:** P165 · State-Machine DP
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `Track states (hold/sold/rest, transactions left) as DP dimensions; forbid illegal transitions.`
- **Hint / What You Learn:** State machine
- **Complexity:** `O(n*k)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
You are given an array `prices` where `prices[i]` is the price of a given stock on the `i`-th day.
Find the maximum profit you can achieve. You may complete as many transactions as you like (i.e., buy one and sell one share of the stock multiple times) with the following restrictions:
- After you sell your stock, you cannot buy stock on the next day (i.e., cooldown one day).
- You may not engage in multiple transactions simultaneously (you must sell before buying again).

- **Input:** `prices` (`1 <= prices.length <= 5000`, `0 <= prices[i] <= 1000`).
- **Output:** Maximum achievable profit as an integer.
- **Key Observations:**
  - At the end of any day, your portfolio is in one of three mutually exclusive states: holding a stock (`hold`), just sold a stock today (`sold`), or not holding and eligible to buy tomorrow (`rest`).
  - The 1-day cooldown constraint simply forbids transitioning directly from `sold` to `hold` on the next day; you must pass through `rest`.

## D. Intuition
Model the problem as a 3-state finite state machine advancing day by day:
- **`hold`:** You end the day owning 1 share. Either you already held it yesterday (`hold`), or you were in `rest` yesterday and bought today (`rest - prices[i]`).
- **`sold`:** You end the day having just sold today. You must have been in `hold` yesterday (`hold + prices[i]`).
- **`rest`:** You end the day owning 0 shares without selling today. Either you were in `rest` yesterday (`rest`), or you were in `sold` yesterday and cooled down today (`prev_sold`).

## E. Optimal Approach
1. Initialize day `0` states: `hold = -prices[0]`, `sold = 0`, `rest = 0`.
2. For each day `i` from `1` to `n - 1`:
   - Save `prev_sold = sold`.
   - `sold = hold + prices[i]` (using yesterday's `hold`).
   - `hold = max(hold, rest - prices[i])` (using yesterday's `hold` and `rest`).
   - `rest = max(rest, prev_sold)` (using yesterday's `rest` and `sold`).
3. Return `max(sold, rest)` (you never want to end holding a stock when prices are non-negative).

## F. C++ Solution
Maintains the three state variables (`hold`, `sold`, `rest`) in `O(1)` space over a single pass.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M25_best_time_to_buy_and_sell_stock_with_cooldown/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)`, where `n = prices.size()`, as each day is processed in `O(1)` time.
- **Auxiliary Space Complexity:** `O(1)` for the three state variables.
- **Total Space Complexity:** `O(n)` including the input array.

## H. Dry Run
Let `prices = [1, 2, 3, 0, 2]`.
- Day 0 (`price = 1`): `hold = -1`, `sold = 0`, `rest = 0`.
- Day 1 (`price = 2`): `sold = -1 + 2 = 1`, `hold = max(-1, 0 - 2) = -1`, `rest = max(0, 0) = 0`.
- Day 2 (`price = 3`): `sold = -1 + 3 = 2`, `hold = max(-1, 0 - 3) = -1`, `rest = max(0, 1) = 1`.
- Day 3 (`price = 0`): `sold = -1 + 0 = -1`, `hold = max(-1, 1 - 0) = 1`, `rest = max(1, 2) = 2`.
- Day 4 (`price = 2`): `sold = 1 + 2 = 3`, `hold = max(1, 2 - 2) = 1`, `rest = max(2, -1) = 2`.
Result: `max(3, 2) = 3` (buy at 1, sell at 2, cooldown, buy at 0, sell at 2).

## I. Edge Cases
- Single day (`prices = [5]`): loop does not run, returns `max(0, 0) = 0`.
- Strictly decreasing prices (`[5, 4, 3, 2, 1]`): `rest` stays `0`, returns `0`.
- Zero prices (`[0, 0, 0]`): returns `0`.

## J. Correctness Explanation
By induction on day `i`:
- At day `0`, holding costs `prices[0]`, selling isn't possible (0 profit), and resting yields 0.
- At day `i`, every valid sequence of actions ending on day `i` ends in one of the three states:
  - Holding a share: either kept from `i - 1` or bought on day `i` from `rest` (cannot buy from `sold` due to cooldown).
  - Just sold on day `i`: must have held on `i - 1`.
  - Resting on day `i`: either rested on `i - 1` or cooled down from `sold` on `i - 1`.
- Saving `prev_sold` and computing `sold` before updating `hold` ensures all transitions read strictly from day `i - 1`'s values.

## K. Additional Learning Information
- **Key Takeaway:** State-machine DP cleanly encodes cooldowns and transaction constraints as forbidden edges between states.
- **Pattern:** P165 · State-Machine DP.
- **Common Mistakes:** Updating `sold` and `rest` in an order that overwrites `sold` before `rest` reads it, or allowing `sold -> hold` directly.
- **Interview Tips:** Draw the 3-node state transition diagram (`hold`, `sold`, `rest`) before writing code; the recurrence follows directly from the incoming edges of each node.
- **Related Concepts:** Stock II (no cooldown), Stock with Transaction Fee, Stock III/IV (at most `k` transactions).
