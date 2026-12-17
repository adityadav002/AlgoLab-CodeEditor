# J10 · Meeting Rooms II

## A. Problem Information
- **ID:** J10
- **Title:** Meeting Rooms II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/meeting-rooms-ii/
- **Topic(s):** Heap / Priority Queue, Intervals, Sorting, Greedy
- **Pattern:** P114 · Scheduling with a Heap (Secondary: P123 · Meeting Rooms / Min Platforms)
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Sort by start; min-heap of end times/deadlines; reuse or evict as needed.
- **What You Learn (Hint / Learning):** Heap of end times
- **Complexity:** O(n log n)
- **Link Note:** LeetCode Premium (subscription may be needed)
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an array of meeting time intervals `intervals` where `intervals[i] = [start_i, end_i]`, return the minimum number of conference rooms required so that all meetings can take place without overlap.

- **Input:** `vector<vector<int>>& intervals`, where each interval is `[start_i, end_i]`.
- **Output:** `int` — the minimum number of rooms required.
- **Constraints:**
  - `1 <= intervals.length <= 10^4`
  - `0 <= start_i < end_i <= 10^6`
- **Key Observations:**
  - A meeting ending at time `t` and another starting at time `t` do **not** conflict; the same room can be reused.
  - Processing meetings in chronological order of start time lets us decide greedily whether an existing room has freed up.

## D. Intuition
Imagine managing conference rooms in real time as meetings begin. When a new meeting arrives at `start`, we only care about whether **any** currently occupied room has already finished (i.e., has `end <= start`). Among all occupied rooms, the one most likely to be free is the one that ends **earliest**. By keeping all active meetings' end times in a min-heap, we can check the earliest-ending room in $O(1)$ time and reuse it if `minEnd <= start`, or allocate a new room otherwise.

## E. Optimal Approach
1. **Sort:** Sort `intervals` in non-decreasing order of `start_i`.
2. **Min-Heap of End Times:** Maintain a min-heap `minEndHeap` storing the end times of meetings currently assigned to rooms.
3. **Process Each Interval `[start, end]`:**
   - If `!minEndHeap.empty() && minEndHeap.top() <= start`, the room with the earliest end time is now free, so pop it from `minEndHeap`.
   - Push `end` into `minEndHeap` (either reusing the popped room or allocating a new one).
4. **Result:** The size of `minEndHeap` at the end equals the peak number of concurrent meetings, which is the minimum number of rooms needed.

**Alternative:** Separate `start` and `end` arrays, sort both, and use two pointers (sweep-line). Both approaches are $O(n \log n)$ time and $O(n)$ space; the min-heap approach directly models room allocation and extends naturally to returning room assignments.

## F. C++ Solution
The solution sorts the intervals by start time and uses `std::priority_queue<int, std::vector<int>, std::greater<int>>` to track the earliest end time among active rooms.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J10_meeting_rooms_ii/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$, where $n$ is the number of intervals. Sorting takes $O(n \log n)$, and each of the $n$ intervals performs at most one push and one pop on the heap of size $\le n$, taking $O(\log n)$ each.
- **Auxiliary Space Complexity:** $O(n)$ for the min-heap in the worst case (all meetings overlap) plus $O(\log n)$ stack space for `std::sort`.
- **Total Space Complexity:** $O(n)$ including input storage.

## H. Dry Run
Input: `intervals = [[0, 30], [5, 10], [15, 20]]`
1. Sorted by start: `[[0, 30], [5, 10], [15, 20]]`. `minEndHeap = []`.
2. `[0, 30]`: Heap empty -> push `30`. `minEndHeap = [30]` (size 1).
3. `[5, 10]`: `minEndHeap.top() = 30 > 5` -> cannot reuse -> push `10`. `minEndHeap = [10, 30]` (size 2).
4. `[15, 20]`: `minEndHeap.top() = 10 <= 15` -> reuse room! Pop `10`, push `20`. `minEndHeap = [20, 30]` (size 2).
Result: `minEndHeap.size() = 2`.

## I. Edge Cases
- **Single meeting (`n = 1`):** Returns `1`.
- **Back-to-back meetings (`[0, 5], [5, 10]`):** `5 <= 5` triggers reuse, returning `1`.
- **All meetings overlap:** Heap never pops; returns `n`.
- **All meetings disjoint:** Heap size never exceeds `1`; returns `1`.
- **Same start times (`[1, 5], [1, 3]`):** Regardless of tie-breaking, both overlap at `t = 1` and require separate rooms.

## J. Correctness Explanation
**Invariant:** After processing the first $k$ intervals (sorted by start time), the size of `minEndHeap` equals the maximum number of overlapping meetings among them, and its elements are the end times of the meetings currently occupying those rooms.
- Whenever a meeting `[start, end]` cannot reuse the earliest-ending room (`minEndHeap.top() > start`), every currently occupied room ends strictly after `start`, so all `minEndHeap.size()` rooms are simultaneously busy at time `start`, forcing a new room.
- Whenever `minEndHeap.top() <= start`, that room is genuinely free and reusing it does not increase the room count. Since we never allocate a room unless all existing rooms are busy at `start`, the final heap size is both achievable and a lower bound.

## K. Additional Learning Information
- **Key Takeaway:** When scheduling intervals onto the fewest resources, sort by start time and use a min-heap of end times to greedily reuse the earliest-freeing resource.
- **Pattern:** P114 · Scheduling with a Heap / P123 · Meeting Rooms / Min Platforms.
- **Common Mistakes:**
  - Using `<` instead of `<=` when comparing `minEndHeap.top()` with `start` (back-to-back meetings `[0, 5]` and `[5, 10]` only need 1 room).
  - Using a max-heap instead of a min-heap.
- **Interview Tips:** Mention both the min-heap and the two-pointer sorted-arrays sweep-line approach, and note that the min-heap easily adapts if the interviewer asks *which* room each meeting gets.
- **Related Concepts:** Minimum Number of Platforms, Car Pooling, Meeting Rooms III.
