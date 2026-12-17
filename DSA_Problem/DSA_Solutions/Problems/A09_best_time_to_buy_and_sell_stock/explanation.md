# A09 · Best Time to Buy and Sell Stock

## A. Problem Information
- **ID**: A09
- **Title**: Best Time to Buy and Sell Stock
- **Platform**: LeetCode
- **URL**: https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
- **Topic(s)**: A Arrays and Hashing
- **Primary Pattern**: P06 · Kadane's Algorithm
- **Secondary Patterns**: -
- **Level / Difficulty**: Foundation / Easy

## B. Original Information from Excel
- **Approach**: At each index choose: extend the running subarray or restart here. Initialise from a[0] so all-negative input works.
- **What You Learn (Hint / Learning)**: Track running minimum
- **Complexity**: O(n), O(1)
- **Link Note**: Not provided in Excel.
- **My Notes**: Not provided in Excel.

## C. Problem Understanding
- **What it asks**: Given an array `prices` where `prices[i]` is the stock price on day `i`, find the maximum profit from buying on one day `i` and selling on a later day `j > i`. If no profit is possible, return `0`.
- **Input / Output**:
  - Input: `vector<int>& prices`.
  - Output: `int` (maximum profit `>= 0`).
- **Constraints**:
  - `1 <= prices.length <= 10^5`
  - `0 <= prices[i] <= 10^4`
- **Key Observations**:
  - If we sell on day `i`, the best day to have bought is the day with the minimum price in `[0, i - 1]`.
  - Equivalently, `prices[j] - prices[i]` is the sum of daily changes `prices[k] - prices[k - 1]` for `k = i + 1..j`, so finding the max profit is equivalent to Kadane's maximum subarray sum on the daily difference array (clamped at `0`).

## D. Intuition
As we move day by day, we only need to remember the lowest price seen so far (`minPrice`). On each day `i`, selling at `prices[i]` yields `prices[i] - minPrice`; we update our best profit and then update `minPrice` if today's price is even lower.

## E. Optimal Approach
1. Initialize `minPrice = prices[0]` and `bestProfit = 0`.
2. Loop `i` from `1` to `prices.size() - 1`:
   - `bestProfit = max(bestProfit, prices[i] - minPrice)`
   - `minPrice = min(minPrice, prices[i])`
3. Return `bestProfit`.

- **Data Structures**: Two scalar `int` variables.
- **Alternatives & Trade-offs**:
  - *Kadane's on differences*: Maintain `cur = max(0, cur + prices[i] - prices[i - 1])` and `best = max(best, cur)`. Same $O(n)$ time and $O(1)$ space.
  - *Brute Force (`O(n^2)` time, `O(1)` space)*: Check all pairs `(i, j)` with `i < j`; TLE for `n = 10^5`.

## F. C++ Solution
Tracks the running `minPrice` and updates `bestProfit` in a single pass. See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A09_best_time_to_buy_and_sell_stock/solution.cpp).

## G. Complexity Analysis
- **Time Complexity**: $O(n)$ — single pass over `prices`.
- **Auxiliary Space Complexity**: $O(1)$ — constant extra variables.
- **Total Space Complexity**: $O(n)$ — including `prices`.

## H. Dry Run
Input: `prices = [7, 1, 5, 3, 6, 4]`
- Init: `minPrice = 7`, `bestProfit = 0`
- `i = 1` (`1`): `bestProfit = max(0, -6) = 0`, `minPrice = 1`
- `i = 2` (`5`): `bestProfit = max(0, 4) = 4`, `minPrice = 1`
- `i = 3` (`3`): `bestProfit = max(4, 2) = 4`, `minPrice = 1`
- `i = 4` (`6`): `bestProfit = max(4, 5) = 5`, `minPrice = 1`
- `i = 5` (`4`): `bestProfit = max(5, 3) = 5`, `minPrice = 1`
- Return `5`.

## I. Edge Cases
- **Strictly decreasing prices** (`[7, 6, 4, 3, 1]`): `bestProfit` stays `0`, returns `0`.
- **Single day** (`[5]`): Loop doesn't run, returns `0`.
- **All equal prices** (`[3, 3, 3]`): Returns `0`.

## J. Correctness Explanation
- **Invariant**: Before processing index `i`, `minPrice` equals $\min_{0 \le k < i} \text{prices}[k]$, and `bestProfit` equals $\max(0, \max_{0 \le a < b < i} (\text{prices}[b] - \text{prices}[a]))$.
- At step `i`, `prices[i] - minPrice` is the maximum profit achievable when selling on day `i`. Taking `max(bestProfit, prices[i] - minPrice)` extends the invariant to `0..i`.

## K. Additional Learning Information
- **Key Takeaway**: Single-pass min-tracking (and its equivalent Kadane's formulation on differences) solves 1-transaction stock profit in $O(n)$ time and $O(1)$ space.
- **Pattern**: P06 · Kadane's Algorithm.
- **Common Mistakes**: Initializing `minPrice = 0` instead of `prices[0]` (or `INT_MAX`), or allowing selling before buying.
- **Interview Tips**: Be ready to extend this to Best Time to Buy and Sell Stock II (unlimited transactions → greedy sum of positive rises) and III/IV (DP with `k` transactions).
- **Related Concepts**: Maximum Subarray (Kadane's Algorithm), Best Time to Buy and Sell Stock II–IV.
