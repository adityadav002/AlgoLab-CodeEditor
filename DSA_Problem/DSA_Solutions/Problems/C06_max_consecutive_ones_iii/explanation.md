# C06 · Max Consecutive Ones III

## A. Problem Information
- **ID:** C06
- **Title:** Max Consecutive Ones III
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/max-consecutive-ones-iii/
- **Topic(s):** Arrays, Sliding Window
- **Pattern:** P31 · Variable Window (Longest Valid)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Expand right; shrink left while invalid. Needs monotonic validity (shrinking never breaks a valid window).
- **What You Learn (Hint / Learning):** Budgeted zeros
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given a binary array `nums` and an integer `k`, return the maximum number of consecutive `1`s in the array if you can flip at most `k` `0`s.
- **Input / Output:**
  - Input: `vector<int>& nums`, `int k`
  - Output: `int` (maximum length of valid subarray)
- **Constraints:**
  - $1 \le \text{nums.length} \le 10^5$
  - `nums[i]` is either `0` or `1`.
  - $0 \le k \le \text{nums.length}$
- **Key Observations:**
  1. Flipping at most `k` `0`s to `1`s is equivalent to finding the longest contiguous subarray containing at most `k` `0`s.
  2. The condition `zeros <= k` is monotonic: shrinking a window never increases `zeros`.

## D. Intuition
Think of `k` as a budget of `0`s we are allowed to include in our window `[left, right]`. We expand `right` and count `0`s. Whenever `zeros > k`, we exceed our budget, so we advance `left` until a `0` is evicted and `zeros <= k` again.

## E. Optimal Approach
1. Initialize `left = 0`, `zeros = 0`, `best = 0`.
2. For `right = 0` to `n - 1`:
   - If `nums[right] == 0`, increment `zeros`.
   - While `zeros > k`:
     - If `nums[left] == 0`, decrement `zeros`.
     - Increment `left`.
   - Update `best = max(best, right - left + 1)`.
3. Return `best`.

**Alternatives & Trade-offs:**
- Prefix sums + binary search: $O(n \log n)$ time, $O(n)$ space. Sliding window achieves $O(n)$ time and $O(1)$ space.

## F. C++ Solution
The solution maintains a variable-size sliding window with at most `k` zeros, expanding `right` and shrinking `left` whenever the zero count exceeds `k`.

See [solution.cpp](solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — `left` and `right` each traverse the array at most once.
- **Auxiliary Space Complexity:** $O(1)$ — only scalar counters.
- **Total Space Complexity:** $O(n)$ — for the input vector `nums`.

## H. Dry Run
Suppose `nums = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0]`, `k = 2`.
- `r = 0..2`: `zeros = 0`, `best = 3`.
- `r = 3 (0)`: `zeros = 1 <= 2`, `best = 4`.
- `r = 4 (0)`: `zeros = 2 <= 2`, `best = 5`.
- `r = 5 (0)`: `zeros = 3 > 2` -> shrink `l = 0..3`: drops `0` at `3`, `l = 4`, `zeros = 2`, `best = 5`.
- `r = 6..9 (1s)`: `zeros = 2`, `len` grows to `9 - 4 + 1 = 6`, `best = 6`.
- `r = 10 (0)`: `zeros = 3 > 2` -> shrink `l = 4`: drops `0` at `4`, `l = 5`, `zeros = 2`, `len = 6`, `best = 6`.
Return `6`.

## I. Edge Cases
- **`k = 0`:** Finds the longest contiguous sequence of `1`s.
- **All `0`s (`[0, 0, 0]`, `k = 2`):** Returns `min(n, k) = 2`.
- **`k >= total_zeros`:** Entire array is valid, returns `n`.

## J. Correctness Explanation
At the end of each iteration `right`, `left` is the smallest index such that `nums[left..right]` contains at most `k` zeros (because if `left - 1` were valid, we wouldn't have advanced `left` past `left - 1`). Thus `right - left + 1` is the longest valid subarray ending at `right`. Taking the maximum over all `right` yields the global maximum.

## K. Additional Learning Information
- **Key Takeaway:** Reframe "flip at most `k` elements" into "subarray with at most `k` bad elements."
- **Pattern:** P31 · Variable Window (Longest Valid).
- **Common Mistakes:**
  - Trying to actually modify `nums` instead of just counting zeros.
  - Using `if (zeros > k)` without realizing `best` only stays accurate if `left` moves by 1 (both `if` and `while` work for max length, though `while` keeps the window strictly valid at every step).
- **Interview Tips:** Note that this is a special case of LC 424 (Longest Repeating Character Replacement) where only `1`s are targeted.
- **Related Concepts:** Max Consecutive Ones II (LC 487), Maximize the Confusion of an Exam (LC 2024), Longest Subarray of 1's After Deleting One Element (LC 1493).
