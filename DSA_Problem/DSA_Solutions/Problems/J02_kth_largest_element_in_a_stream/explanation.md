# A. Problem Information
- **Problem ID:** J02
- **Title:** Kth Largest Element in a Stream
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/kth-largest-element-in-a-stream/
- **Topic(s):** J Heap Priority Queue, Design, Data Stream
- **Pattern:** P111 · Kth Largest / Smallest
- **Difficulty:** Easy

---

# B. Original Information from Excel
- **Approach:** Size-K heap, or quickselect for average O(n).
- **What You Learn:** Size-K min-heap
- **Complexity:** O(n log k)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

# C. Problem Understanding
Design a class `KthLargest` to find the `k`-th largest element in a stream of integers (note: `k`-th largest in sorted order, not `k`-th distinct element).
- `KthLargest(int k, vector<int>& nums)` initializes the object with the integer `k` and the stream of integers `nums`.
- `int add(int val)` appends `val` to the stream and returns the element representing the `k`-th largest element in the stream.

**Constraints:**
- `1 <= k <= nums.length + 1`
- `0 <= nums.length <= 10^4`
- `-10^4 <= nums[i] <= 10^4`
- `-10^4 <= val <= 10^4`
- At most `10^4` calls will be made to `add`.

---

# D. Intuition
To track the `k`-th largest element in a growing stream, we never need to remember elements smaller than the current `k`-th largest—they can never become one of the top `k` largest elements as more numbers arrive.
If we keep **only the `k` largest elements** seen so far in a **min-heap**, the smallest of those `k` elements sits at `minHeap.top()`, which is by definition the `k`-th largest element overall.

---

# E. Optimal Approach
1. Store `k_` and a min-heap `priority_queue<int, vector<int>, greater<int>> minHeap_`.
2. In the constructor, call `add(num)` for every element in `nums`.
3. In `add(int val)`:
   - If `minHeap_.size() < k_`, push `val`.
   - Else if `val > minHeap_.top()`, pop the smallest of the top `k` and push `val`.
   - Return `minHeap_.top()`.

**Why a Min-Heap instead of a Max-Heap?**
A max-heap of all elements would take `O(n + m)` space (`m` = calls to `add`), whereas a size-`k` min-heap uses only `O(k)` space and `O(log k)` per insertion.

---

# F. C++ Solution
Implements `KthLargest` with a size-bounded min-heap.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J02_kth_largest_element_in_a_stream/solution.cpp).

---

# G. Complexity Analysis
- **Time Complexity:**
  - Constructor: `O(n log k)` where `n = nums.size()`.
  - `add(val)`: `O(log k)` worst case (often `O(1)` when `val <= minHeap_.top()`).
- **Auxiliary Space Complexity:** `O(k)` — The min-heap never exceeds `k` elements.
- **Total Space Complexity:** `O(n + k)` including the input `nums` passed to constructor.

---

# H. Dry Run
`k = 3`, `nums = [4, 5, 8, 2]`
- Init:
  - `add(4)` → `[4]`
  - `add(5)` → `[4, 5]`
  - `add(8)` → `[4, 5, 8]`
  - `add(2)` → `2 <= 4`, ignored → `[4, 5, 8]`
- `add(3)`: `3 <= 4` → returns `4`
- `add(5)`: `5 > 4` → pop `4`, push `5` → `[5, 5, 8]` → returns `5`
- `add(10)`: `10 > 5` → pop `5`, push `10` → `[5, 8, 10]` → returns `5`
- `add(9)`: `9 > 5` → pop `5`, push `9` → `[8, 9, 10]` → returns `8`
- `add(4)`: `4 <= 8` → returns `8`

---

# I. Edge Cases
- **Empty initial array (`nums = []`, `k = 1`):** Constructor leaves heap empty; first `add(val)` pushes `val` so size becomes `1 == k` and returns `val`.
- **Negative numbers:** Works identically since comparisons use standard `<` / `>`.
- **Duplicate values:** Duplicates are kept in the heap properly because we only replace when `val > minHeap_.top()`.

---

# J. Correctness Explanation
**Invariant:** After each call to `add` (once at least `k` elements have been seen), `minHeap_` contains the `k` largest elements of the stream seen so far.
- Initially, the first `k` elements are all inserted.
- For any subsequent `val`, if `val <= minHeap_.top()`, `val` is smaller than or equal to all `k` elements currently in `minHeap_`, so the top `k` elements do not change.
- If `val > minHeap_.top()`, `minHeap_.top()` is now strictly smaller than `k` other elements (`k - 1` remaining in the heap plus `val`), so evicting it and inserting `val` restores the invariant.
- The minimum of the `k` largest elements is the `k`-th largest element.

---

# K. Additional Learning Information
- **Key Takeaway:** "K-th largest" in a stream uses a **size-`k` min-heap** (opposite of "largest"!).
- **Pattern:** Kth Largest / Smallest (`P111`).
- **Common Mistakes:**
  - Using a max-heap instead of a min-heap.
  - Pushing `val` unconditionally before popping, which temporarily grows the heap to `k + 1` (works too, but checking `val > minHeap_.top()` avoids unnecessary heap operations).
- **Interview Tips:** Mention that if `k` is very close to `n` or if it's a static array, Quickselect can be used, but for a **stream**, a size-`k` min-heap is optimal.
- **Related Concepts:** Kth Largest Element in an Array (LC 215), Find Median from Data Stream (LC 295).
