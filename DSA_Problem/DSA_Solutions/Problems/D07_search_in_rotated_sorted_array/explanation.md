# Search in Rotated Sorted Array

## A. Problem Information
- **ID:** D07
- **Title:** Search in Rotated Sorted Array
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/search-in-rotated-sorted-array/
- **Topic(s):** D Binary Search, Array
- **Pattern:** P42 · Rotated Sorted Array
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** At every mid one half is sorted; test whether the target lies inside the sorted half.
- **What You Learn (Hint/Learning):** Find the sorted half
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **What it asks:** Given an integer array `nums` sorted in ascending order with **distinct** values that has been rotated at an unknown pivot, and an integer `target`, return the index of `target` if it is in `nums`, or `-1` otherwise. Must run in `O(log n)` time.
- **Input / Output:**
  - Input: `vector<int>& nums`, `int target`
  - Output: `int` (index of `target` or `-1`).
- **Constraints:**
  - `1 <= nums.length <= 5000`
  - `-10^4 <= nums[i], target <= 10^4`
  - All values of `nums` are unique.
- **Key Observations:**
  - Splitting a rotated sorted array at `mid` always leaves **at least one** of `[lo, mid]` or `[mid, hi]` completely sorted in ascending order.
  - Because `nums` has distinct elements, `nums[lo] <= nums[mid]` holds if and only if `[lo, mid]` is sorted (equality happens when `lo == mid`).

---

## D. Intuition
Even though the whole array isn't sorted, we can still discard half the array at every step:
1. Identify which half is sorted:
   - If `nums[lo] <= nums[mid]`, `[lo, mid]` is sorted.
   - Otherwise, `[mid, hi]` is sorted.
2. Check if `target` lies within the sorted half's value range (`[nums[lo], nums[mid])` or `(nums[mid], nums[hi]]`):
   - If yes, search inside that sorted half.
   - If no, `target` must be in the other half.

---

## E. Optimal Approach
1. Initialize `lo = 0`, `hi = nums.size() - 1`.
2. While `lo <= hi`:
   - `mid = lo + (hi - lo) / 2`.
   - If `nums[mid] == target`, return `mid`.
   - If `nums[lo] <= nums[mid]` (`[lo, mid]` is sorted):
     - If `nums[lo] <= target && target < nums[mid]`, set `hi = mid - 1`.
     - Else, set `lo = mid + 1`.
   - Else (`[mid, hi]` is sorted):
     - If `nums[mid] < target && target <= nums[hi]`, set `lo = mid + 1`.
     - Else, set `hi = mid - 1`.
3. Return `-1`.

---

## F. C++ Solution
Single-pass modified binary search that determines the sorted half at each `mid` and narrows the search range accordingly.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D07_search_in_rotated_sorted_array/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(log n)` — search interval halves on every iteration.
- **Auxiliary Space Complexity:** `O(1)` — only `lo`, `hi`, `mid`.
- **Total Space Complexity:** `O(n)` including `nums`.

---

## H. Dry Run
`nums = [4, 5, 6, 7, 0, 1, 2]`, `target = 0`:
1. `lo = 0, hi = 6`: `mid = 3`, `nums[3] = 7 != 0`. `nums[0] = 4 <= nums[3] = 7` -> left `[0..3]` is sorted. `0` is not in `[4, 7)` -> `lo = 4`.
2. `lo = 4, hi = 6`: `mid = 5`, `nums[5] = 1 != 0`. `nums[4] = 0 <= nums[5] = 1` -> left `[4..5]` is sorted. `0` is in `[0, 1)` -> `hi = 4`.
3. `lo = 4, hi = 4`: `mid = 4`, `nums[4] = 0 == 0` -> return `4`.

---

## I. Edge Cases
- Unrotated array (`[1, 2, 3, 4, 5]`): `nums[lo] <= nums[mid]` is always true, behaves like standard binary search.
- Single element (`[1]`, `target = 0` or `1`): `lo == mid`, `nums[lo] <= nums[mid]` is true, returns `0` or `-1`.
- Two elements (`[3, 1]`, `target = 1`): `mid = 0`, `nums[0] <= nums[0]`, `1` not in `[3, 3)`, `lo = 1`, finds `1` at index `1`.

---

## J. Correctness Explanation
- A rotated sorted array has at most one "drop" (where `nums[i] > nums[i + 1]`).
- Therefore, `[lo, mid]` and `[mid, hi]` cannot both contain the drop; at least one is strictly increasing.
- If `[lo, mid]` is sorted (`nums[lo] <= nums[mid]`), every element in `[lo, mid]` lies in `[nums[lo], nums[mid]]`, so `target` can be in `[lo, mid - 1]` if and only if `nums[lo] <= target < nums[mid]`.
- The symmetric argument holds when `[mid, hi]` is sorted. Thus `target` is never discarded if present.

---

## K. Additional Learning Information
- **Key Takeaway:** Always use `<=` in `nums[lo] <= nums[mid]` because `mid` can equal `lo` when `hi == lo + 1`.
- **Pattern:** Rotated Sorted Array (P42).
- **Common Mistakes:**
  - Using `<` instead of `<=` in `nums[lo] <= nums[mid]`, which misclassifies a 2-element range `[lo, lo + 1]` when `target` is at `hi`.
  - Forgetting the inclusive boundary check `nums[lo] <= target` or `target <= nums[hi]`.
- **Interview Tips:** Mention that if duplicates were allowed (LeetCode 81), `nums[lo] == nums[mid] == nums[hi]` would require shrinking `lo++` and `hi--`, degrading worst-case time to `O(n)`.
- **Related Concepts:** Find Minimum in Rotated Sorted Array (D08), Search in Rotated Sorted Array II (LeetCode 81).
