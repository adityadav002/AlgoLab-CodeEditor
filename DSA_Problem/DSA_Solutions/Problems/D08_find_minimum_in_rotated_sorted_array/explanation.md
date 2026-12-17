# Find Minimum in Rotated Sorted Array

## A. Problem Information
- **ID:** D08
- **Title:** Find Minimum in Rotated Sorted Array
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/
- **Topic(s):** D Binary Search, Array
- **Pattern:** P42 · Rotated Sorted Array
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** At every mid one half is sorted; test whether the target lies inside the sorted half.
- **What You Learn (Hint/Learning):** Compare with the right end
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **What it asks:** Given a rotated sorted array `nums` of **unique** elements (originally sorted in ascending order, rotated `1` to `n` times), return the minimum element in `O(log n)` time.
- **Input / Output:**
  - Input: `vector<int>& nums`
  - Output: `int` (the minimum value in `nums`).
- **Constraints:**
  - `1 <= nums.length <= 5000`
  - `-5000 <= nums[i] <= 5000`
  - All integers of `nums` are unique.
- **Key Observations:**
  - Comparing `nums[mid]` with `nums[hi]` tells us which side contains the pivot (minimum):
    - If `nums[mid] > nums[hi]`, the rotation drop must be in `[mid + 1, hi]`, so the minimum is strictly to the right of `mid`.
    - If `nums[mid] <= nums[hi]`, `[mid, hi]` is sorted, so the minimum cannot be to the right of `mid` — it is at `mid` or to its left.

---

## D. Intuition
Why compare with `nums[hi]` instead of `nums[lo]`?
If an array is unrotated (e.g., `[1, 2, 3, 4, 5]`), `nums[mid] > nums[lo]` is `true` just like in `[3, 4, 5, 1, 2]`, so comparing with `nums[lo]` cannot distinguish whether the minimum is to the left or right without an extra sortedness check!
Comparing `nums[mid]` with `nums[hi]` handles **both** rotated and unrotated subarrays uniformly:
- `nums[mid] > nums[hi]` -> minimum is in `[mid + 1, hi]`.
- `nums[mid] <= nums[hi]` -> minimum is in `[lo, mid]`.

---

## E. Optimal Approach
1. Initialize `lo = 0`, `hi = nums.size() - 1`.
2. While `lo < hi`:
   - `mid = lo + (hi - lo) / 2`.
   - If `nums[mid] > nums[hi]`, set `lo = mid + 1`.
   - Else, set `hi = mid`.
3. Return `nums[lo]`.

---

## F. C++ Solution
Uses `[lo, hi]` with `while (lo < hi)` comparing `nums[mid]` against `nums[hi]` to converge directly on the minimum element.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D08_find_minimum_in_rotated_sorted_array/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(log n)` — search interval halves each iteration.
- **Auxiliary Space Complexity:** `O(1)` — only `lo`, `hi`, `mid`.
- **Total Space Complexity:** `O(n)` including `nums`.

---

## H. Dry Run
`nums = [3, 4, 5, 1, 2]`:
1. `lo = 0, hi = 4`: `mid = 2`, `nums[2] = 5 > nums[4] = 2` -> `lo = 3`.
2. `lo = 3, hi = 4`: `mid = 3`, `nums[3] = 1 <= nums[4] = 2` -> `hi = 3`.
3. `lo == hi == 3`: loop ends -> return `nums[3] = 1`.

`nums = [11, 13, 15, 17]` (rotated `n` times, i.e., sorted):
1. `lo = 0, hi = 3`: `mid = 1`, `13 <= 17` -> `hi = 1`.
2. `lo = 0, hi = 1`: `mid = 0`, `11 <= 13` -> `hi = 0`.
3. `lo == hi == 0`: return `nums[0] = 11`.

---

## I. Edge Cases
- Single element (`[1]`): loop doesn't run, returns `nums[0]`.
- Two elements (`[2, 1]`): `mid = 0`, `2 > 1` -> `lo = 1`, returns `1`.
- Unrotated (`[1, 2, 3]`): `hi` shrinks to `0`, returns `1`.

---

## J. Correctness Explanation
- **Loop Invariant:** The index of the minimum element `minIdx` always lies in `[lo, hi]`.
- Since all elements are distinct and `lo < hi`, `mid < hi`:
  - If `nums[mid] > nums[hi]`, `nums[mid]` cannot be the minimum, and the array must wrap around somewhere in `(mid, hi]`, so `minIdx in [mid + 1, hi]`.
  - If `nums[mid] < nums[hi]`, `[mid, hi]` is strictly increasing (otherwise there would be a drop in `(mid, hi]` making `nums[mid] > nums[hi]`), so `minIdx` cannot be in `[mid + 1, hi]`, meaning `minIdx in [lo, mid]`.
- When `lo == hi`, `lo == minIdx`.

---

## K. Additional Learning Information
- **Key Takeaway:** Comparing `nums[mid]` with `nums[hi]` (the right endpoint) cleanly separates rotated vs. sorted halves without needing a separate unrotated check.
- **Pattern:** Rotated Sorted Array (P42).
- **Common Mistakes:**
  - Setting `hi = mid - 1` when `nums[mid] <= nums[hi]`, which skips `mid` when `mid` is the minimum.
  - Comparing `nums[mid]` with `nums[lo]` without checking if `[lo, hi]` is already sorted.
- **Interview Tips:** Explain *why* comparing with `nums[hi]` works on unrotated arrays whereas comparing with `nums[lo]` fails without an extra check.
- **Related Concepts:** Search in Rotated Sorted Array (D07), Find Minimum in Rotated Sorted Array II (LeetCode 154).
