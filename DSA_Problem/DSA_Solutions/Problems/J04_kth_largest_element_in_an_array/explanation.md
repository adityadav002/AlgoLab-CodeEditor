# A. Problem Information
- **Problem ID:** J04
- **Title:** Kth Largest Element in an Array
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/kth-largest-element-in-an-array/
- **Topic(s):** J Heap Priority Queue, Divide and Conquer, Quickselect
- **Pattern:** P111 · Kth Largest / Smallest (Secondary: P117 · Quickselect)
- **Difficulty:** Medium

---

# B. Original Information from Excel
- **Approach:** Size-K heap, or quickselect for average O(n).
- **What You Learn:** Heap vs quickselect
- **Complexity:** O(n log k)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

# C. Problem Understanding
Given an integer array `nums` and an integer `k`, return the `k`-th largest element in the array.
Note that it is the `k`-th largest element in the sorted order, not the `k`-th distinct element.

**Constraints:**
- `1 <= k <= nums.length <= 10^5`
- `-10^4 <= nums[i] <= 10^4`

---

# D. Intuition
There are two classic approaches:
1. **Size-`k` Min-Heap (`O(n log k)` worst-case time, `O(k)` space):** Maintain a min-heap of the `k` largest elements seen so far. Whenever a new element exceeds the heap's minimum (`minHeap.top()`), evict the root and insert the new element. At the end, `minHeap.top()` is the `k`-th largest element.
2. **Quickselect (`O(n)` average time, `O(n^2)` worst-case unless using 3-way partition or median-of-medians):** Partition around a pivot like Quicksort, recursing only into the side containing index `n - k`.

Note that on LeetCode, test cases with many duplicates can degrade naive Lomuto Quickselect to `O(n^2)` unless 3-way partitioning is used. A size-`k` min-heap guarantees `O(n log k)` worst-case time cleanly and without mutating `nums`.

---

# E. Optimal Approach
1. Initialize an empty min-heap `priority_queue<int, vector<int>, greater<int>> minHeap`.
2. Iterate over each `num` in `nums`:
   - If `minHeap.size() < k`, push `num`.
   - Else if `num > minHeap.top()`, pop `minHeap` and push `num`.
3. Return `minHeap.top()`.

**Trade-offs (Heap vs Quickselect vs Counting Sort):**
- **Size-`k` Min-Heap:** `O(n log k)` guaranteed worst-case, `O(k)` space, streaming-friendly, does not modify `nums`.
- **3-Way Randomized Quickselect:** `O(n)` average time, `O(1)` extra space, modifies `nums`.
- **Counting Sort:** Since `-10^4 <= nums[i] <= 10^4`, counting frequencies in an array of size `20001` gives `O(n + R)` time.

---

# F. C++ Solution
Uses a size-`k` min-heap for guaranteed `O(n log k)` time and `O(k)` space.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J04_kth_largest_element_in_an_array/solution.cpp).

---

# G. Complexity Analysis
- **Time Complexity:** `O(n log k)` — Each of the `n` elements performs at most one `pop` and one `push` on a heap of size at most `k`.
- **Auxiliary Space Complexity:** `O(k)` — The min-heap holds at most `k` elements.
- **Total Space Complexity:** `O(n + k)`.

---

# H. Dry Run
`nums = [3, 2, 1, 5, 6, 4]`, `k = 2`
1. `3`: size < 2 → `[3]`
2. `2`: size < 2 → `[2, 3]`
3. `1`: `1 <= 2` → skip → `[2, 3]`
4. `5`: `5 > 2` → pop `2`, push `5` → `[3, 5]`
5. `6`: `6 > 3` → pop `3`, push `6` → `[5, 6]`
6. `4`: `4 <= 5` → skip → `[5, 6]`
Return `minHeap.top() = 5`.

---

# I. Edge Cases
- **`k = 1`:** Min-heap of size 1 simply tracks the maximum element in `O(n)` time.
- **`k = n`:** Min-heap holds all `n` elements and returns the minimum element.
- **All elements identical (`[7, 7, 7, 7]`):** Heap fills to size `k` with `7`s, subsequent `7`s are `<= top()`, returns `7`.
- **Negative numbers:** Handled properly by `greater<int>`.

---

# J. Correctness Explanation
By induction, after processing `m >= k` elements, `minHeap` stores the `k` largest elements among `nums[0..m-1]`. Any new element `<= minHeap.top()` cannot be among the `k` largest, while any element `> minHeap.top()` displaces `minHeap.top()` (which is now strictly smaller than at least `k` elements). After all `n` elements are processed, the smallest of the `k` largest elements is `minHeap.top()`.

---

# K. Additional Learning Information
- **Key Takeaway:** Size-`k` min-heap gives guaranteed `O(n log k)` time and `O(k)` space, while 3-way randomized Quickselect gives `O(n)` average time.
- **Pattern:** Kth Largest / Smallest (`P111`), Quickselect (`P117`).
- **Common Mistakes:**
  - Using Lomuto Quickselect on inputs with many duplicates (causes `O(n^2)` TLE).
  - Using a max-heap of size `n` (`O(n)` space and `O(n + k log n)` time) when `k << n`.
- **Interview Tips:** Discuss both size-`k` min-heap (`O(n log k)` worst-case, `O(k)` space, works on streams) and Quickselect (`O(n)` average, `O(1)` space, mutates input).
- **Related Concepts:** Kth Largest Element in a Stream (LC 703), K Closest Points to Origin (LC 973), `std::nth_element`.
