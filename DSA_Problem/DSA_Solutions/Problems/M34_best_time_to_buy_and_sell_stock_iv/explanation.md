# M34 · Best Time to Buy and Sell Stock IV

## A. Problem Information
- **ID:** M34
- **Title:** Best Time to Buy and Sell Stock IV
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/
- **Topic(s):** Dynamic Programming, State Machine, Greedy
- **Pattern:** P165 · State-Machine DP
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Track states (hold/sold/rest, transactions left) as DP dimensions; forbid illegal transitions.
- **What You Learn (Hint/Learning):** General k transactions
- **Complexity:** O(n*k)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an integer `k` and an array `prices`, find the maximum profit you can achieve with **at most `k`** transactions (buy then sell, no overlapping transactions).
- **Input / Output:** `int k`, `vector<int>& prices` (length $n$); output is an `int`.
- **Constraints:** $0 \le k \le 100$; $0 \le n \le 1000$; $0 \le \text{prices}[i] \le 1000$.
- **Key Observations:**
  - A transaction takes at least 2 days (buy on day $i$, sell on day $j > i$). Thus, at most $\lfloor n / 2 \rfloor$ profitable non-overlapping transactions can ever occur.
  - If $k \ge \lfloor n / 2 \rfloor$, the transaction limit is non-binding, so the problem reduces to Best Time to Buy and Sell Stock II (greedy sum of all positive day-to-day differences) in $O(n)$ time and $O(1)$ space.

## D. Intuition
Generalize the 2-transaction state machine from Stock III to `k` transactions:
- `buy[t]` tracks the maximum balance after buying the $t$-th stock: `buy[t] = max(buy[t], sell[t - 1] - price)`.
- `sell[t]` tracks the maximum profit after selling the $t$-th stock: `sell[t] = max(sell[t], buy[t] + price)`.

## E. Optimal Approach
1. Handle edge cases: if `n <= 1 || k <= 0`, return `0`.
2. If `k >= n / 2`, greedily sum `max(0, prices[i] - prices[i - 1])` for all `i = 1..n-1` and return.
3. Otherwise, initialize `buy(k + 1, INT_MIN)` and `sell(k + 1, 0)`.
4. For each `price` in `prices`, for `t = 1..k`:
   - `buy[t] = max(buy[t], sell[t - 1] - price)`
   - `sell[t] = max(sell[t], buy[t] + price)`
5. Return `sell[k]`.

## F. C++ Solution
Combines the $k \ge n / 2$ greedy shortcut with a space-optimized $O(k)$ state-machine DP.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M34_best_time_to_buy_and_sell_stock_iv/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \cdot \min(k, n))$ — $O(n)$ when $k \ge n/2$, otherwise $O(n \cdot k)$.
- **Auxiliary Space Complexity:** $O(\min(k, n))$ — $O(1)$ when $k \ge n/2$, otherwise $O(k)$ for `buy` and `sell`.
- **Total Space Complexity:** $O(n + \min(k, n))$.

## H. Dry Run
Input: `k = 2`, `prices = [3, 2, 6, 5, 0, 3]`.
$n = 6$, $k < 3$, so we run DP with `buy = [-inf, -inf, -inf]`, `sell = [0, 0, 0]`:
- `p=3`: `buy[1]=-3, sell[1]=0, buy[2]=-3, sell[2]=0`
- `p=2`: `buy[1]=-2, sell[1]=0, buy[2]=-2, sell[2]=0`
- `p=6`: `buy[1]=-2, sell[1]=4, buy[2]=-2, sell[2]=4`
- `p=5`: `buy[1]=-2, sell[1]=4, buy[2]=-1, sell[2]=4`
- `p=0`: `buy[1]=0, sell[1]=4, buy[2]=4, sell[2]=4`
- `p=3`: `buy[1]=0, sell[1]=4, buy[2]=4, sell[2]=7`

Result: `sell[2] = 7` (buy 2 sell 6, buy 0 sell 3).

## I. Edge Cases
- `k = 0` or `prices` empty/length 1: Returns `0`.
- Very large `k` (e.g., `k = 10^9`): Handled in $O(n)$ time and $O(1)$ space by the `k >= n / 2` shortcut.

## J. Correctness Explanation
**Invariant:** After processing day `i`, `buy[t]` and `sell[t]` hold the maximum achievable balance for holding/completed at most `t` transactions up to day `i`. Since `sell[0] = 0` and same-day buy/sell transitions are allowed, `sell[t]` is monotonically non-decreasing in `t`, so `sell[k]` captures the best profit with *at most* `k` transactions.

## K. Additional Learning Information
- **Key Takeaway:** Always check if $k \ge n / 2$ to collapse bounded-transaction stock DP into a linear greedy pass.
- **Pattern:** P165 · State-Machine DP.
- **Common Mistakes:**
  - Allocating an $O(n \cdot k)$ table when $k$ can be huge (causes MLE/TLE without the $k \ge n/2$ check).
- **Interview Tips:** Mention that for even larger $n$ and $k$, Alien's Trick (WQS binary search) can solve it in $O(n \log(\max \text{price}))$, though $O(n \cdot \min(k, n))$ is standard and optimal for these constraints.
- **Related Concepts:** Best Time to Buy and Sell Stock III (LC 123), Best Time to Buy and Sell Stock II (LC 122).
