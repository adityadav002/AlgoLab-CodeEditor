# Find Peak Element

## A. Problem Information
- **ID:** D09
- **Title:** Find Peak Element
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/find-peak-element/
- **Topic(s):** D Binary Search, Array
- **Pattern:** P45 · Peak Finding
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** Compare a[mid] with a[mid+1] and move toward the rising side.
- **What You Learn (Hint/Learning):** Follow the slope
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **What it asks:** A peak element is an element strictly greater than its neighbors. Given a 0-indexed integer array `nums` where `nums[-1] = nums[n] = -infinity` and `nums[i] != nums[i + 1]` for all valid `i`, find **any** peak element and return its index in `O(log n)` time.
- **Input / Output:**
  - Input: `vector<int>& nums`
  - Output: `int` (index of any peak element).
- **Constraints:**
  - `1 <= nums.length <= 1000`
  - `-2^31 <= nums[i] <= 2^31 - 1`
  - `nums[i] != nums[i + 1]` for all valid `i`.
- **Key Observations:**
  - Because `nums[-1] = nums[n] = -infinity` and adjacent elements are distinct, any finite subarray `[lo, hi]` with `nums[lo - 1] < nums[lo]` and `nums[hi] > nums[hi + 1]` is guaranteed to contain a peak.
  - At `mid`, comparing `nums[mid]` with `nums[mid + 1]` (safe whenever `lo < hi`, since `mid < hi <= n - 1`) tells us which side has a rising slope toward a guaranteed peak.

---

## D. Intuition
Imagine walking on a mountain range where both ends drop off to `-infinity`.
At any index `mid`:
- If `nums[mid] < nums[mid + 1]`, we are going uphill to the right. Either we keep going uphill until `hi` (which has a drop after it or at `n`) or we hit a local peak along the way. Either way, a peak is guaranteed in `[mid + 1, hi]`.
- If `nums[mid] > nums[mid + 1]`, `mid` itself is higher than its right neighbor, so walking left (or staying at `mid`) guarantees a peak in `[lo, mid]`.

---

## E. Optimal Approach
1. Initialize `lo = 0`, `hi = nums.size() - 1`.
2. While `lo < hi`:
   - `mid = lo + (hi - lo) / 2`.
   - If `nums[mid] < nums[mid + 1]`, set `lo = mid + 1`.
   - Else, set `hi = mid`.
3. Return `lo`.

---

## F. C++ Solution
Binary search following the upward slope by comparing `nums[mid]` and `nums[mid + 1]`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D09_find_peak_element/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(log n)` — search interval halves each iteration.
- **Auxiliary Space Complexity:** `O(1)` — constant extra variables.
- **Total Space Complexity:** `O(n)` including `nums`.

---

## H. Dry Run
`nums = [1, 2, 1, 3, 5, 6, 4]`:
1. `lo = 0, hi = 6`: `mid = 3`, `nums[3] = 3 < nums[4] = 5` -> `lo = 4`.
2. `lo = 4, hi = 6`: `mid = 5`, `nums[5] = 6 > nums[6] = 4` -> `hi = 5`.
3. `lo = 4, hi = 5`: `mid = 4`, `nums[4] = 5 < nums[5] = 6` -> `lo = 5`.
4. `lo == hi == 5`: return `5` (`nums[5] = 6`, which is a peak).

---

## I. Edge Cases
- Single element (`[1]`): `lo = 0, hi = 0`, returns `0` (`nums[-1] = nums[1] = -infinity`).
- Strictly increasing (`[1, 2, 3]`): `lo` moves right to `2`, returns `2`.
- Strictly decreasing (`[3, 2, 1]`): `hi` moves left to `0`, returns `0`.
- Extreme values `-2^31` / `2^31 - 1`: only direct comparisons (`<`), no arithmetic on `nums[i]`, so no overflow.

---

## J. Correctness Explanation
- **Loop Invariant:** `nums[lo - 1] < nums[lo]` and `nums[hi] > nums[hi + 1]` (treating `nums[-1] = nums[n] = -infinity`).
- Initially true for `lo = 0, hi = n - 1`.
- If `nums[mid] < nums[mid + 1]`, setting `lo = mid + 1` preserves `nums[lo - 1] < nums[lo]`.
- If `nums[mid] > nums[mid + 1]` (since adjacent elements are unequal), setting `hi = mid` preserves `nums[hi] > nums[hi + 1]`.
- At termination `lo == hi`, so `nums[lo - 1] < nums[lo] > nums[lo + 1]`, proving `lo` is a peak.

---

## K. Additional Learning Information
- **Key Takeaway:** Binary search does not require a globally sorted array — it only requires a local test that guarantees a valid answer exists in the chosen half.
- **Pattern:** Peak Finding (P45).
- **Common Mistakes:**
  - Accessing `nums[mid + 1]` in a `while (lo <= hi)` loop (causes out-of-bounds when `mid == n - 1`).
  - Checking `nums[mid - 1]` and `nums[mid + 1]` unnecessarily instead of just `nums[mid] < nums[mid + 1]`.
- **Interview Tips:** State the boundary invariant `nums[lo - 1] < nums[lo]` and `nums[hi] > nums[hi + 1]` — it's a 2-line proof of why a peak always remains inside `[lo, hi]`.
- **Related Concepts:** Peak Index in a Mountain Array (LeetCode 852), Find a Peak Element II (LeetCode 1901).
