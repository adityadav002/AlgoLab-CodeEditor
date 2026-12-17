# M26 · Best Time to Buy and Sell Stock with Transaction Fee

## A. Problem Information
- **ID:** M26 (`num_id`: 278)
- **Title:** Best Time to Buy and Sell Stock with Transaction Fee
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/
- **Topic(s):** Dynamic Programming, State Machine, Greedy
- **Pattern:** P165 · State-Machine DP
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `Track states (hold/sold/rest, transactions left) as DP dimensions; forbid illegal transitions.`
- **Hint / What You Learn:** Hold/free states
- **Complexity:** `O(n*k)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
You are given an array `prices` where `prices[i]` is the price of a given stock on the `i`-th day, and an integer `fee` representing a transaction fee.
Find the maximum profit you can achieve. You may complete as many transactions as you like, but you need to pay the transaction fee for each transaction.
- You may not engage in multiple transactions simultaneously (you must sell the stock before you buy again).
- The transaction fee is only charged once for each stock purchase and sale.

- **Input:** `prices` (`1 <= prices.length <= 5 * 10^4`, `1 <= prices[i] < 5 * 10^4`), `fee` (`0 <= fee < 5 * 10^4`).
- **Output:** Maximum achievable profit as an integer.
- **Key Observations:**
  - Without cooldown, we only need two states: holding a stock (`hold`) and not holding a stock (`cash` / free).
  - The transaction fee can be deducted either when selling or when buying (we deduct `fee` on sell).

## D. Intuition
At the end of each day `i`, we either hold one share (`hold`) or hold zero shares (`cash`).
- To end day `i` in `cash`, we either stayed in `cash` from yesterday or sold yesterday's share today for `prices[i] - fee`.
- To end day `i` in `hold`, we either stayed in `hold` from yesterday or bought a share today using yesterday's `cash` (`prev_cash - prices[i]`).

## E. Optimal Approach
1. Initialize `hold = -prices[0]` and `cash = 0`.
2. For each day `i` from `1` to `n - 1`:
   - `prev_cash = cash`
   - `cash = max(cash, hold + prices[i] - fee)`
   - `hold = max(hold, prev_cash - prices[i])`
3. Return `cash`.

*(Note: Using `long long` for `hold` and `cash` prevents any intermediate overflow if prices/fees are large.)*

## F. C++ Solution
Uses two `long long` state variables (`hold` and `cash`) in a single `O(n)` pass with `O(1)` auxiliary space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M26_best_time_to_buy_and_sell_stock_with_transaction_fee/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)`, where `n = prices.size()`.
- **Auxiliary Space Complexity:** `O(1)`.
- **Total Space Complexity:** `O(n)` including the input array.

## H. Dry Run
Let `prices = [1, 3, 2, 8, 4, 9]`, `fee = 2`.
- Day 0 (`1`): `hold = -1`, `cash = 0`
- Day 1 (`3`): `cash = max(0, -1 + 3 - 2) = 0`, `hold = max(-1, 0 - 3) = -1`
- Day 2 (`2`): `cash = max(0, -1 + 2 - 2) = 0`, `hold = max(-1, 0 - 2) = -1`
- Day 3 (`8`): `cash = max(0, -1 + 8 - 2) = 5`, `hold = max(-1, 0 - 8) = -1`
- Day 4 (`4`): `cash = max(5, -1 + 4 - 2) = 5`, `hold = max(-1, 5 - 4) = 1`
- Day 5 (`9`): `cash = max(5, 1 + 9 - 2) = 8`, `hold = max(1, 5 - 9) = 1`
Result: `cash = 8` (buy at 1, sell at 8 -> profit 5; buy at 4, sell at 9 -> profit 3; total 8).

## I. Edge Cases
- Single day (`prices.size() == 1`): returns `0`.
- `fee == 0`: reduces to Stock II (unlimited free transactions).
- `fee` larger than any price difference (`prices = [1, 3, 2]`, `fee = 5`): `cash` remains `0`.

## J. Correctness Explanation
By induction on day `i`, `cash` is the maximum profit achievable on days `0..i` ending with 0 shares, and `hold` is the maximum profit achievable on days `0..i` ending with 1 share.
Note that buying and selling on the same day `i` yields `prev_cash - prices[i] + prices[i] - fee = prev_cash - fee <= prev_cash` (since `fee >= 0`), so even without `prev_cash` saving, same-day round-trip is never optimal. Saving `prev_cash` keeps the transition strictly from day `i - 1` to day `i`.

## K. Additional Learning Information
- **Key Takeaway:** Two-state DP (`hold` / `cash`) handles unlimited stock transactions with arbitrary transaction fees in `O(n)` time and `O(1)` space.
- **Pattern:** P165 · State-Machine DP.
- **Common Mistakes:** Deducting `fee` on both buy and sell (double-counting the fee), or forgetting that `cash` is always `>= hold` at the end since prices are positive.
- **Interview Tips:** Mention that you can charge `fee` either on buy or on sell, and both yield the exact same optimal `cash` at the end.
- **Related Concepts:** Best Time to Buy and Sell Stock II, Stock with Cooldown, Stock III/IV.
