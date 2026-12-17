# A17 · Maximum Subarray

## A. Problem Information
- **ID:** A17
- **Title:** Maximum Subarray
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/maximum-subarray/
- **Topic(s):** Arrays and Hashing, Dynamic Programming
- **Pattern:** P06 · Kadane's Algorithm
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `At each index choose: extend the running subarray or restart here. Initialise from a[0] so all-negative input works.`
- **Hint / What You Learn:** `Extend vs restart`
- **Complexity (Excel):** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.

- **Input:** `vector<int>& nums` (`1 <= nums.length <= 10^5`, `-10^4 <= nums[i] <= 10^4`).
- **Output:** `int` — maximum subarray sum.
- **Key Observation:** Any subarray ending at index `i` is either `[nums[i]]` alone, or a subarray ending at `i - 1` extended by `nums[i]`.

## D. Intuition
Suppose we know the maximum sum of a subarray ending at `i - 1`, call it `currentSum`. To form the best subarray ending at `i`, if `currentSum` is negative, adding it to `nums[i]` only makes things worse—so we discard it and restart at `nums[i]`. Otherwise, we extend it: `currentSum + nums[i]`.

## E. Optimal Approach
1. Initialize `currentSum = nums[0]` and `bestSum = nums[0]`.
2. For `i = 1 .. n - 1`:
   - `currentSum = max(nums[i], currentSum + nums[i])`
   - `bestSum = max(bestSum, currentSum)`
3. Return `bestSum`.

## F. C++ Solution
Implements Kadane's algorithm in a single pass with `O(1)` extra space, initialized from `nums[0]` so all-negative inputs are handled accurately.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A17_maximum_subarray/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — single linear scan over `nums`.
- **Auxiliary Space Complexity:** $O(1)$ — only two scalar variables (`currentSum`, `bestSum`).
- **Total Space Complexity:** $O(n)$ including the input array.

## H. Dry Run
Input: `nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]`
- Init: `currentSum = -2`, `bestSum = -2`
- `1`: `currentSum = max(1, -1) = 1`, `bestSum = 1`
- `-3`: `currentSum = max(-3, -2) = -2`, `bestSum = 1`
- `4`: `currentSum = max(4, 2) = 4`, `bestSum = 4`
- `-1`: `currentSum = max(-1, 3) = 3`, `bestSum = 4`
- `2`: `currentSum = max(2, 5) = 5`, `bestSum = 5`
- `1`: `currentSum = max(1, 6) = 6`, `bestSum = 6`
- `-5`: `currentSum = max(-5, 1) = 1`, `bestSum = 6`
- `4`: `currentSum = max(4, 5) = 5`, `bestSum = 6`

Output: `6` (subarray `[4, -1, 2, 1]`).

## I. Edge Cases
- **All negative numbers `[-5, -2, -9]`:** Initializing `bestSum = nums[0]` returns `-2` instead of erroneously returning `0`.
- **Single element `[-3]` or `[7]`:** Loop doesn't run, returns `nums[0]`.
- **All positive numbers:** Extends across the entire array and returns total sum.

## J. Correctness Explanation
By induction on $i$, `currentSum` equals $\max_{0 \le l \le i} \sum_{t=l}^{i} \text{nums}[t]$, the maximum sum of any non-empty subarray ending at index $i$:
- Base case $i = 0$: only $[0, 0]$ ends at $0$, with sum `nums[0]`.
- Inductive step: any subarray ending at $i$ is either $[i, i]$ (sum `nums[i]`) or $[l, i]$ for $l < i$ (sum $\text{sum}(l, i-1) + \text{nums}[i]$, maximized by `currentSum_{i-1} + nums[i]`).
Taking `max` over all $i$ yields the global maximum non-empty subarray sum.

## K. Additional Learning Information
- **Key Takeaway:** Kadane's algorithm is 1D DP compressed to $O(1)$ space where the state is "best subarray ending here".
- **Common Mistakes:**
  - Initializing `bestSum = 0` (fails on all-negative arrays).
  - Resetting `currentSum = 0` before checking `bestSum` when `nums[i]` is negative.
- **Interview Tips:** Mention the divide-and-conquer $O(n \log n)$ alternative (useful when answering range maximum subarray queries via segment trees).
- **Related Concepts:** Maximum Product Subarray (A18), Maximum Sum Circular Subarray (A19), Best Time to Buy and Sell Stock.
