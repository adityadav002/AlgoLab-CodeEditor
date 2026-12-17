# X14 · Number of Flowers in Full Bloom

## A. Problem Information
- **ID:** X14 (Num ID: 336)
- **Title:** Number of Flowers in Full Bloom
- **Platform:** LeetCode ([Problem 2251](https://leetcode.com/problems/number-of-flowers-in-full-bloom/))
- **Topic(s):** Array, Hash Table, Binary Search, Sorting, Prefix Sum, Heap
- **Pattern:** P200 · Offline Query Processing, P194 · Sweep Line
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Sort queries so one sweep/DSU/BIT answers them all.
- **What You Learn:** Offline sorted queries
- **Complexity:** O((n+q) log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given `flowers[i] = [start_i, end_i]` (inclusive intervals during which flower `i` is in full bloom) and `people[j]` (arrival time of person `j`), return an array `answer` where `answer[j]` is the number of flowers in full bloom when person `j` arrives.

- **Constraints:**
  - $1 \le \text{flowers.length}, \text{people.length} \le 5 \times 10^4$
  - $1 \le \text{start}_i \le \text{end}_i \le 10^9$
  - $1 \le \text{people}[j] \le 10^9$
- **Key Observations:**
  - We know all queries (`people`) upfront, so we can process them **offline** in sorted order of arrival time.
  - As time `t` increases monotonically, flowers whose `start_i <= t` enter the active set, and flowers whose `end_i < t` leave the active set.

## D. Intuition
Sort both the flowers by their start time and the people by their arrival time (preserving original indices). Sweep `t` through the sorted people: push all newly blooming flowers (`start <= t`) into a **min-heap** keyed by `end` time, and pop all wilted flowers (`end < t`) from the top of the min-heap. The size of the min-heap at time `t` is the exact number of flowers in full bloom.

## E. Optimal Approach
1. Sort `flowers` by `start_i` ascending.
2. Create `queries` of `(people[i], i)` pairs and sort by arrival time `t`.
3. Maintain a min-heap `activeEnds` storing `end_i` of currently blooming flowers, and pointer `fIdx = 0`.
4. For each `(t, qIdx)` in `queries`:
   - While `fIdx < n && flowers[fIdx][0] <= t`, push `flowers[fIdx][1]` into `activeEnds` and increment `fIdx`.
   - While `!activeEnds.empty() && activeEnds.top() < t`, pop from `activeEnds`.
   - Set `ans[qIdx] = activeEnds.size()`.
5. **Alternatives & Trade-offs:**
   - *Two Sorted Arrays + Binary Search:* Sort `starts` and `ends` separately; for each `t`, answer is `upper_bound(starts, t) - lower_bound(ends, t)`. Also $O((n + q) \log n)$ time and works online too!

## F. C++ Solution
Implemented using offline sorted queries and a sweep-line min-heap in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X14_number_of_flowers_in_full_bloom/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n + q \log q)$ — Sorting `flowers` takes $O(n \log n)$, sorting `queries` takes $O(q \log q)$, and each of the $n$ flowers is pushed and popped from the min-heap at most once ($O(n \log n)$).
- **Auxiliary Space:** $O(n + q)$ — For `queries` ($O(q)$) and `activeEnds` ($O(n)$).
- **Total Space:** $O(n + q)$.

## H. Dry Run
`flowers = [[1,6],[3,7],[9,12],[4,13]]`, `people = [2,3,7,11]`
Sorted `flowers`: `[[1,6],[3,7],[4,13],[9,12]]`
Sorted `queries`: `(2,0), (3,1), (7,2), (11,3)`
- `t=2`: push `6`. `activeEnds = [6]`. `ans[0] = 1`.
- `t=3`: push `7`. `activeEnds = [6,7]`. `ans[1] = 2`.
- `t=7`: push `13`. `activeEnds = [6,7,13]`. Pop `6` (`6 < 7`). `activeEnds = [7,13]`. `ans[2] = 2`.
- `t=11`: push `12`. Pop `7` (`7 < 11`). `activeEnds = [12,13]`. `ans[3] = 2`.
Output: `[1, 2, 2, 2]`.

## I. Edge Cases
- Multiple people arriving at the exact same time: handled naturally since `activeEnds` remains valid across equal `t`.
- Flower starts and ends on the same day (`[t, t]`): `start <= t` pushes `t`, and `end < t` is false (`t < t` is false), so it is counted at `t` and popped at any later `t' > t`.
- Person arrives before all flowers or after all flowers: `activeEnds` is empty, returning `0`.

## J. Correctness Explanation
Because `t` is non-decreasing across `queries` and `flowers` are sorted by `start`:
1. Every flower with `start <= t` has already been pushed into `activeEnds`.
2. Every flower with `end < t` has been popped because `activeEnds` is a min-heap ordered by `end`, so no flower with `end < t` can remain below a flower with `end >= t`.
Therefore, `activeEnds` contains *all and only* those flowers with `start <= t <= end`.

## K. Additional Learning Information
- **Key Takeaway:** Sorting queries offline turns interval-counting into a single monotonic sweep with a heap or two pointers.
- **Pattern:** P200 · Offline Query Processing + P194 · Sweep Line.
- **Common Mistakes:**
  - Using `end <= t` instead of `end < t` when popping (intervals are inclusive `[start, end]`).
  - Forgetting to store original query indices before sorting `people`.
- **Interview Tips:** Mention the `upper_bound(starts, t) - lower_bound(ends, t)` alternative, which also handles online queries in $O(\log n)$ per query.
- **Related Concepts:** Minimum Interval to Include Each Query (LC 1851), Meeting Rooms II (LC 253).
