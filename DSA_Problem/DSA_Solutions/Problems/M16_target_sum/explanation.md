# M16 — Target Sum

## A. Problem Information
- **ID:** M16 (Num ID: 268)
- **Title:** Target Sum
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/target-sum/
- **Topic(s):** Dynamic Programming, Backtracking, Array
- **Primary Pattern:** P152 · 0/1 Knapsack
- **Secondary Patterns:** P154 · Subset Sum
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Take/skip each item once; the 1-D version iterates capacity DOWNWARD.`
- **What You Learn:** `Reduce to subset sum`
- **Complexity:** `O(n*W)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given an integer array `nums` and an integer `target`. You want to build an **expression** out of `nums` by adding one of the symbols `'+'` and `'-'` before each integer in `nums` and then concatenate all the integers. Return the number of different expressions that evaluate to `target`.

- **Input:** `vector<int>& nums`, `int target`
- **Output:** `int` — number of sign assignments summing to `target`.
- **Constraints:**
  - `1 <= nums.length <= 20`
  - `0 <= nums[i] <= 1000`
  - `0 <= sum(nums[i]) <= 1000`
  - `-1000 <= target <= 1000`
- **Key Observations:**
  - `nums[i]` can be `0`, and `target` can be negative!
  - Let $P$ be the sum of numbers assigned `'+'`, and $N$ be the sum of numbers assigned `'-'`.
  - $P + N = \text{totalSum}$ and $P - N = \text{target}$.
  - Adding these two equations: $2P = \text{totalSum} + \text{target} \implies P = \frac{\text{totalSum} + \text{target}}{2}$.
  - Thus, the problem reduces to counting subsets of `nums` with sum equal to $P$ (0/1 Knapsack counting)!

---

## D. Intuition
Instead of tracking negative sums in a shifted 2D DP table, we transform the problem algebraically into Subset Sum Count:
1. If `abs(target) > totalSum`, it is impossible (even all `+` or all `-` cannot reach `target`).
2. If `(totalSum + target)` is odd, $P$ is not an integer, so 0 ways exist.
3. Otherwise, we count how many subsets of `nums` sum to `subsetTarget = (totalSum + target) / 2` using 1D 0/1 Knapsack DP (iterating downward).

---

## E. Optimal Approach
1. Compute `totalSum = accumulate(nums.begin(), nums.end(), 0)`.
2. If `abs(target) > totalSum || (totalSum + target) % 2 != 0`, return `0`.
3. Compute `subsetTarget = (totalSum + target) / 2`.
4. Initialize `vector<int> dp(subsetTarget + 1, 0)` with `dp[0] = 1`.
5. For each `num` in `nums`:
   - Loop `s` from `subsetTarget` down to `num`:
     - `dp[s] += dp[s - num];`
6. Return `dp[subsetTarget]`.

*(Note: When `num == 0`, the downward loop reaches `s = 0` and does `dp[s] += dp[s]`, correctly doubling the number of ways since `+0` and `-0` are two distinct sign assignments.)*

---

## F. C++ Solution
Reduces the sign-assignment problem to 0/1 Subset Sum counting with `O(subsetTarget)` space.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n * subsetTarget)` where `n = nums.size()` and `subsetTarget = (totalSum + target) / 2 <= 1000`.
- **Auxiliary Space:** `O(subsetTarget)` for the `dp` array.
- **Total Space:** `O(n + subsetTarget)`.

---

## H. Dry Run
`nums = [1, 1, 1, 1, 1]`, `target = 3`
1. `totalSum = 5`. `abs(3) <= 5` and `(5 + 3) = 8` is even.
2. `subsetTarget = 8 / 2 = 4`.
3. `dp = [1, 0, 0, 0, 0]`.
4. After 5 iterations of `num = 1` (iterating `s` from `4` down to `1`):
   - After 1st `1`: `[1, 1, 0, 0, 0]`
   - After 2nd `1`: `[1, 2, 1, 0, 0]`
   - After 3rd `1`: `[1, 3, 3, 1, 0]`
   - After 4th `1`: `[1, 4, 6, 4, 1]`
   - After 5th `1`: `[1, 5, 10, 10, 5]`
5. **Result:** `dp[4] = 5`.

---

## I. Edge Cases
- **Zeros in `nums`** (e.g., `nums = [0, 0, 1]`, `target = 1`): `subsetTarget = 1`. Each `0` doubles `dp[1]`, giving `4` ways (`+0+0+1`, `+0-0+1`, `-0+0+1`, `-0-0+1`).
- **Negative `target`** (e.g., `nums = [1]`, `target = -1`): `subsetTarget = (1 + (-1)) / 2 = 0`, `dp[0] = 1` -> returns `1`.
- **`abs(target) > totalSum`**: Guarded before indexing, returns `0`.

---

## J. Correctness Explanation
Every sign assignment corresponds uniquely to choosing a subset $S_+ \subseteq \{0, \dots, n-1\}$ of indices to receive `'+'` (with the rest receiving `'-'`). The expression evaluates to `target` iff $\sum_{i \in S_+} \text{nums}[i] - \sum_{i \notin S_+} \text{nums}[i] = \text{target}$, which is algebraically equivalent to $\sum_{i \in S_+} \text{nums}[i] = \frac{\text{totalSum} + \text{target}}{2}$. Since the 1D 0/1 knapsack downward loop counts all subsets of indices summing to `subsetTarget`, it counts all valid sign assignments.

---

## K. Additional Learning Information
- **Key Takeaway:** Partitioning into `+` and `-` groups with a target difference always reduces to Subset Sum via $P = (\text{totalSum} + \text{target}) / 2$.
- **Pattern:** `P152 · 0/1 Knapsack` / `P154 · Subset Sum`
- **Common Mistakes:**
  - Forgetting `abs(target) > totalSum` (which can make `subsetTarget` negative!).
  - Mishandling `0`s by skipping them instead of letting the knapsack double the counts.
- **Interview Tips:** Walk through the two-equation derivation $P + N = S, P - N = T$ cleanly on the whiteboard.
- **Related Concepts:** Partition Equal Subset Sum, Last Stone Weight II.
