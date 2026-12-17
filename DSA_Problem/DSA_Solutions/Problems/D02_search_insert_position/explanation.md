# Search Insert Position

## A. Problem Information
- **ID:** D02
- **Title:** Search Insert Position
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/search-insert-position/
- **Topic(s):** D Binary Search, Array
- **Pattern:** P41 · Lower / Upper Bound
- **Difficulty:** Easy (Level: Foundation)

---

## B. Original Information from Excel
- **Approach:** First index with a[i] >= x (lower) or > x (upper) using the predicate template.
- **What You Learn (Hint/Learning):** Lower bound
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **What it asks:** Given a sorted array of distinct integers `nums` and a `target` value, return the index if `target` is found. If not, return the index where it would be if it were inserted in order.
- **Input / Output:**
  - Input: `vector<int>& nums`, `int target`
  - Output: `int` (the insertion index in `[0, nums.size()]`).
- **Constraints:**
  - `1 <= nums.length <= 10^4`
  - `-10^4 <= nums[i] <= 10^4`
  - `nums` contains distinct values sorted in ascending order.
  - `-10^4 <= target <= 10^4`
- **Key Observations:**
  - Whether `target` is present or not, the answer is the **first index `i`** in `[0, n]` such that `nums[i] >= target` (treating `nums[n] = +infinity`). This is the exact definition of `lower_bound`.

---

## D. Intuition
Consider the boolean predicate `P(i) = (nums[i] >= target)`. Because `nums` is sorted, `P` is monotonic: `false, false, ..., false, true, true, ..., true`.
We want the leftmost index where `P(i)` is `true` (or `n` if `P(i)` is `false` for all `0 <= i < n`).
Using a half-open search range `[lo, hi)` initialized to `[0, n]`:
- If `nums[mid] >= target`, `mid` could be the answer, so keep it: `hi = mid`.
- Otherwise `nums[mid] < target`, so `mid` and everything before it cannot be the answer: `lo = mid + 1`.

---

## E. Optimal Approach
1. Initialize `lo = 0` and `hi = nums.size()`.
2. While `lo < hi`:
   - `mid = lo + (hi - lo) / 2`.
   - If `nums[mid] >= target`, set `hi = mid`.
   - Else, set `lo = mid + 1`.
3. Return `lo`.

**Alternatives / Trade-offs:**
- In C++ STL, `lower_bound(nums.begin(), nums.end(), target) - nums.begin()` does the exact same thing, but writing the loop directly demonstrates mastery of the lower-bound template.

---

## F. C++ Solution
Implements `lower_bound` over the half-open interval `[0, n)` to find the first index where `nums[i] >= target`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D02_search_insert_position/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(log n)` — the search interval `[lo, hi)` halves each iteration.
- **Auxiliary Space Complexity:** `O(1)` — constant extra variables.
- **Total Space Complexity:** `O(n)` including `nums`.

---

## H. Dry Run
`nums = [1, 3, 5, 6]`, `target = 2`:
1. `lo = 0, hi = 4`: `mid = 2`, `nums[2] = 5 >= 2` -> `hi = 2`.
2. `lo = 0, hi = 2`: `mid = 1`, `nums[1] = 3 >= 2` -> `hi = 1`.
3. `lo = 0, hi = 1`: `mid = 0`, `nums[0] = 1 < 2` -> `lo = 1`.
4. `lo == hi == 1`: loop ends -> return `1`.

`nums = [1, 3, 5, 6]`, `target = 7`:
1. `lo = 0, hi = 4`: `mid = 2`, `5 < 7` -> `lo = 3`.
2. `lo = 3, hi = 4`: `mid = 3`, `6 < 7` -> `lo = 4`.
3. `lo == hi == 4`: return `4` (insert at end).

---

## I. Edge Cases
- `target < nums[0]`: `hi` shrinks down to `0`, returns `0`.
- `target > nums.back()`: `lo` advances to `n`, returns `n`.
- Single element `nums = [1]`, `target = 0` -> `0`; `target = 1` -> `0`; `target = 2` -> `1`.

---

## J. Correctness Explanation
- **Loop Invariant:** For all `i < lo`, `nums[i] < target`; for all `i >= hi` (within `[0, n)`), `nums[i] >= target`.
- At termination `lo == hi`, so every index `< lo` is strictly less than `target`, and every index `>= lo` (if `< n`) is `>= target`. Thus `lo` is the exact insertion index.
- Since `lo < hi` implies `lo <= mid < hi`, both `hi = mid` and `lo = mid + 1` strictly shrink `hi - lo`, guaranteeing termination.

---

## K. Additional Learning Information
- **Key Takeaway:** Initializing `hi = n` (half-open `[0, n)`) naturally handles the case where `target` is larger than all elements without any extra `if` check.
- **Pattern:** Lower / Upper Bound (P41).
- **Common Mistakes:**
  - Initializing `hi = n - 1` in a `[lo, hi)` loop, which makes it impossible to return `n` when `target > nums.back()`.
- **Interview Tips:** Frame the problem as finding the first `true` of a monotonic predicate `nums[i] >= target`.
- **Related Concepts:** `std::lower_bound`, `std::upper_bound`, First Bad Version (D03).
