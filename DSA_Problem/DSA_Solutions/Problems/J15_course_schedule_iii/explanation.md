# J15 · Course Schedule III

## A. Problem Information
- **ID:** J15
- **Title:** Course Schedule III
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/course-schedule-iii/
- **Topic(s):** Heap / Priority Queue, Greedy, Sorting
- **Pattern:** P114 · Scheduling with a Heap (Secondary: P126 · Sorting-Based Greedy)
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Sort by start; min-heap of end times/deadlines; reuse or evict as needed.
- **What You Learn (Hint / Learning):** Evict the longest course
- **Complexity:** O(n log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given `courses` where `courses[i] = [duration_i, lastDay_i]`, each course takes `duration_i` continuous days and must finish on or before `lastDay_i`. Starting on day 1, you can take at most one course at a time. Return the maximum number of courses you can take.

- **Input:** `vector<vector<int>>& courses`.
- **Output:** `int` — maximum number of courses completable.
- **Constraints:**
  - `1 <= courses.length <= 10^4`
  - `1 <= duration_i, lastDay_i <= 10^4`
- **Key Observations:**
  - By Earliest Deadline First (EDF), if a set of courses is feasible, scheduling them in non-decreasing order of `lastDay` is always feasible.
  - If adding a course exceeds its `lastDay`, we don't have to give up immediately — we can swap it with a longer course we already took!

## D. Intuition
Process courses in increasing order of deadline (`lastDay`). Keep a running sum `totalTime` of the courses selected so far, and store their durations in a **max-heap**. If the current course `[dur, last]` fits (`totalTime + dur <= last`), take it. If it doesn't fit, check the longest course we've taken so far (`maxDurationHeap.top()`). If that course is longer than `dur`, evicting it and taking the current course keeps the **same count** of courses while strictly **reducing** `totalTime` (and since the current course's deadline `last` is $\ge$ all previous deadlines, the new schedule is guaranteed to fit!).

## E. Optimal Approach
1. Sort `courses` by `lastDay` (`courses[i][1]`) ascending.
2. Initialize `totalTime = 0` and a max-heap `maxDurationHeap`.
3. For each `[duration, lastDay]` in `courses`:
   - If `totalTime + duration <= lastDay`: add `duration` to `totalTime` and push `duration` into `maxDurationHeap`.
   - Else if `!maxDurationHeap.empty() && maxDurationHeap.top() > duration`:
     - Replace the longest course: `totalTime += duration - maxDurationHeap.top()`, pop `maxDurationHeap`, push `duration`.
4. Return `maxDurationHeap.size()`.

## F. C++ Solution
Sorts `courses` by `lastDay` ascending and uses a max-heap `std::priority_queue<int>` to greedily take or swap out the longest-duration course.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J15_course_schedule_iii/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ for sorting and at most $n$ heap pushes/pops.
- **Auxiliary Space Complexity:** $O(n)$ for the max-heap (plus $O(\log n)$ sort stack).
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input: `courses = [[100, 200], [200, 1300], [1000, 1250], [2000, 3200]]`
1. Sorted by `lastDay`: `[[100, 200], [1000, 1250], [200, 1300], [2000, 3200]]`.
2. `[100, 200]`: `0 + 100 <= 200` -> take. `totalTime = 100`, `heap = [100]`.
3. `[1000, 1250]`: `100 + 1000 <= 1250` -> take. `totalTime = 1100`, `heap = [1000, 100]`.
4. `[200, 1300]`: `1100 + 200 <= 1300` -> take. `totalTime = 1300`, `heap = [1000, 200, 100]`.
5. `[2000, 3200]`: `1300 + 2000 = 3300 > 3200`. `heap.top() = 1000 < 2000` -> cannot improve by swapping, skip.
Return `heap.size() = 3`.

## I. Edge Cases
- **Impossible single course (`duration > lastDay`):** `totalTime + duration > lastDay` and heap is empty, so it is skipped.
- **All courses impossible:** Heap stays empty, returns `0`.
- **Swapping a course makes room for future courses:** Even if `duration == maxDurationHeap.top()`, we don't swap because `totalTime` wouldn't decrease.

## J. Correctness Explanation
By sorting by `lastDay` ascending, when we consider `[duration, lastDay]`, we know `lastDay >= lastDay_j` for all previously selected courses `j`.
- If `totalTime + duration <= lastDay`, appending it is valid.
- If `totalTime + duration > lastDay` and `maxDurationHeap.top() > duration`, then `totalTime - maxDurationHeap.top() < totalTime <= prevLastDay <= lastDay`, and wait: since `duration < maxDurationHeap.top()`, `totalTime - maxDurationHeap.top() + duration < totalTime <= prevLastDay <= lastDay`! Thus the swapped schedule is guaranteed to finish before `lastDay`, maintains the same course count, and strictly minimizes `totalTime` for all subsequent courses.

## K. Additional Learning Information
- **Key Takeaway:** "Regretful greedy" (or greedy with undo via a max-heap) is a classic pattern when maximizing count subject to deadlines.
- **Pattern:** P114 · Scheduling with a Heap / P126 · Sorting-Based Greedy.
- **Common Mistakes:**
  - Sorting by `duration` or `lastDay - duration` instead of `lastDay` (counterexample: `[5, 5]` and `[2, 100]` vs `[2, 5]` and `[5, 6]`).
  - Forgetting to check `totalTime + duration <= lastDay` after a swap — no check is needed because `duration < maxDurationHeap.top()` and `totalTime <= prevLastDay <= lastDay` already guarantees it fits!
- **Interview Tips:** Contrast this with standard interval scheduling (where start times are fixed); here start times are flexible, which is why EDF + max-heap eviction works.
- **Related Concepts:** Moore's Algorithm (scheduling jobs to minimize number of late jobs), IPO (J14).
