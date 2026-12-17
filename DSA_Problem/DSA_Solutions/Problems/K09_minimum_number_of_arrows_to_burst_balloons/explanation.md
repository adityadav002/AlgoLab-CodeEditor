# K09 · Minimum Number of Arrows to Burst Balloons

## A. Problem Information
- **ID:** K09 (Numeric ID: 215)
- **Title:** Minimum Number of Arrows to Burst Balloons
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/
- **Topic(s):** Greedy, Array, Sorting
- **Pattern:** P120 · Interval Scheduling
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Sort by END time; take each interval that starts after the last chosen end.
- **What You Learn (Hint/Learning):** Interval stabbing
- **Complexity:** `O(n log n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Balloons are represented as 2D intervals `points[i] = [x_start, x_end]`. An arrow shot vertically at coordinate `x` bursts all balloons where `x_start <= x <= x_end`.
- **Output:** Return the minimum number of arrows required to burst all balloons.
- **Constraints:**
  - `1 <= points.length <= 10^5`
  - `points[i].length == 2`
  - `-2^31 <= x_start < x_end <= 2^31 - 1`
- **Key Observations:**
  - Unlike K08 (Non-overlapping Intervals), touching intervals (e.g., `[1, 2]` and `[2, 3]`) **can** be burst by a single arrow at `x = 2`.
  - This is the **Interval Stabbing / Piercing** problem: find the minimum number of points that hit every interval.
  - Because coordinates span the full 32-bit signed integer range (`-2^31` to `2^31 - 1`), subtracting `a[1] - b[1]` in a comparator causes signed integer overflow! Always use `<`.

---

## D. Intuition
Consider the balloon that ends earliest (smallest `x_end`). Any arrow that bursts it must be shot at some `x <= x_end`. To maximize the number of *other* balloons burst by this same arrow, we should shoot as far right as possible while still hitting this first balloon—namely, at `x = x_end`. Every balloon starting at or before `x_end` is automatically burst. The first balloon with `x_start > x_end` cannot be hit by this arrow, so we need a new arrow at its `x_end`, and repeat.

---

## E. Optimal Approach
1. Sort `points` by `x_end` ascending (`a[1] < b[1]`).
2. Shoot the first arrow at `arrowPos = points[0][1]`, `arrows = 1`.
3. Iterate `i` from `1` to `n - 1`:
   - If `points[i][0] > arrowPos`:
     - Increment `arrows`.
     - Update `arrowPos = points[i][1]`.
4. Return `arrows`.

**Alternatives & Trade-offs:**
- *Sort by start time + track `minEnd`:* Maintain the intersection `[maxStart, minEnd]` of active balloons; when `points[i][0] > minEnd`, start a new arrow. Same $O(n \log n)$ time.

---

## F. C++ Solution
Sorts by `x_end` safely with `<` (avoiding `int` overflow) and greedily places arrows at the right endpoints of uncovered balloons.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K09_minimum_number_of_arrows_to_burst_balloons/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ — sorting `n` intervals takes $O(n \log n)$, followed by an $O(n)$ scan.
- **Auxiliary Space Complexity:** $O(\log n)$ — `std::sort` stack space.
- **Total Space Complexity:** $O(n)$ including input `points`.

---

## H. Dry Run
Example: `points = [[10, 16], [2, 8], [1, 6], [7, 12]]`
1. Sort by `x_end`: `[[1, 6], [2, 8], [7, 12], [10, 16]]`
2. `arrows = 1`, `arrowPos = 6`.
3. `i = 1` (`[2, 8]`): `2 <= 6` -> burst by arrow at `6`.
4. `i = 2` (`[7, 12]`): `7 > 6` -> new arrow! `arrows = 2`, `arrowPos = 12`.
5. `i = 3` (`[10, 16]`): `10 <= 12` -> burst by arrow at `12`.
6. Return `2`.

---

## I. Edge Cases
- **Extreme 32-bit values:** `[[-2147483646, -2147483645], [2147483646, 2147483647]]` -> `<` comparison avoids overflow; returns `2`.
- **Touching balloons:** `[[1, 2], [2, 3], [3, 4]]` -> `arrowPos = 2` bursts `[1, 2]` and `[2, 3]`, then `3 > 2` needs a second arrow at `4`. Returns `2`.
- **Single balloon (`n = 1`):** Returns `1`.

---

## J. Correctness Explanation
By LP duality (or direct induction), the minimum number of arrows equals the maximum number of pairwise disjoint intervals. Our greedy algorithm selects a set of pairwise disjoint intervals (each new arrow is placed at `x_end` of an interval starting strictly after the previous arrow's `x_end`, which is `>=` the previous interval's `x_end`), and every other interval overlaps at least one chosen `arrowPos`. Since we need at least 1 arrow per disjoint interval, the number of arrows is both a lower bound and achieved.

---

## K. Additional Learning Information
- **Key Takeaway:** Interval stabbing is solved by sorting by end time and shooting at `x_end`. Note the strict `>` vs `>=` difference compared to K08.
- **Pattern:** P120 · Interval Scheduling.
- **Common Mistakes:**
  - Using `a[1] - b[1]` in a comparator, which overflows when `a[1] = -2147483648` and `b[1] = 2147483647`.
  - Using `>=` instead of `>` for `points[i][0] > arrowPos` (touching boundaries share an arrow).
- **Interview Tips:** Highlight the integer overflow trap with `[-2^31, 2^31 - 1]`—interviewers love seeing defensive C++ comparator writing (`a[1] < b[1]`).
- **Related Concepts:** Non-overlapping Intervals (K08), Merge Intervals, Set Intersection Size At Least Two.
