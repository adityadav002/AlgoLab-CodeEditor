# D20 · Median of Two Sorted Arrays

## A. Problem Information
- **ID:** D20
- **Title:** Median of Two Sorted Arrays
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/median-of-two-sorted-arrays/
- **Topic(s):** D Binary Search
- **Pattern:** P40 · Binary Search (standard)
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Halve the space using a yes/no test. Use lo+(hi-lo)//2 and one consistent inclusive/exclusive template.
- **What You Learn (Hint/Learning):** Partition search
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given two sorted integer arrays `nums1` of size `m` and `nums2` of size `n`, return the median of the two sorted arrays combined.
- **Input / Output:** Two `vector<int>` inputs (`nums1`, `nums2`), returning a `double`.
- **Constraints:**
  - `0 <= m, n <= 1000`
  - `1 <= m + n <= 2000`
  - `-10^6 <= nums1[i], nums2[i] <= 10^6`
  - Required overall time complexity: `O(log(m + n))`.
- **Key Observations:**
  - Merging the arrays takes `O(m + n)` time, which violates the `O(log(m + n))` requirement.
  - Finding the median is equivalent to partitioning the combined elements into a left half of size `(m + n + 1) / 2` and a right half of size `(m + n) / 2` such that every element in the left half is `<=` every element in the right half.

## D. Intuition
Instead of merging, we can binary search for the exact cut position `i` in the smaller array `nums1`. Once `i` elements are taken from `nums1` for the left partition, the number of elements taken from `nums2` is fixed at `j = (m + n + 1) / 2 - i`. Because both arrays are sorted, we only need to check the four boundary elements around the two cuts: `left1 = nums1[i-1]`, `right1 = nums1[i]`, `left2 = nums2[j-1]`, and `right2 = nums2[j]`.

## E. Optimal Approach
1. Ensure `nums1` is the smaller array (`m <= n`) by swapping if `nums1.size() > nums2.size()`. This guarantees `j = half - i` is always in `[0, n]` and bounds runtime to `O(log(min(m, n)))`.
2. Let `half = (m + n + 1) / 2`. Binary search `i` over `[0, m]`.
3. Compute `j = half - i`. Use `INT_MIN` when a left boundary index is `-1` (empty left part) and `INT_MAX` when a right boundary index equals the array length (empty right part).
4. Check the partition condition:
   - If `left1 <= right2 && left2 <= right1`, we found the valid partition:
     - If `m + n` is odd, return `max(left1, left2)`.
     - If `m + n` is even, return `(max(left1, left2) + min(right1, right2)) / 2.0`.
   - If `left1 > right2`, `i` is too large, so set `hi = i - 1`.
   - Otherwise (`left2 > right1`), `i` is too small, so set `lo = i + 1`.
5. **Alternatives / Trade-offs:**
   - Two-pointer merge: `O(m + n)` time, `O(1)` space — too slow.
   - `k`-th smallest element binary search: `O(log m + log n)` time — also valid, slightly more recursive overhead. Partition binary search is cleaner and `O(log(min(m, n)))`.

## F. C++ Solution
Uses binary search on the smaller array's partition index with sentinel values `INT_MIN` and `INT_MAX` to handle empty left/right partitions cleanly, and `long long` addition to prevent overflow when averaging.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D20_median_of_two_sorted_arrays/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(log(min(m, n)))` — binary search runs on `[0, min(m, n)]`.
- **Auxiliary Space:** `O(1)` — only a constant number of integer variables are used.
- **Total Space:** `O(1)` extra space (inputs are passed by reference).

## H. Dry Run
Input: `nums1 = [1, 3]`, `nums2 = [2]` (`m = 2, n = 1`).
1. `nums1.size() > nums2.size()`, so swap: `nums1 = [2]`, `nums2 = [1, 3]`, `m = 1, n = 2`.
2. `half = (1 + 2 + 1) / 2 = 2`. `lo = 0, hi = 1`.
3. Iteration 1: `i = 0`, `j = 2 - 0 = 2`.
   - `left1 = INT_MIN`, `right1 = 2`
   - `left2 = nums2[1] = 3`, `right2 = INT_MAX`
   - `left2 (3) > right1 (2)` -> `lo = i + 1 = 1`.
4. Iteration 2: `i = 1`, `j = 2 - 1 = 1`.
   - `left1 = nums1[0] = 2`, `right1 = INT_MAX`
   - `left2 = nums2[0] = 1`, `right2 = nums2[1] = 3`
   - `left1 (2) <= right2 (3)` and `left2 (1) <= right1 (INT_MAX)` -> valid partition!
5. `m + n = 3` (odd) -> return `max(2, 1) = 2.0`.

## I. Edge Cases
- One array is empty (`m = 0` or `n = 0`): sentinel `INT_MIN`/`INT_MAX` handles it seamlessly.
- All elements of `nums1` are smaller or larger than `nums2` (`i = 0` or `i = m`).
- Single element total (`m + n = 1`).
- Negative numbers and duplicate values across both arrays.

## J. Correctness Explanation
- **Invariant:** Throughout the binary search, there exists a valid partition index `i*` in `[lo, hi]`.
- Because `nums1` and `nums2` are sorted, `left1 <= right1` and `left2 <= right2` always hold. Thus, a partition has `max(left_half) <= min(right_half)` if and only if `left1 <= right2` and `left2 <= right1`.
- If `left1 > right2`, increasing `i` only increases `left1` and decreases `right2`, so no `i' >= i` can be valid; discarding `[i, hi]` preserves `i*`. Symmetrically, if `left2 > right1`, no `i' <= i` can be valid.

## K. Additional Learning Information
- **Key Takeaway:** Always binary search on the smaller array so `j = half - i` never goes out of bounds `[0, n]`.
- **Pattern:** Binary Search on Partition.
- **Common Mistakes:**
  - Not swapping `nums1` and `nums2`, causing `j` to become negative or `> n`.
  - Off-by-one errors in `half` for odd vs. even total lengths.
- **Interview Tips:** State the `O(min(m, n))` search space upfront and explain why `INT_MIN`/`INT_MAX` sentinels eliminate boundary `if` branches.
- **Related Concepts:** K-th Element of Two Sorted Arrays, Median of Data Stream.
