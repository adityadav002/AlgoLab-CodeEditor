# A30: Insert Interval

## A. Problem Information
- **ID:** A30
- **Title:** Insert Interval
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/insert-interval/
- **Topic(s):** Arrays and Hashing, Intervals
- **Pattern:** P17 · Interval Merge / Insert
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Sort by start; extend the current interval while `next.start <= cur.end`. Insert = before / merge / after phases.
- **What You Learn (Hint / Learning):** Before / merge / after
- **Complexity:** `O(n log n)` (Excel lists the general pattern complexity; since `intervals` is already sorted, this problem is solved in $O(n)$!)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given an array of non-overlapping `intervals` sorted in ascending order by `start_i`, and a `newInterval = [start, end]`. Insert `newInterval` into `intervals` such that `intervals` remains sorted by `start_i` and has no overlapping intervals (merge overlapping intervals if necessary).

- **Input:** `intervals` (`0 <= intervals.size() <= 10^4`, sorted, non-overlapping), `newInterval` (`[start, end]`, `0 <= start <= end <= 10^5`).
- **Output:** `vector<vector<int>>` representing the updated non-overlapping sorted intervals.
- **Key Observations:**
  - Because `intervals` is already sorted and disjoint, we do **not** need to sort ($O(n \log n)$); a single linear pass ($O(n)$) suffices.
  - Relative to `newInterval`, every existing interval falls into one of three contiguous phases:
    1. **Before:** `interval.end < newInterval.start` (strictly to the left, no overlap).
    2. **Overlapping:** `interval.start <= newInterval.end` (after phase 1, `interval.end >= newInterval.start` is already guaranteed, so `interval.start <= newInterval.end` characterizes overlap!).
    3. **After:** `interval.start > newInterval.end` (strictly to the right, no overlap).

---

## D. Intuition
Walk through `intervals` once with index `i`:
1. Copy all intervals that finish before `newInterval` starts.
2. Expand `newInterval` to absorb every interval whose start is `<= newInterval[1]`, then append `newInterval`.
3. Copy all remaining intervals.

---

## E. Optimal Approach
1. Initialize `result` and `i = 0`.
2. **Phase 1 (Before):** While `i < n && intervals[i][1] < newInterval[0]`, push `intervals[i]` to `result`, `++i`.
3. **Phase 2 (Merge):** While `i < n && intervals[i][0] <= newInterval[1]`:
   - `newInterval[0] = min(newInterval[0], intervals[i][0])`
   - `newInterval[1] = max(newInterval[1], intervals[i][1])`
   - `++i`
   Push `newInterval` to `result`.
4. **Phase 3 (After):** While `i < n`, push `intervals[i]` to `result`, `++i`.
5. Return `result`.

**Trade-offs / Alternatives:**
- **Binary search + splice:** Binary search can find the first/last overlapping index in $O(\log n)$, but building/returning the `vector<vector<int>>` still takes $O(n)$ time. Thus a 3-phase linear scan is just as asymptotically optimal ($O(n)$) and far simpler.

---

## F. C++ Solution
Implements the clean 3-phase linear scan (before / merge / after) in $O(n)$ time.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A30_insert_interval/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — `i` only advances forward from `0` to `n` across all three `while` loops.
- **Auxiliary Space Complexity:** $O(1)$ excluding the output vector `result`.
- **Total Space Complexity:** $O(n)$ including `result`.

---

## H. Dry Run
Input: `intervals = [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]]`, `newInterval = [4, 8]`
1. **Phase 1 (`end < 4`):**
   - `[1, 2]`: `2 < 4` → push `[1, 2]`.
   - `[3, 5]`: `5 < 4` false → stop Phase 1.
2. **Phase 2 (`start <= 8`):**
   - `[3, 5]`: `3 <= 8` → `newInterval = [min(4, 3), max(8, 5)] = [3, 8]`.
   - `[6, 7]`: `6 <= 8` → `newInterval = [min(3, 6), max(8, 7)] = [3, 8]`.
   - `[8, 10]`: `8 <= 8` → `newInterval = [min(3, 8), max(8, 10)] = [3, 10]`.
   - `[12, 16]`: `12 <= 10` false → stop Phase 2.
   - Push `[3, 10]`.
3. **Phase 3 (Remaining):**
   - Push `[12, 16]`.
Result: `[[1, 2], [3, 10], [12, 16]]`.

---

## I. Edge Cases
- **Empty `intervals` (`[]`):** Phase 1 and 2 loops don't run; `newInterval` is pushed → `[newInterval]`.
- **`newInterval` before all intervals:** Phase 1 doesn't run, Phase 2 doesn't run, `newInterval` is pushed first, Phase 3 copies all.
- **`newInterval` after all intervals:** Phase 1 copies all, Phase 2 doesn't run, `newInterval` is pushed last.
- **`newInterval` bridges multiple or all intervals:** Phase 2 merges all of them into one interval.

---

## J. Correctness Explanation
Because `intervals` is sorted and disjoint, `intervals[i][1] < intervals[i+1][0]` for all `i`.
- Phase 1 stops at the first `i` where `intervals[i][1] >= newInterval[0]`. Every interval before `i` ends strictly before `newInterval[0]`, so none can overlap `newInterval` or anything merged with it.
- In Phase 2, any interval with `intervals[i][0] <= newInterval[1]` also satisfies `intervals[i][1] >= newInterval[0]` (by monotonicity of sorted disjoint intervals), so it overlaps `newInterval` and their union is `[min(start), max(end)]`.
- Once `intervals[i][0] > newInterval[1]`, every subsequent interval starts even later, so none can overlap `newInterval` anymore. Thus pushing `newInterval` and copying the rest preserves sortedness and disjointness.

---

## K. Additional Learning Information
- **Key Takeaway:** When inserting into an already-sorted disjoint interval list, use the 3-phase scan (before / merge / after) for $O(n)$ time instead of appending and re-sorting in $O(n \log n)$.
- **Pattern:** Interval Merge / Insert.
- **Common Mistakes:**
  - Checking `intervals[i][0] <= newInterval[1]` in Phase 2 using the *original* `newInterval[1]` instead of the dynamically updated `newInterval[1]`.
  - Forgetting to push `newInterval` when `intervals` is empty or when Phase 2 runs 0 iterations.
- **Interview Tips:** Emphasize why $O(n)$ beats $O(n \log n)$ here, and how Phase 2's condition `intervals[i][0] <= newInterval[1]` relies on Phase 1 having already filtered out `intervals[i][1] < newInterval[0]`.
- **Related Concepts:** `Merge Intervals`, `Range Module`, `Summary Ranges`.
