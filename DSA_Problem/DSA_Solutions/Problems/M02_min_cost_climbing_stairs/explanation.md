# M02: Min Cost Climbing Stairs

## A. Problem Information
- **ID:** M02 (No. 254)
- **Title:** Min Cost Climbing Stairs
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/min-cost-climbing-stairs/
- **Topic(s):** Dynamic Programming, Array
- **Pattern:** P150 · 1D DP
- **Difficulty:** Easy (Level: Foundation)

---

## B. Original Information from Excel
- **Approach:** Define the state, write the transition from smaller states, set base cases, then optimise space.
- **What You Learn:** Cost-based DP
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given an integer array `cost` where `cost[i]` is the cost of `i`-th step on a staircase. Once you pay `cost[i]`, you can either climb one or two steps. You can start from index `0` or index `1`. Return the minimum cost to reach the **top of the floor** (position `n`, just past the last element `n - 1`).

- **Input:** `vector<int>& cost`
- **Output:** `int` — minimum total cost to reach index `n`.
- **Constraints:**
  - `2 <= cost.length <= 1000`
  - `0 <= cost[i] <= 999`
- **Key Observations:**
  1. You do not pay `cost[i]` simply by landing on `i` — you pay `cost[i]` when you **leave** step `i` (to go to `i + 1` or `i + 2`).
  2. Reaching the top means reaching index `n`. You can start at index `0` or `1` with `0` initial cost (`dp[0] = 0, dp[1] = 0`).

---

## D. Intuition
To arrive at position `i` (`i >= 2`), you must have jumped either `1` step from `i - 1` (paying `cost[i - 1]`) or `2` steps from `i - 2` (paying `cost[i - 2]`). Taking the cheaper of those two options gives the optimal cost to reach `i`.

---

## E. Optimal Approach
1. **State:** `dp[i]` = minimum cost to reach step `i` (before paying `cost[i]`).
2. **Base Cases:** `dp[0] = 0`, `dp[1] = 0` (free to start at step `0` or step `1`).
3. **Transition:** For `i` from `2` to `n`:
   `dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2])`
4. **Space Optimization:** Since `dp[i]` depends only on `dp[i - 1]` and `dp[i - 2]`, keep two rolling variables `prev2 = 0` and `prev1 = 0`. Update `curr = min(prev1 + cost[i - 1], prev2 + cost[i - 2])`, shift `prev2 = prev1`, `prev1 = curr`. Return `prev1` (which equals `dp[n]`).

---

## F. C++ Solution
Space-optimized bottom-up 1D DP in `O(n)` time and `O(1)` space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M02_min_cost_climbing_stairs/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n)` where `n = cost.size()` — single pass from `2` to `n`.
- **Auxiliary Space:** `O(1)` — only three integer variables (`prev2`, `prev1`, `curr`).
- **Total Space:** `O(n)` including input `cost`, `O(1)` extra.

---

## H. Dry Run
For `cost = [10, 15, 20]` (`n = 3`):
- Initial: `prev2 = 0` (`dp[0]`), `prev1 = 0` (`dp[1]`).
- `i = 2`: `curr = min(0 + cost[1], 0 + cost[0]) = min(15, 10) = 10` -> `prev2 = 0, prev1 = 10`.
- `i = 3`: `curr = min(10 + cost[2], 0 + cost[1]) = min(30, 15) = 15` -> `prev2 = 10, prev1 = 15`.
- Return `15` (start at index `1`, pay `15`, jump `2` steps to top `3`).

---

## I. Edge Cases
1. **`n = 2` (minimum length):** `cost = [a, b]` -> returns `min(a, b)`.
2. **Zero costs:** Handled naturally; `min` picks `0` paths.
3. **Max sum:** `n <= 1000`, `cost[i] <= 999`, max total cost `<= 999,000`, fits easily in `int`.

---

## J. Correctness Explanation
By induction on `i`:
- `dp[0] = 0` and `dp[1] = 0` are exact because starting at index `0` or `1` incurs `0` cost before stepping off.
- For `i >= 2`, any path to `i` must come from `i - 1` (paying `cost[i - 1]`) or `i - 2` (paying `cost[i - 2]`). By optimal substructure, the minimum cost to reach `i` is `min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2])`. Thus `dp[n]` is the minimum cost to reach the top.

---

## K. Additional Learning Information
- **Key Takeaway:** Distinguish between "cost to land on `i`" vs "cost to leave `i`"; defining `dp[i]` as the cost to *reach* `i` makes `dp[n]` the clean answer.
- **Pattern:** 1D Cost-Minimization DP.
- **Common Mistakes:**
  - Returning `min(dp[n - 1], dp[n - 2])` when `dp[i]` was defined as cost *to reach* `i` (that would forget to pay `cost[n - 1]` or `cost[n - 2]`).
  - Initializing `dp[0] = cost[0]` instead of `0` without adjusting the recurrence.
- **Interview Tips:** Clearly state what `dp[i]` represents (cost *to reach* `i` vs cost *including* `cost[i]`) before writing the recurrence.
- **Related Concepts:** Climbing Stairs (M01), House Robber (M04), Minimum Path Sum.
