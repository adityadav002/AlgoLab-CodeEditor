# C02 · Maximum Average Subarray I

## A. Problem Information
- **ID:** C02
- **Title:** Maximum Average Subarray I
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/maximum-average-subarray-i/
- **Topic(s):** Arrays, Sliding Window
- **Pattern:** P30 · Fixed-Size Sliding Window
- **Difficulty:** Easy

## B. Original Information from Excel
- **Approach:** Build the first window, then slide: add a[i], remove a[i-k]. Handle n < k.
- **What You Learn (Hint / Learning):** Add one, drop one
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an integer array `nums` consisting of `n` elements and an integer `k`, find a contiguous subarray whose length is equal to `k` that has the maximum average value and return this value.
- **Input / Output:**
  - Input: `vector<int>& nums`, `int k`
  - Output: `double` (maximum average)
- **Constraints:**
  - $n == \text{nums.length}$
  - $1 \le k \le n \le 10^5$
  - $-10^4 \le \text{nums}[i] \le 10^4$
- **Key Observations:**
  1. Since `k` is fixed and positive, maximizing the average $\frac{\text{sum}}{k}$ is equivalent to maximizing the sum of the `k`-element window.
  2. `nums[i]` can be negative, so `maxSum` must be initialized to the first window's sum (not `0`).

## D. Intuition
To find the maximum sum among all contiguous subarrays of length `k`, compute the sum of the first `k` elements, then slide the window one step at a time by adding the new element and dropping the oldest element. Divide the maximum sum found by `k` once at the end.

## E. Optimal Approach
1. Compute `windowSum` for indices `0 .. k - 1`.
2. Initialize `maxSum = windowSum`.
3. For `i = k` to `n - 1`:
   - `windowSum += nums[i] - nums[i - k]`.
   - `maxSum = max(maxSum, windowSum)`.
4. Return `static_cast<double>(maxSum) / k`.

**Alternatives & Trade-offs:**
- Prefix sum array: $O(n)$ time and $O(n)$ space. Fixed sliding window uses $O(1)$ auxiliary space.

## F. C++ Solution
The solution maintains a running `long long` sum over a fixed window of size `k` and divides `maxSum` by `k` as a `double` only at the end.

See [solution.cpp](solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — single linear pass across `nums`.
- **Auxiliary Space Complexity:** $O(1)$ — constant extra variables.
- **Total Space Complexity:** $O(n)$ — for the input array `nums`.

## H. Dry Run
Suppose `nums = [1, 12, -5, -6, 50, 3]`, `k = 4`.
- Initial window `[1, 12, -5, -6]`: `windowSum = 2`, `maxSum = 2`.
- `i = 4`: `windowSum = 2 + 50 - 1 = 51`, `maxSum = 51`.
- `i = 5`: `windowSum = 51 + 3 - 12 = 42`, `maxSum = 51`.
Return `51.0 / 4 = 12.75`.

## I. Edge Cases
- **All negative numbers:** e.g. `nums = [-5, -2, -3]`, `k = 2` -> `maxSum` starts at `-7`, updates to `-5`, returns `-2.5`. Initializing `maxSum = 0` would be a bug!
- **`k = 1`:** Returns the maximum element in `nums`.
- **`k = n`:** Loop does not execute; returns average of the entire array.

## J. Correctness Explanation
`windowSum` tracks the exact sum of `nums[i - k + 1 .. i]` at each step `i >= k - 1`. Taking `max` over all `n - k + 1` windows yields the global maximum sum of any `k`-length subarray, and dividing by `k > 0` preserves order, yielding the exact maximum average.

## K. Additional Learning Information
- **Key Takeaway:** Never initialize a maximum-sum tracker to `0` when array elements can be negative; initialize it to the first valid window.
- **Pattern:** P30 · Fixed-Size Sliding Window.
- **Common Mistakes:**
  - Initializing `maxSum = 0` when all elements are negative.
  - Doing `maxSum / k` using integer division before casting to `double`.
- **Interview Tips:** Mention deferring floating-point division until the final return statement to keep intermediate arithmetic exact and fast.
- **Related Concepts:** Maximum Average Subarray II (LC 644, binary search on answer), Number of Sub-arrays of Size K and Average >= Threshold (LC 1343).
