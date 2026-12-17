# B04 — Move Zeroes

## A. Problem Information
- **ID:** B04
- **Title:** Move Zeroes
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/move-zeroes/
- **Topic(s):** Two Pointers
- **Pattern:** P21 · Same-Direction (Reader/Writer)
- **Difficulty:** Easy (`Foundation`)

---

## B. Original Information from Excel
- **Approach:** 'read' scans, 'write' marks the next keep position; copy only wanted elements.
- **What You Learn:** Reader/writer pointers
- **Complexity:** O(n), O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an integer array `nums`, move all `0`s to the end of it while maintaining the relative order of the non-zero elements, **in-place** without making a copy of the array.

- **Input:** `vector<int>& nums` (`1 <= nums.length <= 10^4`).
- **Output:** `void` (modifies `nums` in-place).
- **Key Observations:**
  1. Every non-zero element must keep its relative order, so we process from left to right.
  2. Swapping `nums[write]` and `nums[read]` when `nums[read] != 0` pushes zeros rightward and compacts non-zeros leftward in a single pass.

---

## D. Intuition
Maintain a `write` pointer for the next position where a non-zero element belongs. As `read` scans left to right:
- Whenever `nums[read] != 0`, swap it with `nums[write]` (only if `read != write` to avoid redundant self-swaps) and advance `write`.
- Everything in `nums[0..write-1]` is non-zero in original order, and everything in `nums[write..read]` is `0`.

---

## E. Optimal Approach
1. Initialize `write = 0`.
2. For `read = 0` to `n - 1`:
   - If `nums[read] != 0`:
     - If `read != write`, `swap(nums[write], nums[read])`.
     - `++write`.

**Alternative:** Overwrite `nums[write++] = nums[read]` for non-zeros, then fill `nums[write..n-1]` with `0`. Both are $O(n)$ time and $O(1)$ space; swapping is a single pass and performs fewer writes when zeros are plentiful.

---

## F. C++ Solution
Uses same-direction `read` and `write` pointers, swapping non-zero elements into `write` in a single pass.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B04_move_zeroes/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — single pass through `nums`.
- **Auxiliary Space:** $O(1)$ — in-place swaps with two integer indices.
- **Total Space:** $O(n)$ — input array.

---

## H. Dry Run
Input: `nums = [0, 1, 0, 3, 12]`
- `read = 0`: `nums[0] == 0` → skip (`write = 0`)
- `read = 1`: `nums[1] == 1 != 0` → swap `nums[0]` and `nums[1]` → `[1, 0, 0, 3, 12]`, `write = 1`
- `read = 2`: `nums[2] == 0` → skip (`write = 1`)
- `read = 3`: `nums[3] == 3 != 0` → swap `nums[1]` and `nums[3]` → `[1, 3, 0, 0, 12]`, `write = 2`
- `read = 4`: `nums[4] == 12 != 0` → swap `nums[2]` and `nums[4]` → `[1, 3, 12, 0, 0]`, `write = 3`
Result: `[1, 3, 12, 0, 0]`.

---

## I. Edge Cases
- **No zeros (`[1, 2, 3]`):** `read == write` at every step, zero swaps performed!
- **All zeros (`[0, 0, 0]`):** `write` stays `0`, array unchanged.
- **Single element (`[0]` or `[5]`):** Handled cleanly.

---

## J. Correctness Explanation
**Invariant:** Before each `read`, `nums[0..write-1]` holds all non-zero elements from the original `nums[0..read-1]` in their exact relative order, and `nums[write..read-1]` consists entirely of zeros.
- If `nums[read] == 0`, advancing `read` extends the zero block.
- If `nums[read] != 0`, swapping `nums[write]` (which is `0` when `write < read`) with `nums[read]` appends the non-zero element to `nums[0..write-1]` and keeps the zero block intact.

---

## K. Additional Learning Information
- **Key Takeaway:** Reader/writer two pointers partition an array in-place while preserving relative order of kept elements.
- **Pattern:** Same-Direction Reader/Writer (`P21`).
- **Common Mistakes:** Removing zeros with `vector::erase` inside a loop ($O(n^2)$ time).
- **Interview Tips:** Highlight the `if (read != write)` optimization that avoids unnecessary writes when there are no leading zeros.
- **Related Concepts:** Remove Element, Remove Duplicates from Sorted Array (B05).
