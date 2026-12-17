# B03 — Merge Sorted Array

## A. Problem Information
- **ID:** B03
- **Title:** Merge Sorted Array
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/merge-sorted-array/
- **Topic(s):** Two Pointers
- **Pattern:** P21 · Same-Direction (Reader/Writer)
- **Difficulty:** Easy (`Foundation`)

---

## B. Original Information from Excel
- **Approach:** 'read' scans, 'write' marks the next keep position; copy only wanted elements.
- **What You Learn:** Fill from the back
- **Complexity:** O(n), O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given two sorted integer arrays `nums1` and `nums2` in non-decreasing order, and two integers `m` and `n` representing the number of valid elements in `nums1` and `nums2`. `nums1` has total length `m + n` (with trailing zeros as buffer). Merge `nums2` into `nums1` in-place in non-decreasing order.

- **Input:** `vector<int>& nums1` (size `m + n`), `int m`, `vector<int>& nums2` (size `n`), `int n`.
- **Output:** `void` (modifies `nums1` in-place).
- **Key Observations:**
  1. Merging from the front of `nums1` would overwrite unread elements in `nums1`.
  2. The back of `nums1` (`m..m+n-1`) is empty buffer space! Filling from the back (`m + n - 1` down to `0`) never overwrites any unread element of `nums1`.

---

## D. Intuition
Use three pointers:
- `i = m - 1` (largest remaining element in `nums1`)
- `j = n - 1` (largest remaining element in `nums2`)
- `write = m + n - 1` (next position to fill from the back)

At each step, pick the larger of `nums1[i]` and `nums2[j]` and place it at `nums1[write]`. Once `j < 0`, all elements of `nums2` are placed, and any remaining elements of `nums1` are already in their correct sorted positions!

---

## E. Optimal Approach
1. Set `i = m - 1`, `j = n - 1`, `write = m + n - 1`.
2. While `j >= 0`:
   - If `i >= 0 && nums1[i] > nums2[j]`:
     - `nums1[write--] = nums1[i--]`
   - Else:
     - `nums1[write--] = nums2[j--]`

---

## F. C++ Solution
Merges from the back (`m + n - 1` down to `0`) in $O(m + n)$ time and $O(1)$ auxiliary space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B03_merge_sorted_array/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(m + n)$ — each element of `nums1` and `nums2` is moved at most once.
- **Auxiliary Space:** $O(1)$ — only three integer indices are used.
- **Total Space:** $O(m + n)$ — input arrays.

---

## H. Dry Run
Input: `nums1 = [1, 2, 3, 0, 0, 0], m = 3`, `nums2 = [2, 5, 6], n = 3`
- `i = 2 (3), j = 2 (6), write = 5`: `6 > 3` → `nums1[5] = 6`, `j = 1, write = 4`
- `i = 2 (3), j = 1 (5), write = 4`: `5 > 3` → `nums1[4] = 5`, `j = 0, write = 3`
- `i = 2 (3), j = 0 (2), write = 3`: `3 > 2` → `nums1[3] = 3`, `i = 1, write = 2`
- `i = 1 (2), j = 0 (2), write = 2`: `2 > 2` is false → `nums1[2] = 2`, `j = -1, write = 1`
- `j < 0` → loop ends.
Result: `[1, 2, 2, 3, 5, 6]`.

---

## I. Edge Cases
- **`n == 0` (`nums2` empty):** `j = -1`, loop does not run, `nums1` unchanged.
- **`m == 0` (`nums1` has no initial elements):** `i = -1`, copies all of `nums2` into `nums1`.
- **All `nums2` elements smaller than `nums1`:** `nums1` elements shift to the back, then `nums2` fills `0..n-1`.

---

## J. Correctness Explanation
**Invariant:** At the start of each iteration, `nums1[write+1..m+n-1]` is sorted and contains the `(m + n - 1 - write)` largest elements from `nums1[0..m-1]` and `nums2[0..n-1]`, while `nums1[0..i]` and `nums2[0..j]` are untouched. Since `write = i + j + 1 >= i + 1` whenever `j >= 0`, `write > i` strictly, guaranteeing we never overwrite an unread element in `nums1[0..i]`.

---

## K. Additional Learning Information
- **Key Takeaway:** When merging or expanding into an array with trailing buffer space, write from **back to front** to avoid overwriting unread data.
- **Pattern:** Same-Direction Reader/Writer (`P21`).
- **Common Mistakes:**
  - Writing from front to back and needing $O(m)$ extra space.
  - Continuing when `j < 0` (unnecessary) or forgetting `i >= 0` check when `m == 0` or `nums1` is exhausted first.
- **Interview Tips:** Prove why `write > i` always holds while `j >= 0`.
- **Related Concepts:** Merge Two Sorted Lists, Squares of a Sorted Array (B06).
