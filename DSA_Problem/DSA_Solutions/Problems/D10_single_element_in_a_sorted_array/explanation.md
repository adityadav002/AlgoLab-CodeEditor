# D10 · Single Element in a Sorted Array

## A. Problem Information
- **ID:** D10
- **Title:** Single Element in a Sorted Array
- **Platform:** LeetCode (Problem 540)
- **URL:** https://leetcode.com/problems/single-element-in-a-sorted-array/
- **Topic(s):** Binary Search, Array
- **Pattern:** P40 · Binary Search (standard)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Halve the space using a yes/no test. Use lo+(hi-lo)//2 and one consistent inclusive/exclusive template.
- **What You Learn (Hint / Learning):** Parity-based search
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given a sorted array `nums` consisting of only integers where every element appears exactly twice except for one element which appears exactly once, return that single element. Your solution must run in $O(\log n)$ time and $O(1)$ space.
- **Input / Output:**
  - Input: `vector<int>& nums` (sorted, odd length $n$).
  - Output: `int` — the unique element.
- **Constraints:**
  - $1 \le \text{nums.length} \le 10^5$
  - $0 \le \text{nums}[i] \le 10^5$
- **Key Observations:**
  - Because every other element appears twice, the array length $n$ is always odd.
  - Before the single element, every pair starts at an **even** index and ends at an **odd** index: `(0, 1), (2, 3), ...`.
  - After the single element, this parity flips: pairs start at an **odd** index and end at an **even** index.

## D. Intuition
If we pick an even index `mid`, we can check whether the pair starting at `mid` is intact (`nums[mid] == nums[mid + 1]`).
- If `nums[mid] == nums[mid + 1]`, the parity has not been disrupted yet, which means the single element must lie strictly to the right of `mid + 1` (at `mid + 2` or later).
- Otherwise, the parity has already been disrupted at or before `mid`, so the single element is at `mid` or to its left.

This gives a clean monotone predicate on even indices, allowing binary search to halve the search space at each step.

## E. Optimal Approach
1. Initialize `lo = 0` and `hi = nums.size() - 1`.
2. While `lo < hi`:
   - Compute `mid = lo + (hi - lo) / 2`.
   - If `mid` is odd, decrement `mid` by 1 so `mid` is guaranteed to be even (and since `lo < hi` and `mid < hi`, `mid + 1 <= hi` is always in bounds).
   - If `nums[mid] == nums[mid + 1]`, set `lo = mid + 2`.
   - Else, set `hi = mid`.
3. When `lo == hi`, return `nums[lo]`.

**Alternatives / Trade-offs:**
- Linear XOR scan takes $O(n)$ time and $O(1)$ space, which violates the $O(\log n)$ requirement.
- Binary search on even indices achieves the optimal $O(\log n)$ time and $O(1)$ space.

## F. C++ Solution
The solution implements the even-index parity binary search inside `Solution::singleNonDuplicate` using `<vector>`.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D10_single_element_in_a_sorted_array/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(\log n)$, because the search interval `[lo, hi]` is halved in each iteration.
- **Auxiliary Space Complexity:** $O(1)$, using only constant integer variables.
- **Total Space Complexity:** $O(n)$ for the input array (or $O(1)$ excluding input).

## H. Dry Run
Input: `nums = [1, 1, 2, 3, 3, 4, 4, 8, 8]` ($n = 9$)
1. `lo = 0, hi = 8`. `mid = 4` (even). `nums[4] = 3`, `nums[5] = 4`. Not equal $\implies$ `hi = 4`.
2. `lo = 0, hi = 4`. `mid = 2` (even). `nums[2] = 2`, `nums[3] = 3`. Not equal $\implies$ `hi = 2`.
3. `lo = 0, hi = 2`. `mid = 1` (odd $\implies$ `mid = 0`). `nums[0] = 1`, `nums[1] = 1`. Equal $\implies$ `lo = 2`.
4. Loop terminates (`lo == hi == 2`). Return `nums[2] = 2`.

## I. Edge Cases
- **Single-element array (`n = 1`):** `lo = 0, hi = 0`, loop does not run, returns `nums[0]`.
- **Single element at index `0`:** `hi` shrinks down to `0`, returns `nums[0]`.
- **Single element at index `n - 1`:** `lo` advances up to `n - 1`, returns `nums[n - 1]`.

## J. Correctness Explanation
- **Invariant:** The single element always lies at an even index within `[lo, hi]`, and both `lo` and `hi` are even.
  - Initially `lo = 0` (even) and `hi = n - 1` (even, since $n$ is odd).
  - If `mid` is made even, `nums[mid] == nums[mid + 1]` implies all elements in `[0, mid + 1]` are paired, so the single element is in `[mid + 2, hi]` (`mid + 2` is even).
  - Otherwise, the single element is in `[lo, mid]` (`mid` is even).
- Since `hi - lo` strictly decreases each step and remains non-negative, the loop terminates with `lo == hi` pointing to the unique element.

## K. Additional Learning Information
- **Key Takeaway:** When pairs are adjacent in a sorted array, index parity tells you which side of the single element you are on.
- **Pattern:** `P40 · Binary Search (standard)` — specifically parity-aligned binary search.
- **Common Mistakes:** Forgetting to align `mid` to an even index before checking `nums[mid + 1]`, or accessing `nums[mid + 1]` when `mid == n - 1` (prevented by `lo < hi` and `mid` rounding down).
- **Interview Tips:** Mentioning the parity invariant upfront shows clear structural insight before writing any code.
- **Related Concepts:** Finding missing numbers in sorted arrays, binary search on index parity.
