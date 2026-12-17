# K04 · Best Time to Buy and Sell Stock II

## A. Problem Information
- **ID:** K04
- **Title:** Best Time to Buy and Sell Stock II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/
- **Topic(s):** Greedy, Array, Dynamic Programming
- **Pattern:** P126 · Sorting-Based Greedy
- **Difficulty:** Medium (Level: Easy)

## B. Original Information from Excel
- **Approach:** Find the sort key that makes the local choice safe; test it against a small counterexample.
- **What You Learn (Hint / Learning):** Collect every gain
- **Complexity:** O(n log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `prices` where `prices[i]` is the price of a stock on day `i`, you may buy and/or sell the stock on each day (holding at most one share at a time; you can even buy and sell on the same day). Return the maximum total profit achievable.

- **Input:** `vector<int>& prices`.
- **Output:** `int` — maximum profit.
- **Constraints:**
  - `1 <= prices.length <= 3 * 10^4`
  - `0 <= prices[i] <= 10^4`
- **Key Observations:**
  - There is no transaction fee and no limit on the number of transactions.
  - Any multi-day upward trend `[p_a, p_{a+1}, ..., p_b]` has total gain `p_b - p_a = (p_{a+1} - p_a) + (p_{a+2} - p_{a+1}) + ... + (p_b - p_{b-1})`.

## D. Intuition
Since there are no transaction fees and you can buy and sell on the same day, you never lose anything by capturing every single upward price step from day `i - 1` to day `i`. Buying at a valley `p_a` and selling at a peak `p_b` gives the exact same profit as summing all positive daily differences between `a` and `b`, while skipping all negative daily differences.

## E. Optimal Approach
1. Initialize `profit = 0`.
2. For `i = 1` to `prices.size() - 1`:
   - If `prices[i] > prices[i - 1]`, add `prices[i] - prices[i - 1]` to `profit`.
3. Return `profit`.

**Alternative:** Valley-peak tracking or 2-state DP (`hold`, `cash`), both also $O(n)$ time and $O(1)$ space, but summing positive adjacent differences is the cleanest formulation.

## F. C++ Solution
Iterates once over `prices` and accumulates every positive adjacent difference `prices[i] - prices[i - 1]`.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K04_best_time_to_buy_and_sell_stock_ii/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ where $n = \text{prices.size()}$ (faster than the $O(n \log n)$ template note in Excel since no sorting is involved).
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(n)$ including input storage, $O(1)$ extra.

## H. Dry Run
Input: `prices = [7, 1, 5, 3, 6, 4]`
1. `i = 1`: `1 > 7`? No. `profit = 0`.
2. `i = 2`: `5 > 1` -> `profit += 4` (`4`).
3. `i = 3`: `3 > 5`? No. `profit = 4`.
4. `i = 4`: `6 > 3` -> `profit += 3` (`7`).
5. `i = 5`: `4 > 6`? No. `profit = 7`.
Return `7`.

## I. Edge Cases
- **Single day (`n = 1`):** Loop doesn't run, returns `0`.
- **Strictly decreasing prices (`[5, 4, 3, 2, 1]`):** No positive gains, returns `0`.
- **Strictly increasing prices (`[1, 2, 3, 4, 5]`):** Captures `(2-1)+(3-2)+(4-3)+(5-4) = 4`.
- **Flat prices (`[3, 3, 3]`):** Returns `0`.

## J. Correctness Explanation
Any valid sequence of disjoint transactions `[b_k, s_k]` (with `b_k < s_k <= b_{k+1}`) has total profit $\sum_k (p_{s_k} - p_{b_k}) = \sum_k \sum_{i = b_k + 1}^{s_k} (p_i - p_{i-1}) \le \sum_{i=1}^{n-1} \max(0, p_i - p_{i-1})$. Since the upper bound $\sum_{i=1}^{n-1} \max(0, p_i - p_{i-1})$ is achieved by buying on every day `i - 1` where `p_i > p_{i-1}` and selling on day `i`, it is the exact maximum profit.

## K. Additional Learning Information
- **Key Takeaway:** Telescoping sums turn unrestricted buy/sell into a one-pass accumulation of positive adjacent differences.
- **Pattern:** P126 · Sorting-Based Greedy (Greedy Peak-Valley).
- **Common Mistakes:**
  - Trying to find global min/max like Stock I (which misses multiple upswings).
  - Overcomplicating with DP when there is no fee or cooldown.
- **Interview Tips:** Mention how this changes if there is a transaction fee (Stock with Fee -> DP) or a cooldown (Stock with Cooldown -> DP) or at most `k` transactions (Stock IV -> DP).
- **Related Concepts:** Best Time to Buy and Sell Stock I / III / IV, Stock with Cooldown / Transaction Fee.
