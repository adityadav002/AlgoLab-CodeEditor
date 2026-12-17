# A19 · Maximum Sum Circular Subarray

## A. Problem Information
- **ID:** A19
- **Title:** Maximum Sum Circular Subarray
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/maximum-sum-circular-subarray/
- **Topic(s):** Arrays and Hashing, Dynamic Programming
- **Pattern:** P06 · Kadane's Algorithm
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `At each index choose: extend the running subarray or restart here. Initialise from a[0] so all-negative input works.`
- **Hint / What You Learn:** `total - min subarray`
- **Complexity (Excel):** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a circular integer array `nums` of length `n`, return the maximum possible sum of a non-empty subarray of `nums` (wrapping around from the end back to the start is allowed, but each element can be included at most once).

- **Input:** `vector<int>& nums` (`1 <= nums.length <= 3 * 10^4`, `-3 * 10^4 <= nums[i] <= 3 * 10^4`).
- **Output:** `int` — maximum circular subarray sum.
- **Key Observation:** Any non-empty circular subarray falls into one of two cases:
  1. **Non-wrapping:** a standard contiguous subarray `[l..r]` inside `nums` (found by standard Kadane's max).
  2. **Wrapping:** a prefix `[0..r]` plus a suffix `[l..n-1]` ($r < l$), whose complement is the middle contiguous subarray `[r+1..l-1]`. Maximizing the wrapping sum is equivalent to **minimizing** the middle subarray!

## D. Intuition
If a subarray wraps around the end of the array, the elements *not* chosen form a contiguous subarray in the middle. Therefore:
$$\text{max wrapping sum} = \text{totalSum} - \text{minSubarraySum}$$
The only catch is when **all elements are negative**: then `minSubarraySum == totalSum`, so `totalSum - minSubarraySum = 0`, which corresponds to choosing the *empty* subarray (invalid!). In that case (`maxSum < 0`), the answer is simply `maxSum` (the largest single element).

## E. Optimal Approach
1. Maintain `totalSum`, `maxSum` (via Kadane's max), and `minSum` (via Kadane's min) in a single pass.
2. After the loop:
   - If `maxSum < 0`, return `maxSum`.
   - Otherwise, return `max(maxSum, totalSum - minSum)`.

## F. C++ Solution
Computes `totalSum`, `maxSum`, and `minSum` in one pass with `O(1)` auxiliary space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A19_maximum_sum_circular_subarray/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — single pass over `nums`.
- **Auxiliary Space Complexity:** $O(1)$ — constant scalar variables.
- **Total Space Complexity:** $O(n)$ including the input array.

## H. Dry Run
Input: `nums = [5, -3, 5]`
- `5`: `total=5`, `curMax=5, maxSum=5`, `curMin=5, minSum=5`
- `-3`: `total=2`, `curMax=2, maxSum=5`, `curMin=-3, minSum=-3`
- `5`: `total=7`, `curMax=7, maxSum=7`, `curMin=2, minSum=-3`
- `maxSum = 7 >= 0`, `totalSum - minSum = 7 - (-3) = 10`
- Result: `max(7, 10) = 10` (wrapping `[5] + [5]`).

## I. Edge Cases
- **All negative `[-3, -2, -3]`:** `maxSum = -2`, `minSum = -8`, `totalSum = -8`. Since `maxSum < 0`, returns `-2` (not `0`).
- **Single element `[5]` or `[-5]`:** Returns `5` or `-5` respectively.
- **All positive `[1, 2, 3]`:** `maxSum = 6`, `totalSum - minSum = 5`, returns `6`.

## J. Correctness Explanation
Every non-empty circular subarray either does not cross the boundary $n-1 \to 0$ (covered by `maxSum`) or crosses it, in which case its complement in $[0, n-1]$ is a contiguous (possibly empty) subarray. Since `minSum` is at most the minimum of any non-empty contiguous subarray, `totalSum - minSum` is at least the maximum wrapping sum—provided `minSum != totalSum` (which can only happen if all elements are negative, handled by `if (maxSum < 0) return maxSum`).

## K. Additional Learning Information
- **Key Takeaway:** Circular array problems often reduce to two linear cases: a standard non-wrapping case and a complement (`total - opposite_optimum`) wrapping case.
- **Common Mistakes:**
  - Returning `max(maxSum, totalSum - minSum)` without checking `maxSum < 0`, which wrongly returns `0` for all-negative arrays.
- **Interview Tips:** Mention the prefix-max + suffix-sum alternative ($O(n)$ time, $O(n)$ space) as another intuitive way to think about wrapping subarrays, and show how `total - minSum` achieves $O(1)$ space.
- **Related Concepts:** Maximum Subarray (A17), House Robber II (circular array DP).
