# A29: Merge Intervals

## A. Problem Information
- **ID:** A29
- **Title:** Merge Intervals
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/merge-intervals/
- **Topic(s):** Arrays and Hashing, Sorting, Intervals
- **Pattern:** P17 · Interval Merge / Insert (Secondary: P07 · Sorting-Based Patterns)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Sort by start; extend the current interval while `next.start <= cur.end`. Insert = before / merge / after phases.
- **What You Learn (Hint / Learning):** Sort by start, extend
- **Complexity:** `O(n log n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals and return an array of the non-overlapping intervals that cover all the intervals in the input.

- **Input:** `vector<vector<int>>& intervals` (`1 <= intervals.size() <= 10^4`, `0 <= start_i <= end_i <= 10^4`)
- **Output:** `vector<vector<int>>` of merged, disjoint intervals.
- **Key Observations:**
  - Intervals in the input are **not** guaranteed to be sorted.
  - Once sorted by `start_i` ascending, any intervals that overlap with the current active interval must appear consecutively.
  - Two intervals `[s1, e1]` and `[s2, e2]` with `s1 <= s2` overlap if and only if `s2 <= e1`.

---

## D. Intuition
Sorting intervals by their start time aligns all potentially overlapping intervals next to each other. We maintain the rightmost merged interval in `merged.back()`. For each subsequent interval, either it starts before or at `merged.back()[1]` (so we extend `merged.back()[1] = max(merged.back()[1], interval[1])`), or it starts strictly after `merged.back()[1]` (so no future interval can overlap `merged.back()`, and we start a new interval).

---

## E. Optimal Approach
1. Sort `intervals` lexicographically (by `start`, then `end`).
2. Initialize `merged` with `intervals[0]`.
3. For `i = 1 .. n - 1`:
   - If `intervals[i][0] <= merged.back()[1]`:
     `merged.back()[1] = max(merged.back()[1], intervals[i][1])`.
   - Else:
     `merged.push_back(intervals[i])`.
4. Return `merged`.

**Trade-offs / Alternatives:**
- **Connected components graph:** $O(n^2)$ time and space — strictly worse.
- **Bucket / coordinate array (since `start, end <= 10^4`):** Possible in $O(n + M)$, but sorting is general for any coordinate range and $O(n \log n)$ is optimal in the comparison model.

---

## F. C++ Solution
Sorts `intervals` by start time and merges overlapping intervals in a single linear scan.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A29_merge_intervals/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ dominated by sorting `intervals`; the merge scan is $O(n)$.
- **Auxiliary Space Complexity:** $O(\log n)$ for `std::sort` stack space (excluding the output vector `merged`).
- **Total Space Complexity:** $O(n)$ including the output vector.

---

## H. Dry Run
Input: `intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]`
1. Already sorted by start.
2. `merged = [[1, 3]]`.
3. `i = 1` (`[2, 6]`): `2 <= 3` → extend `merged.back()[1] = max(3, 6) = 6` → `[[1, 6]]`.
4. `i = 2` (`[8, 10]`): `8 > 6` → push `[8, 10]` → `[[1, 6], [8, 10]]`.
5. `i = 3` (`[15, 18]`): `15 > 10` → push `[15, 18]` → `[[1, 6], [8, 10], [15, 18]]`.

---

## I. Edge Cases
- **Single interval:** `[[1, 4]]` → returns `[[1, 4]]`.
- **Touching endpoints:** `[[1, 4], [4, 5]]` → `4 <= 4` is true, so they merge into `[[1, 5]]`.
- **Nested interval:** `[[1, 10], [2, 5]]` → `max(10, 5) = 10` preserves the larger end `10`, giving `[[1, 10]]`.
- **Unsorted input:** `[[4, 5], [1, 4]]` → sorting puts `[1, 4]` first, then merges into `[[1, 5]]`.

---

## J. Correctness Explanation
**Invariant:** After processing `intervals[0..i]`, `merged` is the exact sorted list of disjoint merged intervals covering `intervals[0..i]`.
- Because `intervals` is sorted by `start`, for every `j > i`, `intervals[j][0] >= intervals[i][0]`.
- If `intervals[i][0] > merged.back()[1]`, then `intervals[j][0] > merged.back()[1]` for all `j >= i` as well, so no later interval can ever overlap `merged.back()` or any earlier interval in `merged`.
- If `intervals[i][0] <= merged.back()[1]`, `intervals[i]` overlaps `merged.back()`, and their union is `[merged.back()[0], max(merged.back()[1], intervals[i][1])]`.

---

## K. Additional Learning Information
- **Key Takeaway:** Sorting intervals by start time reduces overlap detection to checking only `next.start <= cur.end`.
- **Pattern:** Interval Merge / Insert.
- **Common Mistakes:**
  - Setting `merged.back()[1] = intervals[i][1]` instead of `max(merged.back()[1], intervals[i][1])` (breaks nested intervals like `[1, 10]` followed by `[2, 5]`).
  - Using `<` instead of `<=` when checking overlap (fails on touching intervals like `[1, 4]` and `[4, 5]`).
- **Interview Tips:** Mention what changes if intervals are open `(s, e)` vs closed `[s, e]` (`<` vs `<=`).
- **Related Concepts:** `Insert Interval`, `Non-overlapping Intervals`, `Minimum Number of Arrows to Burst Balloons`.
