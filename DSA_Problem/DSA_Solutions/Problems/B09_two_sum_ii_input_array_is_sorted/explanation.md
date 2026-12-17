# B09 · Two Sum II - Input Array Is Sorted

## A. Problem Information
- **ID:** B09
- **Title:** Two Sum II - Input Array Is Sorted
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
- **Topic(s):** Array, Two Pointers, Binary Search
- **Pattern:** P26 · Sorted-Array Pair Problems (Secondary: P20 · Opposite-Direction Two Pointers)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Two pointers on a sorted array: sum too small -> move left up; too large -> move right down.`
- **Hint / What You Learn:** `Why the pointer move is safe`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given a **1-indexed** array of integers `numbers` sorted in non-decreasing order, find two numbers such that they add up to `target`. Return their 1-based indices `[index1, index2]` where `1 <= index1 < index2 <= numbers.length`.
- **Input / Output:**
  - Input: `vector<int>& numbers`, `int target`
  - Output: `vector<int>` of size 2 (1-indexed)
- **Constraints:**
  - `2 <= numbers.length <= 3 * 10^4`
  - `-1000 <= numbers[i] <= 1000`
  - `numbers` is sorted in non-decreasing order.
  - `-1000 <= target <= 1000`
  - The tests are generated such that there is **exactly one solution**, and you may not use the same element twice.
- **Key Observations:**
  - The problem explicitly requires constant extra space ($O(1)$), ruling out a hash map.
  - Monotonicity of the sorted array lets us eliminate an entire row or column of the pair-sum matrix in $O(1)$ per step.

---

## D. Intuition
Place `l` at the smallest element (`0`) and `r` at the largest (`n - 1`).
- If `numbers[l] + numbers[r] < target`: even pairing `numbers[l]` with the **largest** remaining element `numbers[r]` is still too small, so `numbers[l]` can never form `target` with any element in `[l+1, r]`. Thus, discarding `l` (`++l`) is completely safe.
- If `numbers[l] + numbers[r] > target`: even pairing `numbers[r]` with the **smallest** remaining element `numbers[l]` is still too large, so `numbers[r]` can never form `target` with any element in `[l, r-1]`. Thus, discarding `r` (`--r`) is completely safe.

---

## E. Optimal Approach
1. Set `l = 0`, `r = numbers.size() - 1`.
2. While `l < r`:
   - Compute `sum = (long long)numbers[l] + numbers[r]`.
   - If `sum == target`, return `{l + 1, r + 1}`.
   - If `sum < target`, `++l`.
   - Else `--r`.

**Alternatives:**
- Binary search for `target - numbers[i]` for each `i`: $O(n \log n)$ time, $O(1)$ space.
- Hash map: $O(n)$ time, $O(n)$ space (violates $O(1)$ space requirement).

---

## F. C++ Solution
Uses two pointers `l` and `r`, returning `{l + 1, r + 1}` (1-indexed) upon finding the target sum.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B09_two_sum_ii_input_array_is_sorted/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = \text{numbers.size()}$. Each iteration moves either `l` right or `r` left, so at most $n - 1$ iterations occur.
- **Auxiliary Space Complexity:** $O(1)$, using only two pointer variables.
- **Total Space Complexity:** $O(n)$ for the input array.

---

## H. Dry Run
Example: `numbers = [2, 7, 11, 15]`, `target = 9`
1. `l = 0 (2), r = 3 (15)`: `sum = 17 > 9` -> `--r` (`r = 2`).
2. `l = 0 (2), r = 2 (11)`: `sum = 13 > 9` -> `--r` (`r = 1`).
3. `l = 0 (2), r = 1 (7)`: `sum = 9 == 9` -> return `{1, 2}`.

---

## I. Edge Cases
- Minimum length `n = 2` (`[3, 3]`, `target = 6`): immediately returns `{1, 2}`.
- Negative numbers (`[-5, -2, 0, 4]`, `target = -7`): returns `{1, 2}`.
- Duplicate values forming the target (`[1, 2, 2, 5]`, `target = 4`): returns `{2, 3}`.

---

## J. Correctness Explanation
**Invariant:** If the unique valid pair `(i*, j*)` with `i* < j*` exists, then at the start of every iteration `l <= i* < j* <= r`.
- Initially `l = 0 <= i* < j* <= n - 1 = r`.
- If `numbers[l] + numbers[r] < target`, then for all `k <= r`, `numbers[l] + numbers[k] <= numbers[l] + numbers[r] < target`, so `i* != l`; hence `l + 1 <= i*`.
- Symmetrically, if `numbers[l] + numbers[r] > target`, then `j* != r`; hence `j* <= r - 1`.
- Since `r - l` strictly decreases by 1 each step, the pointers must eventually land on `(i*, j*)`.

---

## K. Additional Learning Information
- **Key Takeaway:** Knowing *why* discarding `l` or `r` never skips the valid pair is the core proof behind sorted two-pointer algorithms.
- **Pattern:** Sorted-Array Pair Problems (`P26`) & Opposite-Direction Two Pointers (`P20`).
- **Common Mistakes:**
  - Returning 0-indexed `{l, r}` instead of 1-indexed `{l + 1, r + 1}`.
- **Interview Tips:** Be ready to explain the elimination argument (why `l` or `r` cannot be part of the answer) clearly.
- **Related Concepts:** Two Sum (LC 1), 3Sum (LC 15), Two Sum IV - Input is a BST (LC 653).
