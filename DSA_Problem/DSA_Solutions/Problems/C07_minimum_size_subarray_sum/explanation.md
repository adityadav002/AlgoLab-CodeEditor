# C07 · Minimum Size Subarray Sum

## A. Problem Information
- **ID:** C07
- **Title:** Minimum Size Subarray Sum
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/minimum-size-subarray-sum/
- **Topic(s):** Arrays, Sliding Window
- **Pattern:** P31 · Variable Window (Longest Valid) — *Shortest Valid* variant
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Expand right; shrink left while invalid. Needs monotonic validity (shrinking never breaks a valid window).
- **What You Learn (Hint / Learning):** Shrink while valid
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an array of positive integers `nums` and a positive integer `target`, return the minimal length of a contiguous subarray of which the sum is greater than or equal to `target`. If there is no such subarray, return `0` instead.
- **Input / Output:**
  - Input: `int target`, `vector<int>& nums`
  - Output: `int` (minimum subarray length, or `0`)
- **Constraints:**
  - $1 \le \text{target} \le 10^9$
  - $1 \le \text{nums.length} \le 10^5$
  - $1 \le \text{nums}[i] \le 10^4$
- **Key Observations:**
  1. All elements are **positive** ($\text{nums}[i] \ge 1$). Expanding the window strictly increases the sum, and shrinking strictly decreases it.
  2. Unlike "longest valid window" (where we shrink while *invalid*), for "shortest valid window" we **shrink while valid** (`sum >= target`) and record the minimum length inside the `while` loop.

## D. Intuition
To find the shortest subarray ending at `right` with sum $\ge \text{target}$, we expand `right` to accumulate `sum`. As soon as `sum >= target`, the current window `[left, right]` is valid, so we try to make it as short as possible by advancing `left` while `sum >= target` still holds, updating `best` at each valid state.

## E. Optimal Approach
1. Initialize `left = 0`, `sum = 0`, `best = INT_MAX`.
2. For `right = 0` to `n - 1`:
   - Add `nums[right]` to `sum`.
   - While `sum >= target`:
     - Update `best = min(best, right - left + 1)`.
     - Subtract `nums[left]` from `sum` and increment `left`.
3. Return `0` if `best == INT_MAX`, else `best`.

**Alternatives & Trade-offs:**
- Prefix sums + binary search: $O(n \log n)$ time, $O(n)$ space. Sliding window achieves $O(n)$ time and $O(1)$ space.
- If `nums` could contain negative numbers, sliding window would fail; one would use a monotonic deque on prefix sums (LC 862).

## F. C++ Solution
The solution uses a variable-size sliding window that expands `right` and shrinks `left` while `sum >= target`, tracking the minimum valid length in $O(n)$ time and $O(1)$ space.

See [solution.cpp](solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — `left` and `right` each move forward at most `n` times.
- **Auxiliary Space Complexity:** $O(1)$ — constant scalar variables.
- **Total Space Complexity:** $O(n)$ — for the input vector `nums`.

## H. Dry Run
Suppose `target = 7`, `nums = [2, 3, 1, 2, 4, 3]`.
- `r = 0 (2)`: `sum = 2 < 7`.
- `r = 1 (3)`: `sum = 5 < 7`.
- `r = 2 (1)`: `sum = 6 < 7`.
- `r = 3 (2)`: `sum = 8 >= 7`:
  - `best = min(INF, 4) = 4`, `sum = 8 - 2 = 6 < 7`, `l = 1`.
- `r = 4 (4)`: `sum = 10 >= 7`:
  - `best = min(4, 4) = 4`, `sum = 10 - 3 = 7 >= 7`, `l = 2`.
  - `best = min(4, 3) = 3`, `sum = 7 - 1 = 6 < 7`, `l = 3`.
- `r = 5 (3)`: `sum = 9 >= 7`:
  - `best = min(3, 3) = 3`, `sum = 9 - 2 = 7 >= 7`, `l = 4`.
  - `best = min(3, 2) = 2`, `sum = 7 - 4 = 3 < 7`, `l = 5`.
Return `2` (subarray `[4, 3]`).

## I. Edge Cases
- **No valid subarray:** e.g. `target = 100`, `nums = [1, 2, 3]` -> `best` stays `INT_MAX`, returns `0`.
- **Single element $\ge \text{target}$:** Returns `1`.
- **Large sum:** Total sum can be $10^5 \times 10^4 = 10^9$, which fits in `int`, and `long long` prevents overflow even for larger constraints.

## J. Correctness Explanation
Because all `nums[i] > 0`, for any `right`, if `left*` is the largest index $\le \text{right}$ such that `sum(nums[left*..right]) >= target`, then `[left*, right]` is the shortest valid subarray ending at `right`. Since `sum` is strictly increasing with window size, `left*` is monotonically non-decreasing as `right` increases. Thus, advancing `left` never skips a valid shorter window for any future `right' > right`.

## K. Additional Learning Information
- **Key Takeaway:** Contrast "Longest Valid" (shrink while invalid, update outside `while`) with "Shortest Valid" (shrink while valid, update inside `while`).
- **Pattern:** P31 · Variable Window (Shortest Valid variant).
- **Common Mistakes:**
  - Updating `best` *outside* the `while` loop (when the window is no longer valid!).
  - Returning `INT_MAX` instead of `0` when no valid subarray exists.
- **Interview Tips:** Explicitly mention that positivity of `nums[i]` is required for sliding window monotonicity, and contrast with LC 862 when negatives are allowed.
- **Related Concepts:** Shortest Subarray with Sum at Least K (LC 862), Minimum Window Substring (LC 76).
