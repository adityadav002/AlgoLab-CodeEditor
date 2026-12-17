# M04: House Robber

## A. Problem Information
- **ID:** M04 (No. 256)
- **Title:** House Robber
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/house-robber/
- **Topic(s):** Dynamic Programming, Array
- **Pattern:** P150 · 1D DP
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** Define the state, write the transition from smaller states, set base cases, then optimise space.
- **What You Learn:** Take/skip
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are a professional robber planning to rob houses along a street. Each house has a certain amount of money `nums[i]`. Adjacent houses have connected security systems: if two adjacent houses are robbed on the same night, an alarm triggers. Return the maximum amount of money you can rob without alerting the police.

- **Input:** `vector<int>& nums`
- **Output:** `int` — maximum non-adjacent subsequence sum.
- **Constraints:**
  - `1 <= nums.length <= 100`
  - `0 <= nums[i] <= 400`
- **Key Observations:**
  1. At house `i`, we have two choices:
     - **Skip** house `i`: best total is `dp[i - 1]`.
     - **Take** house `i`: we cannot take house `i - 1`, so best total is `dp[i - 2] + nums[i]`.
  2. Since `nums[i] >= 0`, we never lose by taking more non-negative houses when allowed.

---

## D. Intuition
The decision at house `i` only depends on the optimal loot from the prefix ending at `i - 1` (if we skip `i`) and the prefix ending at `i - 2` (if we rob `i`). This classic "take or skip" choice gives optimal substructure and overlapping subproblems.

---

## E. Optimal Approach
1. **State:** `dp[i]` = maximum money robbed from houses `0..i`.
2. **Transition:** `dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])`.
3. **Space Optimization:** Maintain `prev2 = 0` (`dp[i - 2]`) and `prev1 = 0` (`dp[i - 1]`).
   For each `x` in `nums`:
   - `curr = max(prev1, prev2 + x)`
   - `prev2 = prev1`
   - `prev1 = curr`
   Return `prev1`.

---

## F. C++ Solution
Space-optimized 1D take/skip DP in `O(n)` time and `O(1)` auxiliary space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M04_house_robber/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n)` where `n = nums.size()` — single pass over `nums`.
- **Auxiliary Space:** `O(1)` — only three integer variables (`prev2`, `prev1`, `curr`).
- **Total Space:** `O(n)` including input `nums`, `O(1)` extra.

---

## H. Dry Run
For `nums = [2, 7, 9, 3, 1]`:
- Initial: `prev2 = 0, prev1 = 0`.
- `x = 2`: `curr = max(0, 0 + 2) = 2` -> `prev2 = 0, prev1 = 2`.
- `x = 7`: `curr = max(2, 0 + 7) = 7` -> `prev2 = 2, prev1 = 7`.
- `x = 9`: `curr = max(7, 2 + 9) = 11` -> `prev2 = 7, prev1 = 11`.
- `x = 3`: `curr = max(11, 7 + 3) = 11` -> `prev2 = 11, prev1 = 11`.
- `x = 1`: `curr = max(11, 11 + 1) = 12` -> `prev2 = 11, prev1 = 12`.
- Return `12` (`2 + 9 + 1`).

---

## I. Edge Cases
1. **Single house (`n = 1`):** `curr = max(0, 0 + nums[0]) = nums[0]`.
2. **All zeros:** Returns `0`.
3. **Two houses:** Returns `max(nums[0], nums[1])`.
4. **Max sum:** `100 * 400 = 40,000`, fits in `int`.

---

## J. Correctness Explanation
**Invariant:** Before processing `nums[i]`, `prev1` equals the maximum valid loot from `nums[0..i-1]` and `prev2` equals the maximum valid loot from `nums[0..i-2]`.
Any valid subset of `nums[0..i]` either excludes `nums[i]` (optimal value `prev1`) or includes `nums[i]` (then it must exclude `nums[i - 1]`, so its optimal value is `prev2 + nums[i]`). Taking `max(prev1, prev2 + nums[i])` gives the exact optimum for `nums[0..i]`.

---

## K. Additional Learning Information
- **Key Takeaway:** The "take or skip" recurrence `dp[i] = max(dp[i-1], dp[i-2] + val[i])` is the foundation for maximum weight independent set on paths.
- **Pattern:** 1D Take/Skip DP.
- **Common Mistakes:**
  - Assuming you should always take either all even indices or all odd indices (fails on `[2, 1, 1, 2]`, where `2 + 2 = 4` skips two consecutive houses).
- **Interview Tips:** Mention the `[2, 1, 1, 2]` counterexample to explain why alternating parity sums fail and DP is needed.
- **Related Concepts:** House Robber II (M05), House Robber III (Tree DP), Delete and Earn.
