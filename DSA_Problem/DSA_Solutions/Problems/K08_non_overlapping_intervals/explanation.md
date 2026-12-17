# K08 · Non-overlapping Intervals

## A. Problem Information
- **ID:** K08 (Numeric ID: 214)
- **Title:** Non-overlapping Intervals
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/non-overlapping-intervals/
- **Topic(s):** Greedy, Array, Sorting
- **Pattern:** P120 · Interval Scheduling (Secondary: P128 · Exchange Argument)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Sort by END time; take each interval that starts after the last chosen end.
- **What You Learn (Hint/Learning):** Sort by end
- **Complexity:** `O(n log n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an array of intervals `intervals` where `intervals[i] = [start_i, end_i]`, return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.
- **Note:** Intervals that only touch at a point (e.g., `[1, 2]` and `[2, 3]`) are considered **non-overlapping**.
- **Constraints:**
  - `1 <= intervals.length <= 10^5`
  - `intervals[i].length == 2`
  - `-5 * 10^4 <= start_i < end_i <= 5 * 10^4`
- **Key Observations:**
  - Minimizing the number of intervals *removed* is equivalent to maximizing the number of non-overlapping intervals *kept*: `removed = n - maxKept`.
  - This is the classic **Activity Selection / Interval Scheduling** problem.

---

## D. Intuition
To fit as many non-overlapping intervals as possible into the timeline, we should always pick the interval that **finishes earliest**. Finishing earlier leaves the maximum possible room for all subsequent intervals. If we sorted by start time instead, a very long interval starting early could block many short intervals inside it.

---

## E. Optimal Approach
1. Sort `intervals` in ascending order of their end time `a[1] < b[1]`.
2. Greedily select the first interval: `kept = 1`, `prevEnd = intervals[0][1]`.
3. For each subsequent interval `i` from `1` to `n - 1`:
   - If `intervals[i][0] >= prevEnd` (does not overlap with the last kept interval):
     - Keep it: `++kept`, `prevEnd = intervals[i][1]`.
   - Otherwise, skip (remove) it.
4. Return `n - kept`.

**Alternatives & Trade-offs:**
- *Sort by start time + keep minimum end:* If overlapping, discard the one with the larger end time (`prevEnd = min(prevEnd, intervals[i][1])`). Same $O(n \log n)$ complexity, slightly less intuitive than sorting by end time directly.

---

## F. C++ Solution
Sorts intervals by end time using a lambda comparator and counts the maximum number of compatible intervals in a single pass.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K08_non_overlapping_intervals/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ — dominated by `std::sort` on `n` intervals; the linear scan takes $O(n)$.
- **Auxiliary Space Complexity:** $O(\log n)$ — recursion stack space used by `std::sort` (introsort).
- **Total Space Complexity:** $O(n)$ including input storage.

---

## H. Dry Run
Example: `intervals = [[1, 2], [2, 3], [3, 4], [1, 3]]`
1. Sort by end time: `[[1, 2], [2, 3], [1, 3], [3, 4]]`
2. `kept = 1`, `prevEnd = 2` (picked `[1, 2]`).
3. `i = 1` (`[2, 3]`): `2 >= 2` -> keep! `kept = 2`, `prevEnd = 3`.
4. `i = 2` (`[1, 3]`): `1 < 3` -> overlaps, skip.
5. `i = 3` (`[3, 4]`): `3 >= 3` -> keep! `kept = 3`, `prevEnd = 4`.
6. Return `4 - 3 = 1`.

---

## I. Edge Cases
- **Single interval (`n = 1`):** `kept = 1`, returns `0`.
- **Touching intervals:** `[[1, 2], [2, 3]]` -> `2 >= 2`, both kept, returns `0`.
- **All identical intervals:** `[[1, 2], [1, 2], [1, 2]]` -> `kept = 1`, returns `2`.
- **Negative coordinates:** Works identically since comparison `>=` and `<` are order-preserving.

---

## J. Correctness Explanation
**Exchange Argument:** Let $G = \{g_1, g_2, \dots, g_k\}$ be the intervals chosen by greedy (sorted by end time), and let $O = \{o_1, o_2, \dots, o_m\}$ be any optimal solution (also sorted by end time).
We can prove by induction that $\text{end}(g_i) \le \text{end}(o_i)$ for all $i \le k$:
- Base case ($i = 1$): $g_1$ has the smallest end time of all intervals, so $\text{end}(g_1) \le \text{end}(o_1)$.
- Inductive step: Since $\text{end}(g_{i-1}) \le \text{end}(o_{i-1}) \le \text{start}(o_i)$, interval $o_i$ is available when greedy chooses $g_i$. Because greedy picks the available interval with minimum end time, $\text{end}(g_i) \le \text{end}(o_i)$.
If $m > k$, then $o_{k+1}$ starts at or after $\text{end}(o_k) \ge \text{end}(g_k)$, contradicting that greedy stopped at $k$. Thus $k = m$.

---

## K. Additional Learning Information
- **Key Takeaway:** Maximize non-overlapping intervals by sorting by **end time**; minimize removals via `n - maxKept`.
- **Pattern:** P120 · Interval Scheduling, P128 · Exchange Argument.
- **Common Mistakes:**
  - Sorting by start time and greedily keeping the first one without updating `prevEnd` to `min`.
  - Using `>` instead of `>=` when checking `start >= prevEnd` (touching intervals don't overlap here).
- **Interview Tips:** Mention the Exchange Argument proof—it is the gold-standard justification for greedy interval scheduling.
- **Related Concepts:** Minimum Number of Arrows to Burst Balloons (K09), Meeting Rooms, Activity Selection.
