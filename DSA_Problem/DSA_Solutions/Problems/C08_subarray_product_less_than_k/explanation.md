# C08 · Subarray Product Less Than K

## A. Problem Information
- **ID:** C08
- **Title:** Subarray Product Less Than K
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/subarray-product-less-than-k/
- **Topic(s):** Arrays, Sliding Window
- **Pattern:** P31 · Variable Window (Longest Valid) (Secondary: P33 · At Most K / Exactly K)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Expand right; shrink left while invalid. Needs monotonic validity (shrinking never breaks a valid window).
- **What You Learn (Hint / Learning):** Count r-l+1 per step
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an array of integers `nums` and an integer `k`, return the number of contiguous subarrays where the product of all the elements in the subarray is strictly less than `k`.
- **Input / Output:**
  - Input: `vector<int>& nums`, `int k`
  - Output: `int` (number of valid subarrays)
- **Constraints:**
  - $1 \le \text{nums.length} \le 3 \times 10^4$
  - $1 \le \text{nums}[i] \le 1000$
  - $0 \le k \le 10^6$
- **Key Observations:**
  1. All elements are positive ($\text{nums}[i] \ge 1$). Thus, if `k <= 1`, no non-empty subarray can have product `< k`, so the answer is immediately `0`.
  2. If `nums[left..right]` has product `< k`, then every suffix of it ending at `right` (`[left..right]`, `[left+1..right]`, ..., `[right..right]`) also has product `< k` because all elements are $\ge 1$. That gives `right - left + 1` valid subarrays ending at `right`.

## D. Intuition
For each `right`, we want the smallest `left` such that the product of `nums[left..right]` is `< k`. As `right` moves forward, we multiply `prod` by `nums[right]` and divide by `nums[left]` while `prod >= k`. Once `prod < k`, every subarray `[i, right]` with `left <= i <= right` is valid, contributing `right - left + 1` to the total count.

## E. Optimal Approach
1. If `k <= 1`, return `0`.
2. Initialize `left = 0`, `prod = 1`, `count = 0`.
3. For `right = 0` to `n - 1`:
   - `prod *= nums[right]`.
   - While `prod >= k`:
     - `prod /= nums[left]`.
     - `++left`.
   - Add `right - left + 1` to `count`.
4. Return `count`.

**Alternatives & Trade-offs:**
- Taking logarithms and using prefix sums + binary search: $O(n \log n)$ time, $O(n)$ space, plus floating-point precision hazards. Sliding window is exact, $O(n)$ time, and $O(1)$ space.

## F. C++ Solution
The solution handles `k <= 1` up front, maintains a running `long long` product over `[left, right]`, and adds `right - left + 1` valid subarrays at each step.

See [solution.cpp](solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — `left` and `right` each advance at most `n` times.
- **Auxiliary Space Complexity:** $O(1)$ — constant scalar variables.
- **Total Space Complexity:** $O(n)$ — for the input vector `nums`.

## H. Dry Run
Suppose `nums = [10, 5, 2, 6]`, `k = 100`.
- `r = 0 (10)`: `prod = 10 < 100`, `count += 0 - 0 + 1 = 1` (`[10]`).
- `r = 1 (5)`: `prod = 50 < 100`, `count += 1 - 0 + 1 = 2` (`[10,5]`, `[5]`) -> `count = 3`.
- `r = 2 (2)`: `prod = 100 >= 100` -> `prod /= 10 = 10 < 100`, `l = 1`, `count += 2 - 1 + 1 = 2` (`[5,2]`, `[2]`) -> `count = 5`.
- `r = 3 (6)`: `prod = 60 < 100`, `count += 3 - 1 + 1 = 3` (`[5,2,6]`, `[2,6]`, `[6]`) -> `count = 8`.
Return `8`.

## I. Edge Cases
- **`k = 0` or `k = 1`:** Guard `if (k <= 1) return 0;` prevents infinite loop or `left > right + 1` issues when `prod == 1 >= k`.
- **Single element `nums[i] >= k`:** `while` loop shrinks `left` to `right + 1`, `prod` becomes `1 < k`, and `right - left + 1 = 0` is added.
- **Intermediate `prod` size:** Since `prod < k` before multiplying by `nums[right]`, `prod` is at most $10^6 \times 1000 = 10^9$, which fits safely in `long long` (and even 32-bit `int`).

## J. Correctness Explanation
**Invariant:** After the `while` loop at step `right`, `left` is the smallest index in `[0, right + 1]` such that `prod(nums[left..right]) < k` (taking the empty product at `left = right + 1` to be `1 < k` since `k > 1`). Because `nums[i] >= 1`, removing elements from the left only decreases or maintains the product, so any `i in [left, right]` satisfies `prod(nums[i..right]) <= prod(nums[left..right]) < k`, while any `i < left` has `prod(nums[i..right]) >= k`. Thus, the exact number of valid subarrays ending at `right` is `right - left + 1`. Summing over all `right` counts every valid subarray exactly once.

## K. Additional Learning Information
- **Key Takeaway:** To count *all* valid subarrays (when validity is monotonic under shrinking), add `right - left + 1` at each `right`—the number of valid subarrays ending at `right`.
- **Pattern:** P31 · Variable Window + P33 · At Most K / Exactly K.
- **Common Mistakes:**
  - Forgetting `if (k <= 1) return 0;` (causing `while (prod >= k)` to go out of bounds when `k = 0` or `k = 1`).
  - Counting only `1` per valid window instead of `right - left + 1`.
- **Interview Tips:** Explain why `right - left + 1` avoids double-counting (each step counts subarrays *ending* at `right`).
- **Related Concepts:** Subarrays with K Different Integers (LC 992), Count Number of Nice Subarrays (LC 1248).
