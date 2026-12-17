# X10 · The Skyline Problem

## A. Problem Information
- **ID:** X10 (Num ID: 332)
- **Title:** The Skyline Problem
- **Platform:** LeetCode ([Problem 218](https://leetcode.com/problems/the-skyline-problem/))
- **Topic(s):** Sweep Line, Heap (Priority Queue), Multiset, Divide and Conquer
- **Pattern:** P194 · Sweep Line, P110 · Top K Elements
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Convert intervals to (position, +/-1) events, sort and sweep. Decide tie order carefully.
- **What You Learn:** Events + heap
- **Complexity:** O(n log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a list of buildings where `buildings[i] = [left_i, right_i, height_i]`, return the skyline formed by these buildings collectively as a list of key points `[x, y]` (the left endpoint of each horizontal segment), sorted by `x`, with no consecutive key points having the same height `y`.

- **Input:** `vector<vector<int>>& buildings` (sorted by `left_i` non-decreasing)
- **Output:** `vector<vector<int>>` of key points `[x, y]`
- **Constraints:**
  - $1 \le \text{buildings.length} \le 10^4$
  - $0 \le \text{left}_i < \text{right}_i \le 2^{31} - 1$
  - $1 \le \text{height}_i \le 2^{31} - 1$
- **Key Observations:**
  - The skyline height can only change at `left_i` or `right_i` coordinates of buildings.
  - At any x-coordinate, the skyline height is the maximum height among all active buildings covering `x` (or `0` if none).

## D. Intuition
Use a **sweep line** from left to right. Each building `[L, R, H]` creates two events: entering at `L` with height `H`, and leaving at `R` with height `H`. If we encode entering as `(L, -H)` and leaving as `(R, +H)` and sort pairs lexicographically, all tie-breaking rules at the same x-coordinate are automatically handled:
1. Entering events (`-H < 0`) are processed before leaving events (`+H > 0`), preventing false drops to `0` when one building ends and another starts at the same `x`.
2. Taller entering buildings (`-H` more negative) are processed before shorter ones, so the key point is emitted once at the tallest height.
3. Shorter leaving buildings (`+H` smaller) are processed before taller ones, so a drop is emitted only when the tallest building leaves.

## E. Optimal Approach
1. Build `events` of size $2n$: `(left, -height)` and `(right, +height)`.
2. Sort `events` in ascending lexicographical order.
3. Maintain `std::multiset<int> activeHeights` seeded with `0` (ground level), and `prevMax = 0`.
4. Sweep through `(x, h)` in `events`:
   - If `h < 0`, insert `-h` into `activeHeights`.
   - Else, erase one instance of `h` via `activeHeights.erase(activeHeights.find(h))`.
   - Let `curMax = *activeHeights.rbegin()`. If `curMax != prevMax`, append `{x, curMax}` to `skyline` and set `prevMax = curMax`.
5. **Alternatives & Trade-offs:**
   - *Max-heap + lazy deletion hash map:* Same $O(n \log n)$ complexity, slightly faster constant factor in some cases, but `std::multiset` is much cleaner and less error-prone.
   - *Divide and Conquer (Merge Skylines):* Also $O(n \log n)$ time and $O(n)$ space.

## F. C++ Solution
Implemented using sweep line events and `std::multiset` in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X10_the_skyline_problem/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ — Sorting $2n$ events takes $O(n \log n)$, and each of the $2n$ `multiset` insertions/removals takes $O(\log n)$.
- **Auxiliary Space:** $O(n)$ — For `events` ($2n$) and `activeHeights` (at most $n + 1$ elements).
- **Total Space:** $O(n)$ including the output `skyline`.

## H. Dry Run
Buildings: `[[2,9,10], [3,7,15], [5,12,12]]`
Events sorted: `(2,-10), (3,-15), (5,-12), (7,15), (9,10), (12,12)`
- `(2,-10)`: active `{0,10}`, max `10 != 0` -> push `[2,10]`, `prevMax=10`
- `(3,-15)`: active `{0,10,15}`, max `15 != 10` -> push `[3,15]`, `prevMax=15`
- `(5,-12)`: active `{0,10,12,15}`, max `15 == 15` -> no push
- `(7,15)`: active `{0,10,12}`, max `12 != 15` -> push `[7,12]`, `prevMax=12`
- `(9,10)`: active `{0,12}`, max `12 == 12` -> no push
- `(12,12)`: active `{0}`, max `0 != 12` -> push `[12,0]`, `prevMax=0`
Result: `[[2,10], [3,15], [7,12], [12,0]]`.

## I. Edge Cases
- Adjacent buildings with same height `[[0,2,3], [2,5,3]]`: `(2,-3)` comes before `(2,3)`, so `activeHeights` stays `{0,3}` -> no false drop at `x=2`.
- Overlapping buildings starting at same `x`: `[[1,3,5], [1,4,10]]` -> `(1,-10)` processed before `(1,-5)`, only `[1,10]` emitted.
- Buildings ending at same `x`: shorter end processed first, only one drop emitted.
- Coordinates up to $2^{31}-1$: `int` holds them, and `-height` fits in signed 32-bit `int` since $1 \le H \le 2^{31}-1$ (`-2147483647 >= INT_MIN`).

## J. Correctness Explanation
By encoding start events as `-H` and end events as `+H`, the tie-breaking order at any coordinate `x` guarantees that after all events at `x` are processed—Wait: actually, at a single `x`, if multiple buildings start or end, emitting on the *first* tallest start and the *last* tallest end means `curMax` changes *at most once* per distinct `x`! Wait: what if a building of height 10 ends at `x` and a building of height 5 starts at `x`? `(x, -5)` is processed first (`curMax` stays `10`), then `(x, 10)` is processed (`curMax` drops from `10` to `5`), emitting `[x, 5]` once. Thus `curMax` transitions cleanly without duplicates or redundant horizontal segments.

## K. Additional Learning Information
- **Key Takeaway:** Negating heights for start events in a sweep line unifies x-sorting and all 3 tie-breaking rules into a single `std::sort`.
- **Pattern:** P194 · Sweep Line + P110 · Top K Elements.
- **Common Mistakes:**
  - Calling `multiset::erase(h)` instead of `multiset::erase(multiset.find(h))`, which removes *all* buildings of height `h`.
  - Wrong tie-breaking at equal `x` coordinates, producing duplicate `x` entries in the output.
- **Interview Tips:** Explicitly explain why `-H` for start and `+H` for end handles all three tie-breaking cases.
- **Related Concepts:** Interval Sweep Line, Meeting Rooms II, Rectangle Area II (LC 850).
