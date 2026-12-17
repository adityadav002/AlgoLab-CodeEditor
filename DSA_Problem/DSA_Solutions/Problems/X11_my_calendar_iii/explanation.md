# X11 · My Calendar III

## A. Problem Information
- **ID:** X11 (Num ID: 333)
- **Title:** My Calendar III
- **Platform:** LeetCode ([Problem 732](https://leetcode.com/problems/my-calendar-iii/))
- **Topic(s):** Segment Tree, Binary Search, Design, Sweep Line
- **Pattern:** P190 · Segment Tree, P194 · Sweep Line
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Tree over ranges for range query + point/range update; lazy propagation for range updates.
- **What You Learn:** Max overlap
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Design a `MyCalendarThree` class that accepts half-open intervals `[startTime, endTime)` via `book(startTime, endTime)` and returns an integer `k` representing the largest number of overlapping intervals at any point in time after adding the new event.

- **Input:** `book(int startTime, int endTime)` called at most 400 times
- **Output:** `int` (maximum $k$-booking so far)
- **Constraints:**
  - $0 \le \text{startTime} < \text{endTime} \le 10^9$
  - At most $400$ calls to `book`.
- **Key Observations:**
  - The coordinate space $[0, 10^9]$ is too large for a static array, so we need either a **Dynamic Segment Tree** with lazy propagation or a sorted boundary map (Sweep Line).
  - With a Dynamic Segment Tree, each `book` call updates `[startTime, endTime - 1]` by `+1` and queries the root's `maxVal` in $O(\log C)$ time ($C = 10^9$).

## D. Intuition
A Segment Tree over `[0, 10^9]` can answer "what is the maximum value over the entire range?" in $O(1)$ at the root, and increment any range `[startTime, endTime - 1]` by `1` in $O(\log C)$ using lazy propagation. Because only $400$ intervals are ever inserted, at most $O(Q \log C) \approx 12{,}000$ nodes are created lazily, so allocating nodes from a contiguous `std::vector<Node>` pool is fast and memory-safe.

## E. Optimal Approach
1. Represent each segment tree node with `{maxVal, lazy, left, right}` stored in a `std::vector<Node>` pool.
2. Root node `0` covers `[0, 10^9]`.
3. On `book(startTime, endTime)`:
   - Call `update(0, 0, MAX_COORD, startTime, endTime - 1, 1)`.
   - When `update` reaches a node fully inside `[ql, qr]`, add `1` to both `maxVal` and `lazy`.
   - Otherwise, `pushDown` any pending `lazy` value to children (creating them on demand), recurse into overlapping children, and recompute `maxVal = max(leftMax, rightMax)`.
   - Return `nodes_[0].maxVal`.
4. **Alternatives & Trade-offs:**
   - *Sweep Line (`std::map<int, int>`):* Increment `diff[start]` and decrement `diff[end]`, then scan the map in $O(Q)$ per `book` ($O(Q^2)$ total). Simpler for $Q \le 400$, but $O(Q \log C)$ Dynamic Segment Tree scales to much larger $Q$ (e.g., $Q = 10^5$) while keeping per-operation time $O(\log C)$.

## F. C++ Solution
Implemented as a Dynamic Segment Tree with lazy propagation and a vector-backed node pool in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X11_my_calendar_iii/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(\log C)$ per `book` call ($C = 10^9$, $\approx 30$ tree levels), or $O(Q \log C)$ total for $Q$ calls.
- **Auxiliary Space:** $O(Q \log C)$ — Each `book` call creates at most $2 \lceil \log_2 C \rceil \approx 60$ new nodes. For $Q = 400$, at most $\sim 24{,}000$ nodes.
- **Total Space:** $O(Q \log C)$.

## H. Dry Run
Calls:
1. `book(10, 20)` -> updates `[10, 19]` by `+1`. Root `maxVal = 1`. Returns `1`.
2. `book(50, 60)` -> updates `[50, 59]` by `+1`. Root `maxVal = max(1, 1) = 1`. Returns `1`.
3. `book(10, 40)` -> updates `[10, 39]` by `+1`. Range `[10, 19]` becomes `2`, `[20, 39]` becomes `1`. Root `maxVal = 2`. Returns `2`.
4. `book(5, 15)` -> updates `[5, 14]` by `+1`. Range `[10, 14]` becomes `3`. Root `maxVal = 3`. Returns `3`.

## I. Edge Cases
- Half-open intervals touching at endpoints `[10, 20)` and `[20, 30)`: since we update `[startTime, endTime - 1]`, `[10, 19]` and `[20, 29]` do not overlap, returning `1`.
- Maximum coordinate `endTime = 10^9`: `endTime - 1 = 999999999 <= MAX_COORD`, safely within bounds.
- Vector reallocation during `update`: passing `idx` (integer index) instead of `Node*` pointer or reference avoids dangling pointers if `nodes_` ever reallocates.

## J. Correctness Explanation
By maintaining the invariant that `nodes_[idx].maxVal` equals the maximum booking count in `[l, r]` (including `nodes_[idx].lazy`) and pushing `lazy` down before descending, every range update `[ql, qr]` accurately increments all covered points by `1`. Thus `nodes_[0].maxVal` is always the exact global maximum overlap across `[0, 10^9]`.

## K. Additional Learning Information
- **Key Takeaway:** Dynamic Segment Trees handle huge coordinate ranges ($10^9$) without offline coordinate compression, and using an index-based `std::vector` pool avoids pointer invalidation and heap fragmentation.
- **Pattern:** P190 · Segment Tree (Lazy Propagation) + P194 · Sweep Line.
- **Common Mistakes:**
  - Updating `[startTime, endTime]` instead of `[startTime, endTime - 1]` for half-open intervals.
  - Holding a `Node&` reference across `getOrCreateChild` calls that might trigger `nodes_.push_back()`, causing a dangling reference on reallocation. Always index via `nodes_[idx]`.
- **Interview Tips:** Mention both the `std::map` sweep line ($O(Q)$ per call) and Dynamic Segment Tree ($O(\log C)$ per call) and explain why the Segment Tree is superior if $Q$ grows to $10^5$.
- **Related Concepts:** My Calendar I & II (LC 729, 731), Range Module (LC 715).
