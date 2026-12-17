# B06 — Squares of a Sorted Array

## A. Problem Information
- **ID:** B06
- **Title:** Squares of a Sorted Array
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/squares-of-a-sorted-array/
- **Topic(s):** Two Pointers
- **Pattern:** P20 · Opposite-Direction Two Pointers, P07 · Sorting-Based Patterns
- **Difficulty:** Easy (`Easy`)

---

## B. Original Information from Excel
- **Approach:** Pointers at both ends of sorted/symmetric data; move the one that can only improve the answer, and be able to justify why.
- **What You Learn:** Largest at the ends
- **Complexity:** O(n), O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer array `nums` sorted in **non-decreasing** order, return an array of the squares of each number sorted in non-decreasing order.

- **Input:** `vector<int>& nums` (`1 <= nums.length <= 10^4`, `-10^4 <= nums[i] <= 10^4`).
- **Output:** `vector<int>` — sorted squares.
- **Key Observations:**
  1. Squaring negative numbers reverses their relative order, so the squares form a V-shaped (bitonic: decreasing then increasing) sequence.
  2. Therefore, the **largest** square in any remaining subarray `[left..right]` must be at one of the two ends: `nums[left]^2` or `nums[right]^2`.

---

## D. Intuition
Instead of squaring and sorting in $O(n \log n)$, place two pointers at `left = 0` and `right = n - 1`. At each step, compare `nums[left]^2` and `nums[right]^2`, write the **larger** one into `result` from the back (`write = n - 1` down to `0`), and move that pointer inward.

---

## E. Optimal Approach
1. Allocate `result(n)` and set `left = 0`, `right = n - 1`, `write = n - 1`.
2. While `left <= right`:
   - Compute `leftSq = nums[left] * nums[left]` and `rightSq = nums[right] * nums[right]`.
   - If `leftSq > rightSq`, `result[write--] = leftSq`, `++left`.
   - Else, `result[write--] = rightSq`, `--right`.
3. Return `result`.

---

## F. C++ Solution
Uses opposite-direction two pointers filling the result array from back to front in $O(n)$ time.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B06_squares_of_a_sorted_array/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — single pass with `left` and `right` meeting in the middle.
- **Auxiliary Space:** $O(1)$ — excluding the required output vector `result` of size `n` (total space $O(n)$).
- **Total Space:** $O(n)$ — for `nums` and `result`.

---

## H. Dry Run
Input: `nums = [-4, -1, 0, 3, 10]`
- `left = 0 (-4), right = 4 (10), write = 4`: `16 < 100` → `result[4] = 100`, `right = 3`
- `left = 0 (-4), right = 3 (3), write = 3`: `16 > 9` → `result[3] = 16`, `left = 1`
- `left = 1 (-1), right = 3 (3), write = 2`: `1 < 9` → `result[2] = 9`, `right = 2`
- `left = 1 (-1), right = 2 (0), write = 1`: `1 > 0` → `result[1] = 1`, `left = 2`
- `left = 2 (0), right = 2 (0), write = 0`: `0 <= 0` → `result[0] = 0`, `right = 1`
Return `[0, 1, 9, 16, 100]`.

---

## I. Edge Cases
- **All non-negative (`[0, 1, 2]`):** Always picks `right` from back to front.
- **All negative (`[-5, -3, -1]`):** Always picks `left` from back to front.
- **Single element (`[-3]`):** `left == right`, puts `9` at `result[0]`.

---

## J. Correctness Explanation
**Invariant:** At each step, `result[write+1..n-1]` is sorted in non-decreasing order and contains the `n - 1 - write` largest squares of `nums`. Because `nums` is sorted, `max(|nums[k]| : left <= k <= right)` is attained at `left` or `right`, so `max(nums[left]^2, nums[right]^2)` is guaranteed to be the next largest remaining square.

---

## K. Additional Learning Information
- **Key Takeaway:** Whenever a monotonic transformation (like $x^2$) creates a bitonic sequence with maxima at the two ends, opposite-direction two pointers can merge/sort in $O(n)$ time by filling from the back.
- **Pattern:** Opposite-Direction Two Pointers (`P20`).
- **Common Mistakes:** Using `left < right` instead of `left <= right` (misses the final middle element at `result[0]`).
- **Interview Tips:** Mention that `nums[i]^2 <= 10^8` fits comfortably in 32-bit `int`.
- **Related Concepts:** Merge Sorted Array (B03), Sort Transformed Array.
