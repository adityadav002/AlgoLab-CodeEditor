# B05 — Remove Duplicates from Sorted Array

## A. Problem Information
- **ID:** B05
- **Title:** Remove Duplicates from Sorted Array
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/remove-duplicates-from-sorted-array/
- **Topic(s):** Two Pointers
- **Pattern:** P25 · In-place Deduplication
- **Difficulty:** Easy (`Easy`)

---

## B. Original Information from Excel
- **Approach:** Compare a[read] with a[write-k]; copy only if allowed (k=1 unique, k=2 at most twice).
- **What You Learn:** In-place dedup
- **Complexity:** O(n), O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer array `nums` sorted in **non-decreasing** order, remove the duplicates **in-place** such that each unique element appears only **once**, preserving relative order. Return `k`, the number of unique elements, with the first `k` elements of `nums` holding the unique values.

- **Input:** `vector<int>& nums` (`1 <= nums.length <= 3 * 10^4`, `-100 <= nums[i] <= 100`).
- **Output:** `int` — count `k` of unique elements.
- **Key Observations:**
  1. Because `nums` is sorted, all duplicates of any value are adjacent.
  2. An element `nums[read]` is new if and only if `nums[read] != nums[write - 1]` (the last kept unique element).

---

## D. Intuition
Keep `write = 1` (the first element `nums[0]` is always unique). Scan `read` from `1` to `n - 1`. Whenever `nums[read]` differs from the last written unique value `nums[write - 1]`, copy `nums[read]` to `nums[write]` and increment `write`.

---

## E. Optimal Approach
1. If `n <= 1`, return `n`.
2. Set `write = 1`.
3. For `read = 1` to `n - 1`:
   - If `nums[read] != nums[write - 1]`:
     - `nums[write++] = nums[read]`.
4. Return `write`.

---

## F. C++ Solution
Uses reader/writer pointers comparing `nums[read]` against `nums[write - 1]` for $O(n)$ time, $O(1)$ space in-place deduplication.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B05_remove_duplicates_from_sorted_array/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — single pass through `nums`.
- **Auxiliary Space:** $O(1)$ — only `read` and `write` indices.
- **Total Space:** $O(n)$ — input array.

---

## H. Dry Run
Input: `nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]`
- Start: `write = 1` (`nums[0] = 0`)
- `read = 1`: `0 == nums[0] (0)` → skip
- `read = 2`: `1 != nums[0] (0)` → `nums[1] = 1`, `write = 2`
- `read = 3, 4`: `1 == nums[1] (1)` → skip
- `read = 5`: `2 != nums[1] (1)` → `nums[2] = 2`, `write = 3`
- `read = 6`: `2 == nums[2] (2)` → skip
- `read = 7`: `3 != nums[2] (2)` → `nums[3] = 3`, `write = 4`
- `read = 8`: `3 == nums[3] (3)` → skip
- `read = 9`: `4 != nums[3] (3)` → `nums[4] = 4`, `write = 5`
Return `5`, first 5 elements: `[0, 1, 2, 3, 4]`.

---

## I. Edge Cases
- **Single element (`[7]`):** Returns `1`.
- **All identical (`[2, 2, 2]`):** Returns `1`.
- **All unique (`[1, 2, 3]`):** Returns `3`.

---

## J. Correctness Explanation
**Invariant:** Before processing `read`, `nums[0..write-1]` contains the strictly increasing sequence of all unique values seen in `nums[0..read-1]`, and `write <= read`. Since `nums` is sorted, `nums[read]` is unseen if and only if `nums[read] > nums[write - 1]` (equivalently `!=`).

---

## K. Additional Learning Information
- **Key Takeaway:** Comparing `nums[read]` with `nums[write - k]` generalizes cleanly from `k = 1` (at most once) to `k = 2` (at most twice, LeetCode 80).
- **Pattern:** In-place Deduplication (`P25`).
- **Common Mistakes:** Comparing `nums[read]` with `nums[read - 1]` works for `k = 1`, but fails to generalize to `k = 2` (unlike `nums[write - k]`).
- **Interview Tips:** Mention the `nums[write - k]` generalization for "at most `k` duplicates".
- **Related Concepts:** Remove Duplicates from Sorted Array II, Move Zeroes (B04).
