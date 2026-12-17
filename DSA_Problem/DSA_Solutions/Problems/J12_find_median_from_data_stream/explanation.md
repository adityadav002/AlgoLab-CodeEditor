# J12 · Find Median from Data Stream

## A. Problem Information
- **ID:** J12
- **Title:** Find Median from Data Stream
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/find-median-from-data-stream/
- **Topic(s):** Heap / Priority Queue, Design, Data Stream
- **Pattern:** P112 · Two Heaps / Running Median
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Max-heap (lower half) + min-heap (upper half) balanced within 1; median from the tops.
- **What You Learn (Hint / Learning):** Two balanced heaps
- **Complexity:** O(log n) insert
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Design a data structure `MedianFinder` that supports:
- `MedianFinder()` — initializes the object.
- `void addNum(int num)` — adds an integer `num` from the data stream.
- `double findMedian()` — returns the median of all elements so far.

- **Constraints:**
  - `-10^5 <= num <= 10^5`
  - There will be at least one element in the data structure before calling `findMedian`.
  - At most `5 * 10^4` calls will be made to `addNum` and `findMedian`.
- **Key Observations:**
  - We only ever need access to the middle one or two elements of the sorted stream, not random access to arbitrary ranks.
  - Splitting the sorted stream at the middle into a lower half and an upper half lets us query the boundary elements in $O(1)$.

## D. Intuition
If we maintain the smaller half of the numbers in a **max-heap** (`lowerHalf`) and the larger half in a **min-heap** (`upperHalf`), then the largest element of the lower half and the smallest element of the upper half sit right at the tops of the two heaps. Keeping the two heaps balanced in size (differing by at most 1) means the median is immediately available from the heap tops without sorting on every query.

## E. Optimal Approach
Maintain two invariants after every `addNum(num)`:
1. **Order invariant:** Every element in `lowerHalf` $\le$ every element in `upperHalf`.
2. **Size invariant:** `lowerHalf.size() == upperHalf.size()` or `lowerHalf.size() == upperHalf.size() + 1`.

**Steps for `addNum(num)`:**
1. Push `num` into `lowerHalf`.
2. Move `lowerHalf.top()` to `upperHalf` (ensures `num` is placed in the correct half while preserving the order invariant).
3. If `lowerHalf.size() < upperHalf.size()`, move `upperHalf.top()` back to `lowerHalf` (restores the size invariant).

**Steps for `findMedian()`:**
- If `lowerHalf.size() > upperHalf.size()`, return `lowerHalf.top()`.
- Otherwise, return `(lowerHalf.top() + upperHalf.top()) / 2.0` (cast to `double` before adding).

## F. C++ Solution
Implements `MedianFinder` with `std::priority_queue<int>` for `lowerHalf` and `std::priority_queue<int, std::vector<int>, std::greater<int>>` for `upperHalf`.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J12_find_median_from_data_stream/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(\log n)$ per `addNum` (at most 3 heap operations) and $O(1)$ per `findMedian`.
- **Auxiliary Space Complexity:** $O(n)$ to store all $n$ elements across the two heaps.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Operations: `addNum(1)`, `addNum(2)`, `findMedian()`, `addNum(3)`, `findMedian()`
1. `addNum(1)`: push `1` to `lower` -> move `1` to `upper` -> `lower` (0) < `upper` (1) -> move `1` to `lower`.
   `lower = [1]`, `upper = []`.
2. `addNum(2)`: push `2` to `lower` (`[2, 1]`) -> move `2` to `upper` (`[2]`). Sizes: `1 == 1`.
   `lower = [1]`, `upper = [2]`.
3. `findMedian()`: sizes equal -> `(1 + 2) / 2.0 = 1.5`.
4. `addNum(3)`: push `3` to `lower` (`[3, 1]`) -> move `3` to `upper` (`[2, 3]`) -> `lower` (1) < `upper` (2) -> move `2` to `lower`.
   `lower = [2, 1]`, `upper = [3]`.
5. `findMedian()`: `lower.size() > upper.size()` -> `2.0`.

## I. Edge Cases
- **Single element:** `lowerHalf` has size 1, `upperHalf` is empty; `findMedian()` returns `lowerHalf.top()`.
- **Duplicate values:** Allowed in both heaps; order invariant ($\le$) still holds.
- **Negative numbers:** Handled identically by heap comparisons.
- **Integer overflow on average:** Casting to `double` before addition prevents overflow even if values were near `INT_MAX` or `INT_MIN`.

## J. Correctness Explanation
By induction on the number of `addNum` calls:
- Pushing `num` into `lowerHalf` and then moving `lowerHalf.top()` to `upperHalf` guarantees that the maximum of `lowerHalf` was either `num` or an older element that was $\le$ all of `upperHalf` —Wait: if `num` is larger than some elements in `upperHalf`, `lowerHalf.top()` becomes `num`, which is then moved to `upperHalf`, so all elements in `lowerHalf` remain $\le$ all elements in `upperHalf`.
- If `lowerHalf` becomes smaller than `upperHalf`, moving `upperHalf.top()` (the minimum of `upperHalf`) to `lowerHalf` preserves the order invariant and restores `lowerHalf.size() == upperHalf.size()` or `+ 1`.
- Thus `lowerHalf.top()` is the $\lceil n/2 \rceil$-th smallest element, and when $n$ is even, `upperHalf.top()` is the $(n/2 + 1)$-th smallest element.

## K. Additional Learning Information
- **Key Takeaway:** Always route a new element through one heap into the other (`push -> pop -> push`) to maintain the order invariant cleanly without messy `if/else` branching.
- **Pattern:** P112 · Two Heaps / Running Median.
- **Common Mistakes:**
  - Integer division `(a + b) / 2` instead of `/ 2.0`.
  - Pushing directly into `lowerHalf` or `upperHalf` based on comparison without rebalancing both order and size.
- **Interview Tips:** Mention follow-ups: if numbers are in `[0, 100]`, a frequency array of size 101 gives $O(1)$ `addNum` and $O(100) = O(1)$ `findMedian`; if 99% of numbers are in `[0, 100]`, keep a bucketed frequency array plus two outlier counts.
- **Related Concepts:** Sliding Window Median (J13), Order Statistic Tree.
