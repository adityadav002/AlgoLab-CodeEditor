# M33 · Best Time to Buy and Sell Stock III

## A. Problem Information
- **ID:** M33
- **Title:** Best Time to Buy and Sell Stock III
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/
- **Topic(s):** Dynamic Programming, State Machine
- **Pattern:** P165 · State-Machine DP
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Track states (hold/sold/rest, transactions left) as DP dimensions; forbid illegal transitions.
- **What You Learn (Hint/Learning):** Fixed transaction count
- **Complexity:** O(n*k)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an array `prices` where `prices[i]` is the price of a given stock on the $i$-th day, find the maximum profit you can achieve with **at most two** transactions. You may not engage in multiple transactions simultaneously (must sell before buying again).
- **Input / Output:** `vector<int>& prices` of length $n$; output is an `int`.
- **Constraints:** $1 \le n \le 10^5$; $0 \le \text{prices}[i] \le 10^5$.
- **Key Observations:**
  - At most 2 transactions means we can track 4 sequential states at any day:
    1. `buy1`: max profit after buying the 1st stock.
    2. `sell1`: max profit after selling the 1st stock.
    3. `buy2`: max profit after buying the 2nd stock.
    4. `sell2`: max profit after selling the 2nd stock.
  - Performing 0 or 1 transaction is implicitly allowed because `sell1 >= 0` and `sell2 >= sell1` (buying and selling on the same day yields 0 net change).

## D. Intuition
On each day with price `p`, we can transition through the 4 states in order:
- `buy1 = max(buy1, -p)` (either keep holding 1st stock, or buy today).
- `sell1 = max(sell1, buy1 + p)` (either stay flat after 1st sale, or sell 1st stock today).
- `buy2 = max(buy2, sell1 - p)` (either keep holding 2nd stock, or buy 2nd stock using profit from `sell1`).
- `sell2 = max(sell2, buy2 + p)` (either stay flat after 2nd sale, or sell 2nd stock today).

## E. Optimal Approach
1. Initialize `buy1 = INT_MIN, sell1 = 0, buy2 = INT_MIN, sell2 = 0`.
2. For each `price` in `prices`:
   - Update `buy1`, `sell1`, `buy2`, `sell2` in that exact order.
3. Return `sell2`.

## F. C++ Solution
Uses 4 scalar state variables for $O(n)$ time and $O(1)$ space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M33_best_time_to_buy_and_sell_stock_iii/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — single pass over `prices` ($k = 2$ is constant).
- **Auxiliary Space Complexity:** $O(1)$ — 4 integer variables.
- **Total Space Complexity:** $O(n)$ including input array.

## H. Dry Run
Input: `prices = [3, 3, 5, 0, 0, 3, 1, 4]`.
- `p=3`: `buy1=-3, sell1=0, buy2=-3, sell2=0`
- `p=3`: `buy1=-3, sell1=0, buy2=-3, sell2=0`
- `p=5`: `buy1=-3, sell1=2, buy2=-3, sell2=2`
- `p=0`: `buy1=0, sell1=2, buy2=2, sell2=2`
- `p=0`: `buy1=0, sell1=2, buy2=2, sell2=2`
- `p=3`: `buy1=0, sell1=3, buy2=2, sell2=5`
- `p=1`: `buy1=0, sell1=3, buy2=2, sell2=5`
- `p=4`: `buy1=0, sell1=4, buy2=2, sell2=6`

Result: `6` (buy at 0, sell at 3; buy at 1, sell at 4).

## I. Edge Cases
- Strictly decreasing prices `[7, 6, 4, 3, 1]`: `sell2` remains `0`.
- Single day `[5]`: `sell2` remains `0`.
- Only 1 profitable transaction `[1, 2, 3, 4, 5]`: `sell2 = 4` (same as `sell1`).

## J. Correctness Explanation
**Invariant:** After processing day `i`, `buy1`, `sell1`, `buy2`, `sell2` represent the maximum achievable balance in each of the 4 states using prices `0..i` (where a zero-profit same-day buy/sell acts as a no-op transition from `sell1` to `sell2`, ensuring `sell2` is always the maximum over 0, 1, or 2 transactions).

## K. Additional Learning Information
- **Key Takeaway:** Fixed small transaction limits ($k = 2$) reduce to a constant number of state-machine variables in $O(1)$ space.
- **Pattern:** P165 · State-Machine DP.
- **Common Mistakes:**
  - Initializing `buy1 = 0` instead of `INT_MIN` (which would falsely assume you can sell without buying).
- **Interview Tips:** Show how this is the $k = 2$ specialization of Best Time to Buy and Sell Stock IV (LC 188).
- **Related Concepts:** Best Time to Buy and Sell Stock I/II/IV, Stock with Cooldown (LC 309), Stock with Transaction Fee (LC 714).
