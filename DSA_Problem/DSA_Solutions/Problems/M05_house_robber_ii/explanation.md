# M05: House Robber II

## A. Problem Information
- **ID:** M05 (No. 257)
- **Title:** House Robber II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/house-robber-ii/
- **Topic(s):** Dynamic Programming, Array
- **Pattern:** P150 · 1D DP
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** Define the state, write the transition from smaller states, set base cases, then optimise space.
- **What You Learn:** Circular split
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Same as House Robber (M04), except all houses are arranged in a **circle**: house `0` and house `n - 1` are now adjacent, so you cannot rob both `0` and `n - 1`. Return the maximum money you can rob.

- **Input:** `vector<int>& nums`
- **Output:** `int` — maximum non-adjacent circular subsequence sum.
- **Constraints:**
  - `1 <= nums.length <= 100`
  - `0 <= nums[i] <= 1000`
- **Key Observations:**
  1. Since house `0` and house `n - 1` cannot both be robbed, any valid selection either:
     - Excludes house `n - 1` (so it only uses linear subarray `nums[0..n-2]`), OR
     - Excludes house `0` (so it only uses linear subarray `nums[1..n-1]`).
  2. Each subproblem is just the linear House Robber problem!
  3. Special case: when `n == 1`, excluding `0` or `n - 1` would leave an empty range; we must return `nums[0]` directly.

---

## D. Intuition
Breaking a circular constraint at the wrap-around edge `(0, n - 1)` reduces the problem to two linear House Robber instances: one where house `n - 1` is forbidden, and one where house `0` is forbidden. Taking the maximum of the two covers every valid circular subset.

---

## E. Optimal Approach
1. If `n == 1`, return `nums[0]`.
2. Define a helper `robRange(nums, l, r)` that solves linear House Robber on `nums[l..r]` in `O(1)` space using `prev2` and `prev1`.
3. Return `max(robRange(nums, 0, n - 2), robRange(nums, 1, n - 1))`.

---

## F. C++ Solution
Reuses a clean `robRange` helper for both linear slices in `O(n)` time and `O(1)` space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M05_house_robber_ii/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n)` — two linear passes of length `n - 1`.
- **Auxiliary Space:** `O(1)` — constant extra variables.
- **Total Space:** `O(n)` including input `nums`, `O(1)` extra.

---

## H. Dry Run
For `nums = [1, 2, 3, 1]` (`n = 4`):
- `robRange(0, 2)` on `[1, 2, 3]`:
  - `1` -> `prev1 = 1`
  - `2` -> `prev1 = max(1, 0+2) = 2`
  - `3` -> `prev1 = max(2, 1+3) = 4`
- `robRange(1, 3)` on `[2, 3, 1]`:
  - `2` -> `prev1 = 2`
  - `3` -> `prev1 = max(2, 0+3) = 3`
  - `1` -> `prev1 = max(3, 2+1) = 3`
- Answer: `max(4, 3) = 4`.

---

## I. Edge Cases
1. **`n = 1`:** Handled explicitly (`return nums[0]`).
2. **`n = 2`:** `robRange(0, 0)` gives `nums[0]`, `robRange(1, 1)` gives `nums[1]`, returns `max(nums[0], nums[1])`.
3. **`n = 3`:** Can rob at most 1 house -> returns `max(nums[0], nums[1], nums[2])`.
4. **All zeros:** Returns `0`.

---

## J. Correctness Explanation
Every valid non-adjacent subset `S` of `{0, 1, ..., n - 1}` in the circle cannot contain both `0` and `n - 1` (for `n >= 2`).
- If `n - 1 not in S`, then `S` is a valid linear non-adjacent subset of `0..n-2`.
- If `0 not in S`, then `S` is a valid linear non-adjacent subset of `1..n-1`.
Conversely, any valid linear non-adjacent subset of `0..n-2` or `1..n-1` never contains both `0` and `n - 1`, so it is valid in the circle. Thus the circular optimum is `max(robRange(0, n - 2), robRange(1, n - 1))`.

---

## K. Additional Learning Information
- **Key Takeaway:** Circular array DP problems can often be reduced to 2 linear DP problems by splitting on whether the first or last element is excluded.
- **Pattern:** Circular Split + 1D Take/Skip DP.
- **Common Mistakes:**
  - Forgetting the `n == 1` edge case (which would return `0` if `robRange(0, -1)` is called).
- **Interview Tips:** Explain *why* the two ranges overlap (`1..n-2` is in both) and why that overlap is harmless (we are taking `max`, not summing).
- **Related Concepts:** House Robber (M04), Maximum Sum Circular Subarray.
