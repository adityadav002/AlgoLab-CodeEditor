# H20 · Reverse Pairs

## A. Problem Information
- **ID:** H20
- **Title:** Reverse Pairs
- **Platform:** LeetCode (493)
- **URL:** https://leetcode.com/problems/reverse-pairs/
- **Topic(s):** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort
- **Pattern:** P88 · Divide and Conquer (Secondary: P191 · Fenwick Tree (BIT))
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Split, solve halves, combine. Keep the combine step linear.
- **What You Learn (Hint/Learning):** Count during merge
- **Complexity:** O(n log n) typical
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Goal:** Given an integer array `nums`, return the number of **reverse pairs** $(i, j)$ such that $0 \le i < j < \text{nums.length}$ and $\text{nums}[i] > 2 \cdot \text{nums}[j]$.
- **Constraint Highlights:**
  - `1 <= nums.length <= 5 * 10^4`
  - `-2^31 <= nums[i] <= 2^31 - 1`
- **Key Observations:**
  - `2 * nums[j]` can overflow 32-bit `int` (e.g., `nums[j] = 2^31 - 1`), so we must cast to `long long` (`2LL * nums[j]`).
  - Unlike standard inversions (`nums[i] > nums[j]`), the condition `nums[i] > 2 * nums[j]` does not match the merge comparison `nums[i] <= nums[j]`. Therefore, we count cross-half pairs in a separate linear two-pointer pass *before* merging the two sorted halves.

## D. Intuition
Using Merge Sort, split the array into left and right halves. Recursively count reverse pairs within each half and sort them. Because both halves `[left..mid]` and `[mid+1..right]` are now sorted in ascending order, for each `i` in `[left..mid]`, the pointer `j` in `[mid+1..right]` satisfying `nums[i] > 2LL * nums[j]` moves monotonically forward, taking $O(n)$ total time for the cross-half count.

## E. Optimal Approach
1. Allocate a single `temp` buffer of size `n`.
2. In `mergeSortAndCount(nums, temp, left, right)`:
   - Base case: if `left >= right`, return `0`.
   - Recursively count pairs in `[left, mid]` and `[mid + 1, right]`.
   - **Cross-half counting:** Initialize `j = mid + 1`. For each `i` from `left` to `mid`:
     - Advance `j` while `j <= right && (long long)nums[i] > 2LL * nums[j]`.
     - Add `j - (mid + 1)` to `count`.
   - **Standard merge:** Merge `[left, mid]` and `[mid + 1, right]` into `temp` and copy back to `nums[left..right]`.
   - Return `count`.

**Alternative:** Coordinate-compress values and query a Fenwick Tree (BIT) from right to left for elements `< nums[i] / 2.0`. Merge Sort avoids coordinate compression and floating-point/division edge cases.

## F. C++ Solution
Uses Merge Sort with a linear two-pointer cross-half counting pass before the standard merge step.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H20_reverse_pairs/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$. Both the two-pointer counting pass and the merge step take $O(n)$ per level across $O(\log n)$ recursion levels.
- **Auxiliary Space:** $O(n)$ for the `temp` buffer plus $O(\log n)$ recursion stack.
- **Total Space:** $O(n)$.

## H. Dry Run
Input: `nums = [2, 4, 3, 5, 1]`
1. Left `[2, 4, 3]` -> splits into `[2, 4]` (0 pairs) and `[3]` -> cross-count for `[2, 4]` vs `[3]`: `2 > 6` (no), `4 > 6` (no) -> 0 pairs; merged `[2, 3, 4]`.
2. Right `[5, 1]` -> `[5]` vs `[1]`: `5 > 2*1` (yes) -> 1 pair; merged `[1, 5]`.
3. Cross-count `[2, 3, 4]` vs `[1, 5]`:
   - `i = 0 (2)`: `2 > 2*1` is false -> `j` stays at `1` -> `+0`.
   - `i = 1 (3)`: `3 > 2*1` is true -> `j` advances to `5`; `3 > 2*5` is false -> `+1`.
   - `i = 2 (4)`: `j` is already past `1`, `4 > 2*5` is false -> `+1`.
4. Total = `0 + 1 + 0 + 1 + 1 = 3` pairs: `(4, 1)`, `(3, 1)`, `(5, 1)`.

## I. Edge Cases
- Negative numbers: e.g., `[-5, -5]` -> `-5 > 2 * (-5) = -10` is **true**! Our two-pointer logic works on negative numbers because both halves are sorted in ascending order.
- `INT_MAX` / `INT_MIN`: `2LL * nums[j]` prevents 32-bit signed overflow.
- `n <= 1`: returns `0`.

## J. Correctness Explanation
Every pair $(i, j)$ with $i < j$ has a unique lowest recursion level where $i \in [\text{left}, \text{mid}]$ and $j \in [\text{mid}+1, \text{right}]$. At that level, both halves are sorted, and their relative order between halves is still preserved. Because `nums[i]` increases monotonically with `i`, the valid prefix of `j` values satisfying `nums[i] > 2LL * nums[j]` only grows, so `j` never needs to reset.

## K. Additional Learning Information
- **Key Takeaway:** Separating the counting pass from the merge pass cleanly handles non-standard pair conditions like `nums[i] > 2 * nums[j]`.
- **Pattern:** Divide and Conquer (`P88`), Fenwick Tree (`P191`).
- **Common Mistakes:** Trying to count `nums[i] > 2 * nums[j]` inside the `nums[i] <= nums[j]` merge loop; overflowing `2 * nums[j]` with `int`.
- **Related Concepts:** Count of Smaller Numbers After Self, Count of Range Sum, Inversion Count.
