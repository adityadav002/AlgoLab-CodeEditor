# D21 · Find in Mountain Array

## A. Problem Information
- **ID:** D21
- **Title:** Find in Mountain Array
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/find-in-mountain-array/
- **Topic(s):** D Binary Search
- **Pattern:** P45 · Peak Finding, P40 · Binary Search (standard)
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Compare a[mid] with a[mid+1] and move toward the rising side.
- **What You Learn (Hint/Learning):** Peak + two searches
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given a mountain array `mountainArr` (accessed only via `get(index)` and `length()`) and an integer `target`, return the **minimum** index `i` such that `mountainArr.get(i) == target`, or `-1` if not found.
- **Input / Output:** `int target`, `MountainArray &mountainArr` -> `int` index.
- **Constraints:**
  - `3 <= mountainArr.length() <= 10^4`
  - `0 <= target <= 10^9`
  - `0 <= mountainArr.get(index) <= 10^9`
  - At most **100** calls to `mountainArr.get` are allowed.
- **Key Observations:**
  - A mountain array strictly increases up to a unique peak index `p` (`0 < p < n - 1`), then strictly decreases.
  - Since `n <= 10^4`, `log2(10^4) ~ 14`. Three binary searches take at most `~3 * 14 = 42` calls (or `~28 + 14 + 14 = 56` calls), well under the 100-call limit.

## D. Intuition
A mountain array isn't globally monotonic, so a single binary search won't work. However, once we locate the peak `p`, the array splits into two strictly monotonic subarrays: `[0, p]` (ascending) and `[p + 1, n - 1]` (descending). Because we want the **minimum** index, we search the ascending left half first, and only search the descending right half if `target` wasn't found on the left.

## E. Optimal Approach
1. **Find Peak (`peak`):** Binary search on `[0, n - 1]` using `lo < hi`. Compare `arr.get(mid)` with `arr.get(mid + 1)`:
   - If `arr.get(mid) < arr.get(mid + 1)`, the peak is strictly to the right: `lo = mid + 1`.
   - Else, `mid` is on the descending slope or is the peak: `hi = mid`.
2. **Search Left Half `[0, peak]`:** Standard ascending binary search for `target`. If found, return the index immediately (guaranteed to be the minimum index).
3. **Search Right Half `[peak + 1, n - 1]`:** Descending binary search (move `lo = mid + 1` when `val > target`, `hi = mid - 1` when `val < target`). Return the index if found, else `-1`.
4. **Alternatives / Trade-offs:**
   - Caching `get(index)` calls in an `unordered_map<int, int>` saves a few duplicate `get` calls (e.g., at `mid` and `mid + 1`), at the cost of `O(log n)` space. Without caching, `O(1)` space is achieved and `<= 56` calls still easily pass the 100-call limit.

## F. C++ Solution
Implements peak finding followed by a parameterized ascending/descending binary search helper.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D21_find_in_mountain_array/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(log n)` — three binary searches over at most `n` elements.
- **Auxiliary Space:** `O(1)` — only loop variables are used.
- **Total Space:** `O(1)` extra space.

## H. Dry Run
Input: `arr = [1, 2, 3, 4, 5, 3, 1]`, `target = 3`.
1. **Peak finding:**
   - `lo = 0, hi = 6, mid = 3`: `arr[3]=4 < arr[4]=5` -> `lo = 4`.
   - `lo = 4, hi = 6, mid = 5`: `arr[5]=3 > arr[6]=1` -> `hi = 5`.
   - `lo = 4, hi = 5, mid = 4`: `arr[4]=5 > arr[5]=3` -> `hi = 4`.
   - `lo == hi == 4` -> `peak = 4`.
2. **Search `[0, 4]` (ascending):**
   - `lo = 0, hi = 4, mid = 2`: `arr[2] = 3 == target` -> return `2`.

## I. Edge Cases
- `target` appears on both sides of the peak -> left search returns the smaller index first.
- `target` is the peak itself -> found in `[0, peak]`.
- `target` is smaller than all elements or larger than the peak -> both searches return `-1`.
- Minimum length `n = 3` (e.g., `[1, 5, 2]`).

## J. Correctness Explanation
- **Peak Invariant:** `[lo, hi]` always contains the peak because `arr[mid] < arr[mid + 1]` implies the peak is `>= mid + 1`, and `arr[mid] > arr[mid + 1]` implies the peak is `<= mid`.
- **Minimum Index:** Every element in `[0, peak]` has a strictly smaller index than every element in `[peak + 1, n - 1]`. Because the array is strictly increasing on `[0, peak]` and strictly decreasing on `[peak + 1, n - 1]`, `target` can appear at most once in each half. Searching `[0, peak]` first guarantees the minimum index.

## K. Additional Learning Information
- **Key Takeaway:** Split non-monotonic bitonic/mountain arrays at the peak into two monotonic halves.
- **Pattern:** Peak Finding + Standard Binary Search.
- **Common Mistakes:**
  - Searching the right half without checking the left half first (misses smaller index).
  - Reversing the comparison signs incorrectly in the descending binary search.
- **Interview Tips:** Mention the API call budget (`<= 100` calls) and show that `3 * ceil(log2(10000))` is well within budget, while noting memoization as an optional optimization.
- **Related Concepts:** Peak Index in a Mountain Array, Find Peak Element.
