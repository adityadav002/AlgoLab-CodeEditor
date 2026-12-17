# B08 · Remove Duplicates from Sorted Array II

## A. Problem Information
- **ID:** B08
- **Title:** Remove Duplicates from Sorted Array II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/
- **Topic(s):** Array, Two Pointers
- **Pattern:** P25 · In-place Deduplication
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Compare a[read] with a[write-k]; copy only if allowed (k=1 unique, k=2 at most twice).`
- **Hint / What You Learn:** `Allow at most 2`
- **Complexity:** `O(n), O(1)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given an integer array `nums` sorted in non-decreasing order, remove some duplicates **in-place** such that each unique element appears **at most twice**. The relative order of the elements must be kept the same. Return `k`, the number of elements kept in the first `k` slots of `nums`.
- **Input / Output:**
  - Input: `vector<int>& nums`
  - Output: `int` (new length `k`, with `nums[0..k-1]` holding the result)
- **Constraints:**
  - `1 <= nums.length <= 3 * 10^4`
  - `-10^4 <= nums[i] <= 10^4`
  - `nums` is sorted in non-decreasing order.
- **Key Observations:**
  - Because `nums` is sorted, all duplicates are contiguous.
  - In the output prefix `nums[0..write-1]`, an element `num` can be appended if and only if fewer than 2 copies of `num` are already at the end of `nums[0..write-1]`, i.e., `write < 2` or `num != nums[write - 2]`.

---

## D. Intuition
Instead of counting consecutive occurrences with an extra `count` variable, look at the already-accepted prefix `nums[0..write-1]`. Since it is sorted, if `nums[write - 2] == num`, then `nums[write - 1]` must also equal `num` (meaning 2 copies are already present). Otherwise, `num` has appeared at most once in the accepted prefix, so it is safe to write.

---

## E. Optimal Approach
1. Initialize `write = 0`.
2. Iterate `num` over `nums` (the read pointer):
   - If `write < 2 || num != nums[write - 2]`:
     - Set `nums[write] = num` and increment `write`.
3. Return `write`.

**Generalization:**
- To allow at most $k$ duplicates, replace `2` with `k`: `if (write < k || num != nums[write - k])`.

---

## F. C++ Solution
Clean single-pass reader/writer loop using `write < 2 || num != nums[write - 2]`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B08_remove_duplicates_from_sorted_array_ii/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = \text{nums.size()}$. Each element is read once and written at most once.
- **Auxiliary Space Complexity:** $O(1)$, modifying `nums` in-place with only a single `write` index.
- **Total Space Complexity:** $O(n)$ for the input array.

---

## H. Dry Run
Example: `nums = [1, 1, 1, 2, 2, 3]`
- `num = 1`: `write = 0 < 2` -> `nums[0] = 1`, `write = 1`.
- `num = 1`: `write = 1 < 2` -> `nums[1] = 1`, `write = 2`.
- `num = 1`: `write = 2`, `1 == nums[0]` (1) -> skip.
- `num = 2`: `write = 2`, `2 != nums[0]` (1) -> `nums[2] = 2`, `write = 3`.
- `num = 2`: `write = 3`, `2 != nums[1]` (1) -> `nums[3] = 2`, `write = 4`.
- `num = 3`: `write = 4`, `3 != nums[2]` (2) -> `nums[4] = 3`, `write = 5`.
Result: `write = 5`, `nums[0..4] = [1, 1, 2, 2, 3]`.

---

## I. Edge Cases
- Array of length 1 or 2 (`[5]`, `[5, 5]`): all elements kept, returns `nums.size()`.
- All elements identical (`[7, 7, 7, 7]`): keeps first two, returns `2`.
- All elements distinct (`[1, 2, 3, 4]`): keeps all, returns `4`.
- Negative numbers (`[-10000, -10000, -10000]`): handled identically.

---

## J. Correctness Explanation
**Invariant:** At every step, `nums[0..write-1]` is sorted in non-decreasing order and contains each distinct value seen so far at most twice.
- Since `write <= read`, writing to `nums[write]` never overwrites an unread element.
- Because `nums[0..write-1]` is non-decreasing and `num >= nums[write - 1]`, `num == nums[write - 2]` holds if and only if `nums[write - 2] == nums[write - 1] == num` (already 2 copies). Thus `num` is written if and only if it has fewer than 2 copies in `nums[0..write-1]`.

---

## K. Additional Learning Information
- **Key Takeaway:** Comparing `num` against `nums[write - k]` is a universal $O(1)$-space template for "allow at most $k$ duplicates in a sorted array."
- **Pattern:** In-place Deduplication (`P25`).
- **Common Mistakes:**
  - Comparing `num` with `nums[read - 2]` instead of `nums[write - 2]` (fails because `nums[read - 2]` may have been overwritten or skipped).
  - Forgetting `write < 2` bounds check.
- **Interview Tips:** Point out how easily this generalizes to any $k \ge 1$ by changing `2` to `k`.
- **Related Concepts:** Remove Duplicates from Sorted Array (LC 26, $k=1$), Remove Element (LC 27), Move Zeroes (LC 283).
