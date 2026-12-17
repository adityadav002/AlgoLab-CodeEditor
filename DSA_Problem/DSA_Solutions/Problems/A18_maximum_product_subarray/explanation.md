# A18 · Maximum Product Subarray

## A. Problem Information
- **ID:** A18
- **Title:** Maximum Product Subarray
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/maximum-product-subarray/
- **Topic(s):** Arrays and Hashing, Dynamic Programming
- **Pattern:** P06 · Kadane's Algorithm (Secondary: P150 · 1D DP)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `At each index choose: extend the running subarray or restart here. Initialise from a[0] so all-negative input works.`
- **Hint / What You Learn:** `Track min and max`
- **Complexity (Excel):** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `nums`, find a contiguous non-empty subarray that has the largest product, and return the product.

- **Input:** `vector<int>& nums` (`1 <= nums.length <= 2 * 10^4`, `-10 <= nums[i] <= 10`, test cases guarantee the answer fits in a 32-bit signed integer).
- **Output:** `int` — maximum subarray product.
- **Key Observation:** Unlike sum, multiplying by a negative number flips the sign: the **most negative** (minimum) product ending at `i - 1` can become the **largest positive** product at `i` when multiplied by a negative `nums[i]`.

## D. Intuition
At each index `i`, we need both:
- `curMax`: the maximum product of a subarray ending at `i`.
- `curMin`: the minimum product of a subarray ending at `i`.

When `nums[i] < 0`, multiplying reverses inequality, so `curMax` and `curMin` swap roles before we decide whether to extend or restart at `nums[i]`. Zero naturally resets both `curMax` and `curMin` to `0` (and the next non-zero element restarts via `max(x, 0)` / `min(x, 0)`).

## E. Optimal Approach
1. Initialize `curMax = curMin = best = nums[0]`.
2. For `i = 1 .. n - 1` with `x = nums[i]`:
   - If `x < 0`, `swap(curMax, curMin)`.
   - `curMax = max(x, curMax * x)`
   - `curMin = min(x, curMin * x)`
   - `best = max(best, curMax)`
3. Return `best`.

## F. C++ Solution
Tracks `curMax` and `curMin` in `O(1)` space, swapping them whenever `x < 0` so the recurrence stays clean and concise.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A18_maximum_product_subarray/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — single pass over `nums`.
- **Auxiliary Space Complexity:** $O(1)$ — constant extra variables.
- **Total Space Complexity:** $O(n)$ including the input array.

## H. Dry Run
Input: `nums = [2, 3, -2, 4]`
- Init: `curMax = 2, curMin = 2, best = 2`
- `3`: `curMax = max(3, 6) = 6`, `curMin = min(3, 6) = 3`, `best = 6`
- `-2` (`< 0`): swap $\rightarrow$ `curMax = 3, curMin = 6`. Then `curMax = max(-2, -6) = -2`, `curMin = min(-2, -12) = -12`, `best = 6`
- `4`: `curMax = max(4, -8) = 4`, `curMin = min(4, -48) = -48`, `best = 6`

Output: `6` (subarray `[2, 3]`).

## I. Edge Cases
- **Contains zero `[ -2, 0, -1 ]`:** At `0`, `curMax = curMin = 0`, `best` stays `0` (since `-2` < `0`). At `-1`, `curMax = 0`, `best` remains `0`.
- **Even number of negatives `[-2, 3, -4]`:** `curMin` carries `-6`, then flips with `-4` to `24`.
- **Single negative element `[-2]`:** Returns `-2`.

## J. Correctness Explanation
By induction on $i$, `curMax` and `curMin` equal the exact maximum and minimum products over all non-empty subarrays ending at $i$. Any subarray ending at $i$ is either $[x]$ or $S \cdot x$ where $S$ is a subarray ending at $i-1$. Since multiplication by $x \ge 0$ is monotonically non-decreasing and multiplication by $x < 0$ is monotonically non-increasing, the extrema of $\{S \cdot x\}$ are achieved by `curMax * x` and `curMin * x` (swapped when $x < 0$).

## K. Additional Learning Information
- **Key Takeaway:** Whenever an operation can flip signs (like multiplication with negatives), track both the running maximum and running minimum in your DP state.
- **Common Mistakes:**
  - Updating `curMax` in place and then using the *updated* `curMax` to compute `curMin` (without a temp variable or `swap`).
  - Only tracking `curMax` like standard Kadane's algorithm.
- **Interview Tips:** Mention the alternative prefix/suffix product scan (resetting to 1 on zero): since any optimal non-zero subarray either spans from the left of a zero-segment or to the right of it, scanning left-to-right and right-to-left also finds the answer in $O(n)$ time and $O(1)$ space.
- **Related Concepts:** Maximum Subarray (A17), Product of Array Except Self (A13).
