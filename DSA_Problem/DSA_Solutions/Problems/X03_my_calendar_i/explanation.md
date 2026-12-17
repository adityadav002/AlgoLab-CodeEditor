# My Calendar I

## A. Problem Information
- **ID:** X03
- **Title:** My Calendar I
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/my-calendar-i/
- **Topic(s):** Ordered Map / Balanced BST, Design, Intervals
- **Pattern:** P195 · Ordered Sets / Multisets
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Balanced-tree set for nearest-value and sliding-order queries (TreeMap / std::set).
- **What You Learn (Hint/Learning):** Ordered set
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Implement a `MyCalendar` class to store non-overlapping half-open intervals `[startTime, endTime)`:
- `book(int startTime, int endTime)`: Returns `true` if the event can be added without causing a double booking (non-empty intersection with any existing event), and `false` otherwise.

- **Constraints:** $0 \le \text{startTime} < \text{endTime} \le 10^9$, at most $1000$ calls to `book`.
- **Key Observations:**
  - Since all booked intervals are pairwise disjoint, sorting them by `start` also sorts them by `end`.
  - A new interval `[startTime, endTime)` only needs to be checked against its two immediate neighbors in sorted order: the interval with the largest start $< \text{startTime}$ (predecessor) and the interval with the smallest start $\ge \text{startTime}$ (successor).

## D. Intuition
Keep all booked intervals in a `std::map<int, int>` mapping `start -> end` (a Red-Black tree). When `book(startTime, endTime)` is called, use `lower_bound(startTime)` to locate the successor interval in $O(\log n)$ time, and `std::prev(it)` for the predecessor. If neither neighbor overlaps `[startTime, endTime)`, insert the interval and return `true`.

## E. Optimal Approach
1. Maintain `map<int, int> intervals` storing `start -> end`.
2. In `book(startTime, endTime)`:
   - Find `it = intervals.lower_bound(startTime)`.
   - If `it != intervals.end()` and `it->first < endTime`, the successor overlaps -> return `false`.
   - If `it != intervals.begin()` and `prev(it)->second > startTime`, the predecessor overlaps -> return `false`.
   - Otherwise, set `intervals[startTime] = endTime` and return `true`.

**Alternative / Trade-off:**
- Storing intervals in a `vector<pair<int, int>>` and scanning linearly takes $O(n)$ per call ($O(n^2)$ total), which passes for $n \le 1000$ but fails at $n = 10^5$. `std::map` achieves $O(\log n)$ per call.

## F. C++ Solution
- Uses `std::map<int, int>` with `lower_bound` to check only the predecessor and successor intervals in $O(\log n)$ time.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X03_my_calendar_i/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(\log n)$ per `book` call, where $n$ is the number of currently booked intervals ($O(n \log n)$ total).
- **Auxiliary Space Complexity:** $O(n)$ to store the $n$ intervals in the `std::map`.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
1. `book(10, 20)`: `intervals` is empty -> insert `[10, 20)`, return `true`.
2. `book(15, 25)`: `lower_bound(15)` returns `end()`. Predecessor `[10, 20)` has `20 > 15` -> overlap! Return `false`.
3. `book(20, 30)`: `lower_bound(20)` returns `end()`. Predecessor `[10, 20)` has `20 > 20` (false, half-open intervals touch at 20 without overlapping) -> insert `[20, 30)`, return `true`.

## I. Edge Cases
- **Adjacent intervals (`[10, 20)` and `[20, 30)`):** Strict inequality `prev->second > startTime` and `it->first < endTime` correctly allows touching endpoints.
- **Duplicate start time (`[10, 20)` then `[10, 15)`):** `lower_bound(10)` points to `[10, 20)`, and `10 < 15` triggers `false`.
- **Empty map:** Both `it == intervals.end()` and `it == intervals.begin()` are guarded.

## J. Correctness Explanation
Because all intervals in `intervals` are pairwise disjoint, for any two intervals $[s_1, e_1)$ and $[s_2, e_2)$ with $s_1 < s_2$, we have $e_1 \le s_2$.
- Any interval before `prev(it)` ends at or before `prev(it)->first <= startTime`, so it cannot overlap `[startTime, endTime)`.
- Any interval after `it` starts at or after `it->second > it->first >= endTime`, so it cannot overlap `[startTime, endTime)`.
Thus checking only `prev(it)` and `it` is both necessary and sufficient.

## K. Additional Learning Information
- **Key Takeaway:** Disjoint intervals sorted by start time only need predecessor/successor checks via `lower_bound`.
- **Pattern:** Ordered Sets / TreeMap (`lower_bound` neighbor queries).
- **Common Mistakes:**
  - Using `<=` or `>=` instead of `<` or `>`, wrongly rejecting adjacent half-open intervals like `[10, 20)` and `[20, 30)`.
  - Forgetting to check `it != intervals.begin()` before calling `std::prev(it)`.
- **Interview Tips:** Mention how this extends to My Calendar II (sweep-line / boundary counting) and My Calendar III (segment tree / ordered map).
- **Related Concepts:** My Calendar II & III, Interval Scheduling, `std::map::lower_bound`.
