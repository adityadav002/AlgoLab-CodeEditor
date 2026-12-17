# B16 · Shortest Unsorted Continuous Subarray

## A. Problem Information
- **ID:** B16
- **Title:** Shortest Unsorted Continuous Subarray
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/shortest-unsorted-continuous-subarray/
- **Topic(s):** Array, Two Pointers, Stack, Greedy, Sorting, Monotonic Stack
- **Pattern:** P24 · Partitioning
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Boundary pointer + scan to split elements around a pivot or condition (quicksort-style).`
- **Hint / What You Learn:** `Find the boundaries`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given an integer array `nums`, find one **continuous subarray** such that if you only sort this subarray in non-decreasing order, then the whole array becomes sorted in non-decreasing order. Return the **shortest** such subarray's length.
- **Input / Output:**
  - Input: `vector<int>& nums`
  - Output: `int` (length of the shortest unsorted subarray, or `0` if already sorted)
- **Constraints:**
  - `1 <= nums.length <= 10^4`
  - `-10^5 <= nums[i] <= 10^5`
- **Key Observations:**
  - An element `nums[i]` is in its final sorted position **if and only if**:
    1. Every element to its left is $\le$ `nums[i]` (i.e., `nums[i] >= max(nums[0..i-1])`), AND
    2. Every element to its right is $\ge$ `nums[i]` (i.e., `nums[i] <= min(nums[i+1..n-1])`).
  - Therefore:
    - The **rightmost** index `i` where `nums[i] < max(nums[0..i-1])` must be the right boundary `right` of the unsorted subarray.
    - The **leftmost** index `i` where `nums[i] > min(nums[i+1..n-1])` must be the left boundary `left` of the unsorted subarray.

---

## D. Intuition
Instead of sorting a copy ($O(n \log n)$ time, $O(n)$ space), we can find `left` and `right` in two linear passes:
- **Left-to-right pass:** Maintain the running maximum `maxSeen`. Any element strictly smaller than `maxSeen` cannot stay to the right of `maxSeen` after sorting, so it must be included in the sorted window. The last such index is `right`.
- **Right-to-left pass:** Maintain the running minimum `minSeen`. Any element strictly greater than `minSeen` cannot stay to the left of `minSeen` after sorting, so it must be included. The last such index (furthest left) is `left`.

---

## E. Optimal Approach
1. If `nums.size() <= 1`, return `0`.
2. Scan `i` from `1` to `n - 1` tracking `maxSeen = nums[0]`:
   - If `nums[i] < maxSeen`, set `right = i`; else update `maxSeen = nums[i]`.
3. If `right == -1`, the array is already sorted; return `0`.
4. Scan `i` from `n - 2` down to `0` tracking `minSeen = nums[n - 1]`:
   - If `nums[i] > minSeen`, set `left = i`; else update `minSeen = nums[i]`.
5. Return `right - left + 1`.

**Alternatives:**
- Sort a copy of `nums` and compare first/last differing indices: $O(n \log n)$ time, $O(n)$ space.
- Monotonic stack: $O(n)$ time, $O(n)$ space.

---

## F. C++ Solution
Performs two linear scans (`maxSeen` left-to-right and `minSeen` right-to-left) to locate `right` and `left` in $O(n)$ time and $O(1)$ space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B16_shortest_unsorted_continuous_subarray/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = \text{nums.size()}$. Two linear scans of the array.
- **Auxiliary Space Complexity:** $O(1)$, using only scalar variables (`maxSeen`, `minSeen`, `left`, `right`).
- **Total Space Complexity:** $O(n)$ for the input array.

---

## H. Dry Run
Example: `nums = [2, 6, 4, 8, 10, 9, 15]`
1. **Left-to-right (`maxSeen = 2`, `right = -1`):**
   - `i = 1 (6)`: `6 >= 2` -> `maxSeen = 6`
   - `i = 2 (4)`: `4 < 6` -> `right = 2`
   - `i = 3 (8)`: `8 >= 6` -> `maxSeen = 8`
   - `i = 4 (10)`: `10 >= 8` -> `maxSeen = 10`
   - `i = 5 (9)`: `9 < 10` -> `right = 5`
   - `i = 6 (15)`: `15 >= 10` -> `maxSeen = 15`
2. **Right-to-left (`minSeen = 15`, `left = 6`):**
   - `i = 5 (9)`: `9 <= 15` -> `minSeen = 9`
   - `i = 4 (10)`: `10 > 9` -> `left = 4`
   - `i = 3 (8)`: `8 <= 9` -> `minSeen = 8`
   - `i = 2 (4)`: `4 <= 8` -> `minSeen = 4`
   - `i = 1 (6)`: `6 > 4` -> `left = 1`
   - `i = 0 (2)`: `2 <= 4` -> `minSeen = 2`
3. Answer: `5 - 1 + 1 = 5` (subarray `[6, 4, 8, 10, 9]`).

---

## I. Edge Cases
- Already sorted (`[1, 2, 3, 4]`): `right` stays `-1`, returns `0`.
- Single element (`[1]`): returns `0`.
- Equal elements (`[1, 2, 2, 3]`): strict `<` and `>` ensure duplicates in order do not trigger unnecessary expansion, returns `0`.
- Reverse sorted (`[4, 3, 2, 1]`): `right = 3`, `left = 0`, returns `4`.

---

## J. Correctness Explanation
By definition of `right`, every index `j > right` satisfies `nums[j] >= max(nums[0..j-1])`, and by induction `nums[right+1..n-1]` is non-decreasing and $\ge$ every element in `nums[0..right]`.
Symmetrically, by definition of `left`, every index `i < left` satisfies `nums[i] <= min(nums[i+1..n-1])`, so `nums[0..left-1]` is non-decreasing and $\le$ every element in `nums[left..n-1]`.
Thus sorting `nums[left..right]` sorts the entire array. Moreover, neither `left` nor `right` can be excluded without leaving an inversion (`nums[left] > min(nums[left+1..n-1])` and `nums[right] < max(nums[0..right-1])`), proving `right - left + 1` is minimal.

---

## K. Additional Learning Information
- **Key Takeaway:** An element belongs to the sorted prefix/suffix iff it respects the prefix maximum and suffix minimum; finding the outermost violations gives the exact minimal unsorted window in $O(n)$ time and $O(1)$ space.
- **Pattern:** Partitioning (`P24`).
- **Common Mistakes:**
  - Using `<=` or `>=` instead of strict `<` and `>`, which wrongly expands the window over equal elements.
  - Simply finding the first and last adjacent inversions (`nums[i] > nums[i+1]`), which fails on `[2, 6, 4, 8, 10, 9, 15]` or `[1, 3, 2, 2, 2]` where the displaced min/max extends further.
- **Interview Tips:** Contrast the $O(n \log n)$ sort-and-compare approach with this $O(n)$ time, $O(1)$ space two-pass approach.
- **Related Concepts:** Sort Colors (LC 75), Minimum Window Sort, Monotonic Stack.
