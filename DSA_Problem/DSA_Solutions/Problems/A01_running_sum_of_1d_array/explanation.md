# A01 · Running Sum of 1d Array

## A. Problem Information
- **ID**: A01
- **Title**: Running Sum of 1d Array
- **Platform**: LeetCode
- **URL**: https://leetcode.com/problems/running-sum-of-1d-array/
- **Topic(s)**: A Arrays and Hashing
- **Primary Pattern**: P03 · Prefix Sum (1D)
- **Secondary Patterns**: -
- **Level / Difficulty**: Foundation / Easy

## B. Original Information from Excel
- **Approach**: Precompute running totals: sum(l..r) = P[r+1] - P[l]. Pad with a leading 0 to avoid edge cases.
- **What You Learn (Hint / Learning)**: Build a prefix array
- **Complexity**: O(n) build, O(1) query
- **Link Note**: Not provided in Excel.
- **My Notes**: Not provided in Excel.

## C. Problem Understanding
- **What it asks**: Given an integer array `nums`, return an array `runningSum` where `runningSum[i] = sum(nums[0]...nums[i])` for each index `i` from `0` to `n - 1`.
- **Input / Output**:
  - Input: `vector<int>& nums` of length `n`.
  - Output: `vector<int>` of length `n` containing prefix sums.
- **Constraints**:
  - `1 <= nums.length <= 1000`
  - `-10^6 <= nums[i] <= 10^6`
  - Maximum possible sum is `1000 * 10^6 = 10^9`, which fits comfortably within a signed 32-bit `int` (max ~`2.14 * 10^9`).
- **Key Observations**:
  - Each prefix sum `runningSum[i]` is simply `runningSum[i - 1] + nums[i]`.
  - Since `nums` is passed by non-const reference and only `nums[i - 1]` is needed to compute `nums[i]`, we can accumulate directly in-place.

## D. Intuition
Instead of recomputing the sum `nums[0] + ... + nums[i]` from scratch for every index `i` (which would take $O(n^2)$ time), we reuse the previous result: the sum up to index `i` is just the sum up to index `i - 1` plus `nums[i]`.

## E. Optimal Approach
1. Iterate `i` from `1` to `nums.size() - 1`.
2. Update `nums[i] += nums[i - 1]`.
3. Return `nums`.

- **Data Structures**: None beyond the input `std::vector<int>`.
- **Alternatives & Trade-offs**:
  - *Separate output array (`O(n)` auxiliary space)*: Preserves the original `nums` array if mutating input is undesirable.
  - *In-place (`O(1)` auxiliary space)*: Optimal space usage when input mutation is allowed.

## F. C++ Solution
The implementation updates `nums` in-place in a single left-to-right pass, starting at index `1`. See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A01_running_sum_of_1d_array/solution.cpp).

## G. Complexity Analysis
- **Time Complexity**: $O(n)$ — single pass through `n - 1` elements, $O(1)$ work per element.
- **Auxiliary Space Complexity**: $O(1)$ — no extra memory allocated beyond loop index `i`.
- **Total Space Complexity**: $O(n)$ — accounting for the input/output array of size `n`.

## H. Dry Run
Input: `nums = [1, 2, 3, 4]`
- Initial: `[1, 2, 3, 4]`
- `i = 1`: `nums[1] = 2 + 1 = 3` → `[1, 3, 3, 4]`
- `i = 2`: `nums[2] = 3 + 3 = 6` → `[1, 3, 6, 4]`
- `i = 3`: `nums[3] = 4 + 6 = 10` → `[1, 3, 6, 10]`
- Return `[1, 3, 6, 10]`.

## I. Edge Cases
- **Single element** (`nums = [5]`): Loop `i = 1 < 1` does not execute; returns `[5]`.
- **All negative / zeros** (`nums = [-1, 0, -2]`): Returns `[-1, -1, -3]`.
- **Max constraints** (`1000` elements of `10^6`): Sum reaches `10^9`, no 32-bit signed integer overflow.

## J. Correctness Explanation
- **Loop Invariant**: At the start of iteration `i`, `nums[k]` holds $\sum_{j=0}^{k} \text{original\_nums}[j]$ for all `0 <= k < i`, and `nums[k]` holds `original_nums[k]` for all `k >= i`.
- **Base Case**: Before the loop (`i = 1`), `nums[0]` is `original_nums[0]`, which equals the sum up to index `0`.
- **Inductive Step**: Setting `nums[i] += nums[i - 1]` computes `original_nums[i] + sum(0..i-1) = sum(0..i)`.
- **Termination**: When `i == n`, the invariant holds for all `0 <= k < n`.

## K. Additional Learning Information
- **Key Takeaway**: Prefix sums turn repeated range/prefix aggregation from $O(n)$ per query into $O(1)$ per query after an $O(n)$ precomputation.
- **Pattern**: P03 · Prefix Sum (1D).
- **Common Mistakes**: Starting the loop at `i = 0` and accessing `nums[-1]` (out-of-bounds), or forgetting `long long` in variants with larger constraints ($n \le 10^5$, $|a_i| \le 10^9$).
- **Interview Tips**: Ask the interviewer whether mutating the input array in-place is acceptable; if not, allocate a separate result vector.
- **Related Concepts**: Difference arrays, 2D prefix sums, range sum queries (`A08`).
