# Binary Search

## A. Problem Information
- **ID:** D01
- **Title:** Binary Search
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/binary-search/
- **Topic(s):** D Binary Search, Array
- **Pattern:** P40 · Binary Search (standard)
- **Difficulty:** Easy (Level: Foundation)

---

## B. Original Information from Excel
- **Approach:** Halve the space using a yes/no test. Use lo+(hi-lo)//2 and one consistent inclusive/exclusive template.
- **What You Learn (Hint/Learning):** Clean template
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **What it asks:** Given a sorted array of distinct integers `nums` in ascending order and an integer `target`, return the index of `target` if it exists in `nums`, or `-1` otherwise.
- **Input / Output:**
  - Input: `vector<int>& nums`, `int target`
  - Output: `int` (0-based index of `target`, or `-1`).
- **Constraints:**
  - `1 <= nums.length <= 10^4`
  - `-10^4 < nums[i], target < 10^4`
  - All integers in `nums` are unique and sorted in ascending order.
- **Key Observations:**
  - Because `nums` is sorted, comparing `nums[mid]` with `target` eliminates at least half of the remaining search space in each step.

---

## D. Intuition
Using an inclusive interval `[lo, hi]`, check the middle element `nums[mid]`:
- If `nums[mid] == target`, we found it.
- If `nums[mid] < target`, `target` cannot be at or to the left of `mid`, so narrow the interval to `[mid + 1, hi]`.
- If `nums[mid] > target`, `target` cannot be at or to the right of `mid`, so narrow the interval to `[lo, mid - 1]`.
When `lo > hi`, the interval is empty and `target` is not present.

---

## E. Optimal Approach
1. Initialize `lo = 0` and `hi = nums.size() - 1` (inclusive bounds).
2. While `lo <= hi`:
   - Compute `mid = lo + (hi - lo) / 2` to avoid signed integer overflow.
   - If `nums[mid] == target`, return `mid`.
   - If `nums[mid] < target`, set `lo = mid + 1`.
   - Else, set `hi = mid - 1`.
3. Return `-1` if the loop terminates without finding `target`.

**Alternatives / Trade-offs:**
- Half-open `[lo, hi)` template with `while (lo < hi)` is also valid, especially for lower-bound problems, whereas inclusive `[lo, hi]` with `while (lo <= hi)` is the clearest for exact-match lookup.

---

## F. C++ Solution
Standard iterative binary search using inclusive bounds `[lo, hi]` and overflow-safe midpoint calculation.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D01_binary_search/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(log n)` — the search interval `[lo, hi]` halves on every iteration.
- **Auxiliary Space Complexity:** `O(1)` — only three integer variables (`lo`, `hi`, `mid`).
- **Total Space Complexity:** `O(n)` including the input array `nums`.

---

## H. Dry Run
`nums = [-1, 0, 3, 5, 9, 12]`, `target = 9`:
1. `lo = 0, hi = 5`: `mid = 2`, `nums[2] = 3 < 9` -> `lo = 3`.
2. `lo = 3, hi = 5`: `mid = 4`, `nums[4] = 9 == 9` -> return `4`.

If `target = 2`:
1. `lo = 0, hi = 5`: `mid = 2`, `nums[2] = 3 > 2` -> `hi = 1`.
2. `lo = 0, hi = 1`: `mid = 0`, `nums[0] = -1 < 2` -> `lo = 1`.
3. `lo = 1, hi = 1`: `mid = 1`, `nums[1] = 0 < 2` -> `lo = 2`.
4. `lo = 2 > hi = 1`: loop ends -> return `-1`.

---

## I. Edge Cases
- Single-element array (`nums = [5]`): `lo = 0, hi = 0`, checks `mid = 0` and either returns `0` or exits with `-1`.
- Target smaller than `nums[0]` or larger than `nums.back()`: `hi` becomes `-1` or `lo` becomes `n`, terminating cleanly.
- Target at index `0` or `n - 1`: found without out-of-bounds access.

---

## J. Correctness Explanation
- **Loop Invariant:** If `target` exists in `nums`, its index lies in `[lo, hi]`.
- Initially `[0, n - 1]` covers the entire array.
- In each step, `nums[mid] < target` implies `nums[0..mid] < target` (by sortedness), so discarding `[lo, mid]` preserves the invariant; symmetrically for `nums[mid] > target`.
- **Termination:** `hi - lo` strictly decreases by at least 1 each iteration because `mid` is excluded from the new interval, guaranteeing termination in at most `floor(log2(n)) + 1` steps.

---

## K. Additional Learning Information
- **Key Takeaway:** Always use `lo + (hi - lo) / 2` instead of `(lo + hi) / 2` to prevent integer overflow on large ranges, and stick to one consistent interval convention (`[lo, hi]` vs `[lo, hi)`).
- **Pattern:** Standard Binary Search (P40).
- **Common Mistakes:**
  - Using `while (lo < hi)` with `hi = mid - 1`, which skips checking the single-element case `lo == hi`.
  - Setting `lo = mid` or `hi = mid` in an inclusive loop, causing an infinite loop.
- **Interview Tips:** State your interval invariant (`[lo, hi]` inclusive) out loud before coding; it makes termination and boundary updates immediately verifiable.
- **Related Concepts:** `std::binary_search`, `std::lower_bound`, Search Insert Position (D02).
