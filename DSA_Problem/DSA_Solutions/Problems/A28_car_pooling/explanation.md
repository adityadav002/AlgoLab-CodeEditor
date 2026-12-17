# A28: Car Pooling

## A. Problem Information
- **ID:** A28
- **Title:** Car Pooling
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/car-pooling/
- **Topic(s):** Arrays and Hashing, Prefix Sum, Difference Array, Sweep Line
- **Pattern:** P05 · Difference Array (Secondary: P194 · Sweep Line)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Add `v` at `l` and subtract at `r+1` for each update; one prefix-sum pass at the end gives final values.
- **What You Learn (Hint / Learning):** Range updates, then scan
- **Complexity:** `O(n + updates)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
A car with `capacity` empty seats drives strictly east along a highway. Given `trips` where `trips[i] = [numPassengers, from, to]` indicates `numPassengers` must be picked up at `from` and dropped off at `to` (`0 <= from < to <= 1000`), return `true` if and only if it is possible to complete all trips without ever exceeding `capacity`.

- **Input:** `trips` (`1 <= trips.size() <= 1000`, `1 <= numPassengers <= 100`, `0 <= from < to <= 1000`), `int capacity` (`1 <= capacity <= 10^5`).
- **Output:** `bool` (`true` if feasible, `false` otherwise).
- **Key Observations:**
  - At location `to`, passengers get **off** before new passengers at `to` are counted against capacity—i.e., the occupancy interval for a trip is half-open `[from, to)`.
  - Therefore, in the difference array we add `numPassengers` at `from` and subtract `numPassengers` at `to` (not `to + 1`).

---

## D. Intuition
Track the net change in passenger count at every kilometer mark `0 .. maxStop`. A single left-to-right prefix-sum scan computes the exact number of passengers in the car at every location; if it ever exceeds `capacity`, return `false`.

---

## E. Optimal Approach
1. Find `maxStop = max(trip[2])` across all trips (at most `1000` per constraints).
2. Allocate `diff` of size `maxStop + 1` initialized to `0`.
3. For each trip `[passengers, from, to]`:
   - `diff[from] += passengers`
   - `diff[to] -= passengers`
4. Scan `stop = 0 .. maxStop`:
   - `currentPassengers += diff[stop]`
   - If `currentPassengers > capacity`, return `false`.
5. Return `true`.

**Trade-offs / Alternatives:**
- **Event sorting / Sweep line (`O(T log T)`):** Useful if coordinates `from, to` could be huge (e.g., up to $10^9$). Since `0 <= from < to <= 1000`, the difference array is faster ($O(T + M)$ where $M \le 1001$) and avoids sorting.

---

## F. C++ Solution
Builds a difference array sized to `maxStop + 1` and performs a single prefix-sum scan checking `currentPassengers > capacity`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A28_car_pooling/solution.cpp).

---

## G. Complexity Analysis
Let $T = \text{trips.size()}$ and $M = \max(\text{to}_i) \le 1000$.
- **Time Complexity:** $O(T + M)$ — one pass over `trips` and one pass over `0..M`.
- **Auxiliary Space Complexity:** $O(M)$ (which is $O(1)$ bounded by `1001` under problem constraints).
- **Total Space Complexity:** $O(T + M)$.

---

## H. Dry Run
Input: `trips = [[2, 1, 5], [3, 3, 7]]`, `capacity = 4`
1. `maxStop = 7`, `diff` of size 8 initialized to `0`.
2. `[2, 1, 5]`: `diff[1] += 2`, `diff[5] -= 2`.
3. `[3, 3, 7]`: `diff[3] += 3`, `diff[7] -= 3`.
   `diff = [0, 2, 0, 3, 0, -2, 0, -3]`.
4. Scan:
   - `stop = 0`: `cur = 0 <= 4`
   - `stop = 1`: `cur = 2 <= 4`
   - `stop = 2`: `cur = 2 <= 4`
   - `stop = 3`: `cur = 2 + 3 = 5 > 4` → return `false`!

---

## I. Edge Cases
- **Drop-off and pick-up at the same stop:** `[[2, 1, 5], [3, 5, 7]]`, `capacity = 3` → at `stop = 5`, `diff[5] = -2 + 3 = +1`, so `cur = 2 + 1 = 3 <= 3` → returns `true`.
- **Exceeded at `stop = 0`:** Handled because scan starts at `stop = 0`.
- **All trips fit exactly (`cur == capacity`):** `>` check allows exact capacity.

---

## J. Correctness Explanation
Each trip `[p, l, r]` occupies `p` seats on the half-open interval `[l, r)`. Adding `+p` at `l` and `-p` at `r` ensures that for any integer stop `x`, the prefix sum $\sum_{k=0}^{x} \text{diff}[k]$ includes `p` if and only if $l \le x < r$. Since `from` and `to` are integers, checking all integer stops `0..maxStop` checks the maximum occupancy over the entire route.

---

## K. Additional Learning Information
- **Key Takeaway:** Pay close attention to whether intervals are closed `[l, r]` (subtract at `r + 1`) or half-open `[l, r)` (subtract at `r`).
- **Pattern:** Difference Array / Sweep Line.
- **Common Mistakes:**
  - Subtracting at `to + 1` instead of `to`, which incorrectly keeps passengers in the car at their drop-off stop.
  - Using `>= capacity` instead of `> capacity`.
- **Interview Tips:** Mention that if coordinates were up to $10^9$ instead of $1000$, you would switch from a fixed difference array to sorting `(location, delta)` events or using an ordered `std::map<int, int>`.
- **Related Concepts:** `Corporate Flight Bookings`, `Meeting Rooms II`, `My Calendar II`.
