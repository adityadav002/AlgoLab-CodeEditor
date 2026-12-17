# H15 · Partition to K Equal Sum Subsets

## A. Problem Information
- **ID:** H15 (Numeric ID: 160)
- **Title:** Partition to K Equal Sum Subsets
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/partition-to-k-equal-sum-subsets/
- **Topic(s):** Recursion, Backtracking, Bitmask DP
- **Pattern:** P87 · Pruning & Optimisation (Secondary: P164 · Bitmask DP)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Abort as soon as a partial state cannot succeed (sum exceeded, invalid counts, sorted bounds).
- **What You Learn (Hint / Learning):** Strong pruning
- **Complexity:** cuts exponential work
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer array `nums` and an integer `k`, return `true` if it is possible to divide this array into `k` non-empty subsets whose sums are all equal.

- **Input:** `vector<int>& nums` (`1 <= k <= nums.length <= 16`, `1 <= nums[i] <= 10^4`).
- **Output:** `bool` indicating whether a valid $k$-partition exists.
- **Key Observations:**
  - Each subset must sum to `target = sum(nums) / k`. If `sum(nums) % k != 0`, return `false`.
  - If `max(nums) > target`, no subset can contain `max(nums)` without exceeding `target`, so return `false`.
  - Since `n <= 16`, a 16-bit integer `mask` can represent which elements are already assigned to subsets.

---

## D. Intuition
Sort `nums` in **descending** order so large elements are placed first (failing fast when they cannot fit). Build subsets one by one:
1. Maintain `kRemaining`, `currentSum`, `start` index (for canonical element order within the current subset), and `mask` of used elements.
2. When `currentSum == target`, we finished one subset, so we recurse to build the next subset with `kRemaining - 1`, `currentSum = 0`, and `start = 0`.
3. **Strong Pruning:**
   - **Empty-subset symmetry:** If `currentSum == 0` and placing `nums[i]` fails, then `break` immediately—since `nums[i]` must go into *some* subset and all remaining empty subsets are identical, no valid partition exists.
   - **Duplicate skipping:** If `i > start && nums[i] == nums[i - 1] && !(mask & (1 << (i - 1)))`, skip `nums[i]` to avoid identical subset configurations.
   - **Bitmask memoization (`failedMask`):** At the start of any new subset (`currentSum == 0`), `mask` uniquely determines `kRemaining` and the entire remaining subproblem. Recording failed masks prevents ever re-exploring the same set of completed subsets.

---

## E. Optimal Approach
1. Compute `total = accumulate(nums)`. If `total % k != 0`, return `false`. Set `target = total / k`.
2. Sort `nums` descending. If `nums[0] > target`, return `false`.
3. Create `failedMask(1 << n, false)`.
4. Define `backtrack(start, kRemaining, currentSum, target, mask, nums, failedMask)`:
   - If `kRemaining == 1`, return `true` (the last subset automatically sums to `target`).
   - If `currentSum == target`, recurse with `(0, kRemaining - 1, 0, target, mask, ...)`.
   - If `currentSum == 0 && failedMask[mask]`, return `false`.
   - Loop `i` from `start` to `n - 1`:
     - Skip if `mask & (1 << i)` or `currentSum + nums[i] > target`.
     - Skip if `i > start && nums[i] == nums[i - 1] && !(mask & (1 << (i - 1)))`.
     - Recurse with `i + 1`, `currentSum + nums[i]`, `mask | (1 << i)`. If `true`, return `true`.
     - If `currentSum == 0`, `break`.
   - If `currentSum == 0`, set `failedMask[mask] = true`.
   - Return `false`.

---

## F. C++ Solution
Combines descending sort, empty-subset symmetry pruning, same-level duplicate skipping, and bitmask memoization at subset boundaries.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H15_partition_to_k_equal_sum_subsets/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n \cdot 2^n)$ worst-case due to bitmask memoization at subset boundaries (with $n \le 16$, $2^{16} = 65,536$), and much faster in practice thanks to descending sort and empty-subset pruning.
- **Auxiliary Space:** $O(2^n)$ for `failedMask` plus $O(n)$ for the recursion call stack.
- **Total Space:** $O(2^n)$.

---

## H. Dry Run
Input: `nums = [4, 3, 2, 3, 5, 2, 1]`, `k = 4`
`total = 20`, `target = 5`. Sorted descending: `[5, 4, 3, 3, 2, 2, 1]`.

1. `kRem=4, cur=0`: picks `5` -> `cur=5 == target` -> `kRem=3, cur=0`.
2. `kRem=3, cur=0`: picks `4`, then skips `3, 3, 2, 2`, picks `1` -> `cur=5 == target` -> `kRem=2, cur=0`.
3. `kRem=2, cur=0`: picks `3`, skips `3`, picks `2` -> `cur=5 == target` -> `kRem=1` -> returns `true`!

---

## I. Edge Cases
- `k == 1`: `kRemaining == 1` immediately returns `true`.
- `total % k != 0` or `nums[0] > target`: Immediately returns `false` before backtracking.
- `[2, 2, 2, 2, 3, 4, 5]`, `k = 4`: `total = 20`, `target = 5`. `5` forms one subset, `4` needs `1` (none exists) -> `currentSum == 0` fails on `4` and immediately breaks, returning `false` without exploring permutations of `2`s and `3`s.

---

## J. Correctness Explanation
- **Soundness of `kRemaining == 1`:** Since `total = k * target` and `k - 1` disjoint subsets each sum to `target`, the remaining unused elements must sum to `target`.
- **Soundness of `currentSum == 0` Break:** At `currentSum == 0`, we are starting a fresh subset. Any valid partition must place `nums[i]` into *some* subset. Since all remaining `kRemaining` subsets are empty and interchangeable, if no valid partition can be formed with `nums[i]` in the current empty subset, no valid partition exists at all.
- **Soundness of `failedMask[mask]` at `currentSum == 0`:** When `currentSum == 0` and `start == 0`, the remaining subproblem depends solely on which elements are unused (`mask`), so memoizing on `mask` is exact.

---

## K. Additional Learning Information
- **Key Takeaway:** Sorting descending + breaking when `currentSum == 0` fails + bitmask memoization turns an intractable $O(k^n)$ search into a fast $O(n \cdot 2^n)$ solution.
- **Pattern:** P87 · Pruning & Optimisation, P164 · Bitmask DP.
- **Common Mistakes:**
  - Memoizing `failedMask[mask]` when `start > 0` (`currentSum > 0`), which is unsound because `mask` alone does not capture `start`! Only memoize at `currentSum == 0` (where `start` is always `0`).
  - Sorting ascending instead of descending, which fails much later on large elements.
- **Interview Tips:** Explain why `if (currentSum == 0) break;` is valid (symmetry of empty buckets) and why `failedMask` is only checked/set when `currentSum == 0`.
- **Related Concepts:** Partition Equal Subset Sum (LeetCode 416), Matchsticks to Square (LeetCode 473 — special case $k = 4$).
