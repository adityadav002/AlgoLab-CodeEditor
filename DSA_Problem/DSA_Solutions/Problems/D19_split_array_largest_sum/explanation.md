# D19 · Split Array Largest Sum

## A. Problem Information
- **ID:** D19
- **Title:** Split Array Largest Sum
- **Platform:** LeetCode (Problem 410)
- **URL:** https://leetcode.com/problems/split-array-largest-sum/
- **Topic(s):** Binary Search, Dynamic Programming, Greedy
- **Pattern:** P43 · Binary Search on Answer (Secondary: P150 · 1D DP)
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Define a monotone feasible(x); search the answer range; set lo/hi from the data; check feasibility greedily.
- **What You Learn (Hint / Learning):** Minimize the maximum
- **Complexity:** O(log R * check)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an integer array `nums` and an integer `k`, split `nums` into `k` non-empty contiguous subarrays such that the largest sum among these `k` subarrays is minimized. Return the minimized largest sum.
- **Input / Output:**
  - Input: `vector<int>& nums`, `int k`.
  - Output: `int` — minimized largest subarray sum.
- **Constraints:**
  - $1 \le \text{nums.length} \le 1000$
  - $0 \le \text{nums}[i] \le 10^6$
  - $1 \le k \le \min(50, \text{nums.length})$
- **Key Observations:**
  - Every element must belong to some subarray, so the minimum possible largest sum is `max(nums)`.
  - If `k == 1`, the largest sum is `sum(nums)`.
  - For a fixed cap `maxSum`, greedily packing as many elements as possible into the current subarray minimizes the total number of subarrays needed.
  - Note that if we can split into $\le k$ subarrays with max sum $\le \text{maxSum}$, we can always split an existing subarray further (since `nums.length >= k`) to reach exactly `k` subarrays without increasing the maximum sum.

## D. Intuition
"Minimize the maximum" is the classic signature of Binary Search on Answer. If a cap `S` allows splitting `nums` into at most `k` subarrays, any larger cap `S' > S` also allows it. Thus, we binary search `[max(nums), sum(nums)]` for the smallest `S` that passes the greedy feasibility check.

## E. Optimal Approach
1. Set `lo = *max_element(nums)` and `hi = accumulate(nums, 0LL)`.
2. Define `canSplit(maxSum)`:
   - Start with `subarrays = 1`, `currentSum = 0`.
   - For each `x` in `nums`:
     - If `currentSum + x > maxSum`, start a new subarray (`++subarrays`, `currentSum = x`). If `subarrays > k`, return `false`.
     - Else `currentSum += x`.
   - Return `true`.
3. Binary search while `lo < hi`: if `canSplit(mid)`, set `hi = mid`; else `lo = mid + 1`.
4. Return `static_cast<int>(lo)`.

**Alternatives / Trade-offs:**
- 2D DP (`dp[i][j]` = min largest sum splitting prefix `0..i` into `j` subarrays) takes $O(k \cdot n^2)$ time and $O(k \cdot n)$ space. Binary search + greedy is much faster ($O(n \log(\text{sum}))$) and uses $O(1)$ space.

## F. C++ Solution
The solution implements binary search on the maximum subarray sum in `Solution::splitArray` using `<vector>`, `<algorithm>`, and `<numeric>`.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D19_split_array_largest_sum/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log S)$, where $n = \text{nums.length}$ and $S = \sum \text{nums} \le 10^9$.
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(n)$ for the input array.

## H. Dry Run
Input: `nums = [7, 2, 5, 10, 8]`, `k = 2`
1. `lo = 10`, `hi = 32`.
2. `mid = 21`: `[7, 2, 5](14), [10, 8](18)` $\implies 2 \le 2 \implies$ `hi = 21`.
3. `mid = 15`: `[7, 2, 5](14), [10](10), [8](8)` $\implies 3 > 2 \implies$ `lo = 16`.
4. `mid = 18`: `[7, 2, 5](14), [10, 8](18)` $\implies 2 \le 2 \implies$ `hi = 18`.
5. `mid = 17`: `[7, 2, 5](14), [10](10), [8](8)` $\implies 3 > 2 \implies$ `lo = 18`.
6. `lo == hi == 18` $\implies$ return `18`.

## I. Edge Cases
- **Array contains zeros (`nums = [0, 0, 0]`, `k = 2`):** `lo = 0, hi = 0`, returns `0`.
- **`k == nums.length`:** Returns `max(nums)`.
- **`k == 1`:** Returns `sum(nums)`.

## J. Correctness Explanation
With non-negative elements (`nums[i] >= 0`), subarray sums are non-decreasing as elements are added. Greedily extending each subarray as far as possible without exceeding `maxSum` minimizes the number of subarrays required (proven by a standard exchange argument: delaying a cut cannot reduce the remaining elements' minimum cuts). Moreover, because `k <= nums.length`, any valid split into $c < k$ subarrays can be subdivided into $k$ non-empty subarrays with each part still having sum $\le \text{maxSum}$. Thus `canSplit(mid)` is exact and monotone.

## K. Additional Learning Information
- **Key Takeaway:** Whenever you see "minimize the maximum" or "maximize the minimum" over contiguous partitions with non-negative values, think Binary Search on Answer + Greedy.
- **Pattern:** `P43 · Binary Search on Answer` (Secondary: `P150 · 1D DP`).
- **Common Mistakes:** Setting `lo = 0` instead of `max(nums)`, or forgetting that `nums[i]` can be `0` (still handled cleanly here).
- **Interview Tips:** Point out why `nums[i] >= 0` is essential for the greedy check; if negative numbers were allowed, binary search + greedy would fail and DP would be needed.
- **Related Concepts:** Capacity To Ship Packages Within D Days (D16), Allocate Minimum Number of Pages.
