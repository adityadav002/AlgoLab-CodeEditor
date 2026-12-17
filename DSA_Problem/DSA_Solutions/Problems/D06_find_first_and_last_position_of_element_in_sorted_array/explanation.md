# Find First and Last Position of Element in Sorted Array

## A. Problem Information
- **ID:** D06
- **Title:** Find First and Last Position of Element in Sorted Array
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/
- **Topic(s):** D Binary Search, Array
- **Pattern:** P47 · First / Last Occurrence (Secondary: P41 · Lower / Upper Bound)
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** Same template with a predicate that keeps moving past equal values.
- **What You Learn (Hint/Learning):** Two bounds
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **What it asks:** Given a non-decreasing sorted array `nums` and an integer `target`, find the starting and ending index of `target`. If `target` is not found, return `[-1, -1]`. Must run in `O(log n)` time.
- **Input / Output:**
  - Input: `vector<int>& nums`, `int target`
  - Output: `vector<int>` of size 2: `{firstIndex, lastIndex}` or `{-1, -1}`.
- **Constraints:**
  - `0 <= nums.length <= 10^5`
  - `-10^9 <= nums[i] <= 10^9`
  - `nums` is a non-decreasing array.
  - `-10^9 <= target <= 10^9`
- **Key Observations:**
  - The first position of `target` is `lower_bound(target)` (first index `i` with `nums[i] >= target`), provided `i < n` and `nums[i] == target`.
  - Once `first` is confirmed to exist, `target < 10^9`? Wait: `target` could be `10^9`, which is well below `INT_MAX` (`2 * 10^9`), so `target + 1` never overflows `int`. Thus `lower_bound(target + 1) - 1` (or `upper_bound(target) - 1`) gives the exact last position!

---

## D. Intuition
Instead of finding any occurrence of `target` and scanning linearly left/right (which degrades to `O(n)` when all elements equal `target`), run two `O(log n)` binary searches:
1. Find the **leftmost** index where `nums[i] >= target`. If out of range or `nums[first] != target`, `target` isn't in `nums`, so return `{-1, -1}`.
2. Find the **leftmost** index where `nums[i] >= target + 1` (equivalently `nums[i] > target`). Subtract `1` to get the **rightmost** index of `target`.

---

## E. Optimal Approach
1. Define helper `lowerBound(nums, target)` using the half-open `[0, n)` template:
   - While `lo < hi`: if `nums[mid] >= target`, `hi = mid`; else `lo = mid + 1`. Return `lo`.
2. Call `first = lowerBound(nums, target)`.
3. If `first == n || nums[first] != target`, return `{-1, -1}`.
4. Call `last = lowerBound(nums, target + 1) - 1` (note: since `-10^9 <= target <= 10^9`, `target + 1` fits in 32-bit `int`; alternatively, a separate `upperBound` checking `nums[mid] > target` avoids `target + 1` altogether).
5. Return `{first, last}`.

---

## F. C++ Solution
Reuses a single `lowerBound` helper to compute both the first and last occurrences in `O(log n)` time.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D06_find_first_and_last_position_of_element_in_sorted_array/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(log n)` — two binary searches, each `O(log n)`.
- **Auxiliary Space Complexity:** `O(1)` — constant extra space.
- **Total Space Complexity:** `O(n)` including `nums`.

---

## H. Dry Run
`nums = [5, 7, 7, 8, 8, 10]`, `target = 8`:
1. `lowerBound(nums, 8)`:
   - `[0, 6)`: `mid=3`, `nums[3]=8 >= 8` -> `hi=3`.
   - `[0, 3)`: `mid=1`, `nums[1]=7 < 8` -> `lo=2`.
   - `[2, 3)`: `mid=2`, `nums[2]=7 < 8` -> `lo=3`.
   - Returns `first = 3`. `nums[3] == 8` (valid).
2. `lowerBound(nums, 9)`:
   - `[0, 6)`: `mid=3`, `8 < 9` -> `lo=4`.
   - `[4, 6)`: `mid=5`, `10 >= 9` -> `hi=5`.
   - `[4, 5)`: `mid=4`, `8 < 9` -> `lo=5`.
   - Returns `5`, so `last = 5 - 1 = 4`.
3. Result: `{3, 4}`.

---

## I. Edge Cases
- Empty array `nums = []`: `first = 0 == n` -> returns `{-1, -1}`.
- `target` not in `nums`: either `first == n` or `nums[first] != target` -> returns `{-1, -1}`.
- All elements equal to `target` (e.g., `[2, 2, 2]`, `target = 2`): `first = 0`, `last = 3 - 1 = 2` -> `{0, 2}`.
- Single occurrence: `first == last`.

---

## J. Correctness Explanation
- `lowerBound(nums, x)` returns the smallest index `i in [0, n]` such that `nums[i] >= x` (with `nums[n] = +infinity`).
- Because `nums` is non-decreasing, all occurrences of `target` form a contiguous block `[first, last]`.
- `first` is the first element `>= target`, and since `nums[first] == target`, it is the first occurrence of `target`.
- `lowerBound(nums, target + 1)` is the first element `> target`, so the index immediately before it (`last`) must be `<= target`, and since `first <= last` (as `nums[first] == target < target + 1`), `nums[last] == target` and `last` is the last occurrence.

---

## K. Additional Learning Information
- **Key Takeaway:** Any range query `[first, last]` in a sorted array reduces cleanly to two `lower_bound` / `upper_bound` calls.
- **Pattern:** First / Last Occurrence (P47) & Lower / Upper Bound (P41).
- **Common Mistakes:**
  - Scanning linearly from a found index (becomes `O(n)` on arrays of duplicates).
  - Accessing `nums[first]` without first checking `first < n`.
  - Doing `target + 1` when `target` could be `INT_MAX` (if `INT_MAX` were allowed, use `nums[mid] > target` in `upperBound` instead).
- **Interview Tips:** Writing one clean `lowerBound` helper (or parameterized `bound`) keeps the code DRY and easy to verify.
- **Related Concepts:** Search Insert Position (D02), Count Occurrences in Sorted Array.
