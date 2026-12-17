# H16 · Sort an Array

## A. Problem Information
- **ID:** H16
- **Title:** Sort an Array
- **Platform:** LeetCode (912)
- **URL:** https://leetcode.com/problems/sort-an-array/
- **Topic(s):** Array, Divide and Conquer, Sorting
- **Pattern:** P88 · Divide and Conquer
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Split, solve halves, combine. Keep the combine step linear.
- **What You Learn (Hint/Learning):** Merge sort
- **Complexity:** O(n log n) typical
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Goal:** Given an integer array `nums`, sort it in ascending order and return it.
- **Constraint Highlights:**
  - `1 <= nums.length <= 5 * 10^4`
  - `-5 * 10^4 <= nums[i] <= 5 * 10^4`
  - You must solve the problem without using any built-in sorting functions in `O(n log n)` time complexity and with the smallest space complexity possible.
- **Key Observations:**
  - Standard Quicksort without randomization can degrade to $O(n^2)$ on already-sorted or adversarial inputs (e.g., all equal elements without 3-way partitioning).
  - Merge Sort guarantees $O(n \log n)$ worst-case time complexity and is stable.
  - Pre-allocating a single temporary buffer `temp` of size `n` avoids repeated heap allocations during recursion.

## D. Intuition
Divide the array into two halves recursively until subarrays of size 1 are reached (which are trivially sorted). Then merge each pair of sorted halves in linear time using two pointers into a pre-allocated temporary buffer, and copy back.

## E. Optimal Approach
1. Allocate a single auxiliary vector `temp` of size `n`.
2. Recursively split `[left, right]` at `mid = left + (right - left) / 2`.
3. Sort `[left, mid]` and `[mid + 1, right]`.
4. **Early-exit optimization:** If `nums[mid] <= nums[mid + 1]`, the combined range is already sorted, so skip the merge step.
5. Otherwise, merge the two sorted halves into `temp[left..right]` using two pointers, then copy `temp[left..right]` back to `nums[left..right]`.

**Trade-offs:**
- **Merge Sort:** Guaranteed $O(n \log n)$ worst-case time, stable, requires $O(n)$ auxiliary space.
- **Heap Sort:** $O(n \log n)$ worst-case time and $O(1)$ auxiliary space, but not stable and typically slower in practice due to poor cache locality.
- **Randomized 3-Way Quicksort:** $O(n \log n)$ expected time, $O(\log n)$ stack space, though theoretical worst-case is $O(n^2)$.

## F. C++ Solution
Uses top-down Merge Sort with a single shared `temp` buffer and an already-sorted check (`nums[mid] <= nums[mid + 1]`).
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H16_sort_an_array/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ in best, average, and worst cases (recurrence $T(n) = 2T(n/2) + O(n)$). With the early-exit check, an already-sorted array runs in $O(n)$ time.
- **Auxiliary Space:** $O(n)$ for the single `temp` array plus $O(\log n)$ recursion stack depth, giving $O(n)$ total auxiliary space.
- **Total Space:** $O(n)$ including the input array.

## H. Dry Run
Input: `nums = [5, 2, 3, 1]`
1. Split `[0..3]` into `[0..1]` (`[5, 2]`) and `[2..3]` (`[3, 1]`).
2. `[0..1]`: split into `[5]` and `[2]`, merge -> `[2, 5]`.
3. `[2..3]`: split into `[3]` and `[1]`, merge -> `[1, 3]`.
4. Merge `[2, 5]` and `[1, 3]`:
   - `1 < 2` -> `temp[0] = 1`
   - `2 < 3` -> `temp[1] = 2`
   - `3 < 5` -> `temp[2] = 3`
   - remaining `5` -> `temp[3] = 5`
5. Copy back -> `[1, 2, 3, 5]`.

## I. Edge Cases
- Single-element array (`n = 1`): returns immediately.
- Already sorted or reverse-sorted array: handled in $O(n)$ (sorted) or $O(n \log n)$ (reverse-sorted).
- All duplicate elements: `nums[i] <= nums[j]` preserves stability and finishes cleanly.
- Negative values: handled identically to positive values.

## J. Correctness Explanation
- **Base case:** A subarray of length $\le 1$ is sorted.
- **Inductive step:** Assuming `nums[left..mid]` and `nums[mid+1..right]` are sorted, the two-pointer merge always selects the smallest remaining element from the fronts of the two halves, producing a sorted `temp[left..right]` containing the exact multiset of elements from `nums[left..right]`.

## K. Additional Learning Information
- **Key Takeaway:** Pre-allocating a single temporary buffer in Merge Sort eliminates $O(n \log n)$ dynamic memory allocations and keeps the constant factor low.
- **Pattern:** Divide and Conquer (`P88`).
- **Common Mistakes:** Allocating a new vector inside `merge()` on every recursive call (causes TLE/MLE); writing `(left + right) / 2` instead of `left + (right - left) / 2`.
- **Related Concepts:** Counting Inversions, Reverse Pairs (H20), Timsort, Bottom-up Iterative Merge Sort.
