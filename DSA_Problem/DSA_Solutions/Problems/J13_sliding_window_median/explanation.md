# J13 · Sliding Window Median

## A. Problem Information
- **ID:** J13
- **Title:** Sliding Window Median
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/sliding-window-median/
- **Topic(s):** Heap / Priority Queue, Sliding Window, Hash Table
- **Pattern:** P112 · Two Heaps / Running Median (Secondary: P195 · Ordered Sets / Multisets)
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Max-heap (lower half) + min-heap (upper half) balanced within 1; median from the tops.
- **What You Learn (Hint / Learning):** Removals from heaps
- **Complexity:** O(log n) insert
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `nums` and a window size `k`, slide a window of size `k` from left to right by 1 position at a time and return the median of each window.

- **Input:** `vector<int>& nums`, `int k`.
- **Output:** `vector<double>` of length `nums.size() - k + 1`.
- **Constraints:**
  - `1 <= k <= nums.length <= 10^5`
  - `-2^31 <= nums[i] <= 2^31 - 1`
- **Key Observations:**
  - Unlike a pure data stream (J12), elements also **leave** the window.
  - `std::priority_queue` does not support arbitrary element removal, so we use **lazy deletion** with a hash map of pending removals.

## D. Intuition
We want the same two-heap structure as Find Median from Data Stream (`small` max-heap for the lower half, `large` min-heap for the upper half). When an element `nums[i - k]` slides out of the window, we cannot remove it from the middle of a `priority_queue` in $O(\log n)$. Instead, we record it in a `delayed` frequency map and decrement the logical size of whichever heap owns it. Whenever a delayed element surfaces at the top of either heap, we pop and discard it (`prune`).

## E. Optimal Approach
Maintain a `DualHeap` class with:
- `small`: max-heap for lower half; `smallSize` tracks valid (non-deleted) elements in `small`.
- `large`: min-heap for upper half; `largeSize` tracks valid elements in `large`.
- `delayed`: `unordered_map<int, int>` counting elements marked for lazy deletion.

**Operations:**
1. **`prune(heap)`:** While `!heap.empty()` and `heap.top()` is in `delayed`, decrement its count (erasing if 0) and `heap.pop()`.
2. **`makeBalance()`:** Ensure `smallSize == largeSize` or `smallSize == largeSize + 1`. If a heap is too large, move its top to the other heap, update logical sizes, and `prune` the source heap.
3. **`insert(num)`:** Push `num` into `small` if `small.empty() || num <= small.top()`, else `large`; increment its logical size and call `makeBalance()`.
4. **`erase(num)`:** Increment `delayed[num]`. Decrement `smallSize` if `num <= small.top()` (and `prune(small)` if `num == small.top()`), else decrement `largeSize` (and `prune(large)` if `num == large.top()`). Call `makeBalance()`.
5. **`getMedian()`:** If `k` is odd, return `small.top()`; if even, return `(double(small.top()) + double(large.top())) / 2.0`.

**Alternative:** Using `std::multiset<int>` with a `mid` iterator gives $O(n \log k)$ worst-case time and simpler deletion, while Two Heaps with Lazy Deletion demonstrates the general lazy-deletion heap technique and runs in $O(n \log n)$ time.

## F. C++ Solution
Implements `DualHeap` with lazy deletion and `Solution::medianSlidingWindow` using `double` casts to avoid signed 32-bit overflow at $\pm 2^{31}$.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J13_sliding_window_median/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ total ($O(\log n)$ amortized per insert/erase). Each of the $n$ elements is pushed and popped at most once per heap, and `delayed` lookups are $O(1)$ average.
- **Auxiliary Space Complexity:** $O(n)$ in the worst case for the heaps and `delayed` map (if elements stay buried before pruning).
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input: `nums = [1, 3, -1, -3, 5]`, `k = 3`
1. Initial window `[1, 3, -1]`: `small = [1, -1]` (size 2), `large = [3]` (size 1). Median = `1.0`.
2. Slide `i = 3`: `insert(-3)` -> `small = [1, -1, -3]` (size 3), balanced -> move `1` to `large`: `small = [-1, -3]`, `large = [1, 3]`. `erase(1)` -> `1 > small.top() (-1)`, so `largeSize` becomes 1, `delayed[1] = 1`, `1 == large.top()` -> `prune(large)` pops `1`! Now `small = [-1, -3]` (size 2), `large = [3]` (size 1). Median = `-1.0`.
3. Slide `i = 4`: `insert(5)` -> `large = [3, 5]` (size 2). `erase(3)` -> `largeSize` becomes 1, `delayed[3] = 1`, `3 == large.top()` -> `prune(large)` pops `3`! Median = `-1.0`.

## I. Edge Cases
- **`k = 1`:** Every element is its own median (`small.top()`).
- **`k = nums.size()`:** Only one window; no erasures occur.
- **Extreme `int` values (`INT_MIN`, `INT_MAX`):** `(double(a) + double(b)) / 2.0` avoids `int` overflow.
- **Duplicate values:** `delayed[num]` is a frequency counter, not a boolean, so duplicates are tracked accurately.

## J. Correctness Explanation
**Invariant:** At the end of every `insert` and `erase`, neither `small.top()` nor `large.top()` is in `delayed`, `smallSize == largeSize` or `smallSize == largeSize + 1`, and every valid element in `small` is $\le$ every valid element in `large`.
- Because `prune` runs whenever a top element is marked deleted or popped during rebalancing, the heap tops always represent genuine, active elements in the current window.
- Thus `getMedian()` reads the exact middle element(s) of the current window in $O(1)$ time.

## K. Additional Learning Information
- **Key Takeaway:** Lazy deletion (hash map of pending counts + pruning on heap top access) turns any standard `priority_queue` into a removable heap.
- **Pattern:** P112 · Two Heaps / Running Median + P195 · Ordered Sets / Multisets.
- **Common Mistakes:**
  - Using `int` addition `(small.top() + large.top()) / 2.0` which overflows when values are near `INT_MAX` or `INT_MIN`.
  - Forgetting to call `prune` after moving `top()` during `makeBalance()`, leaving a deleted element exposed at the top.
- **Interview Tips:** Mention both the `DualHeap` with lazy deletion and `std::multiset` with a `mid` iterator, comparing their trade-offs ($O(n \log n)$ vs $O(n \log k)$ worst-case space/time).
- **Related Concepts:** Find Median from Data Stream (J12), Sliding Window Maximum.
