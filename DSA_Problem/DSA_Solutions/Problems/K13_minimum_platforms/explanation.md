# K13 · Minimum Platforms

## A. Problem Information
- **ID:** K13 (Numeric ID: 219)
- **Title:** Minimum Platforms
- **Platform:** GfG
- **URL:** https://www.google.com/search?q=Minimum%20Platforms%20geeksforgeeks
- **Topic(s):** Greedy, Sorting, Two Pointers
- **Pattern:** P123 · Meeting Rooms / Min Platforms
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** Sort starts and ends separately and sweep, or use a heap of end times.
- **What You Learn (Hint/Learning):** Sweep two sorted arrays
- **Complexity:** `O(n log n)`
- **Link Note:** GfG: link is a search - open the GfG result
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given arrival times `arr[]` and departure times `dep[]` of `n` trains at a railway station on the same day, find the minimum number of platforms required so that no train has to wait.
- **Note:** If a train arrives at the exact same time another train departs (`arr[i] == dep[j]`), they **cannot** share the same platform (a separate platform is needed).
- **Constraints:**
  - `1 <= n <= 50000` (typical GfG constraints)
  - `0000 <= arr[i] <= dep[i] <= 2359`
- **Key Observations:**
  - We don't need to know *which* train leaves—only *how many* trains are currently at the station at any timestamp.
  - Thus, `arr` and `dep` can be sorted **independently**!

---

## D. Intuition
Imagine standing at the station with a counter `platforms = 0`. Every time a train arrives, `platforms` increases by `1`. Every time a train departs, `platforms` decreases by `1`. If we sort all arrival times and all departure times separately, we can merge-sweep through them in chronological order using two pointers `i` and `j`. Whenever `arr[i] <= dep[j]`, an arrival happens before (or at the same time as) the next departure, so we need another platform (`++platforms`). Otherwise, a train departs first (`--platforms`). The peak value of `platforms` is the answer.

---

## E. Optimal Approach
1. Sort `arr` and `dep` in ascending order.
2. Initialize `i = 0`, `j = 0`, `platforms = 0`, `maxPlatforms = 0`.
3. While `i < n`:
   - If `arr[i] <= dep[j]`:
     - `++platforms`, `maxPlatforms = max(maxPlatforms, platforms)`, `++i`.
   - Else (`arr[i] > dep[j]`):
     - `--platforms`, `++j`.
4. Return `maxPlatforms`.

**Alternatives & Trade-offs:**
- *Min-Heap of Departure Times:* Sort trains by arrival time and push `dep` into a min-heap; pop while `heap.top() < arr[i]`. Also $O(n \log n)$ time, but uses $O(n)$ extra space for the heap.
- *Difference Array (Timeline Sweep):* Since times are in `0..2359`, we can use a frequency/difference array of size `2362` for $O(n + 2400)$ time, though two-pointer sorting works for arbitrary integer ranges.

---

## F. C++ Solution
Sorts `arr` and `dep` independently and sweeps with two pointers using the `arr[i] <= dep[j]` tie-breaking rule. (Note: Older GfG versions used `int findPlatform(int arr[], int dep[], int n)`; modern GfG uses `vector<int>&`.)

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K13_minimum_platforms/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ — sorting `arr` and `dep` takes $O(n \log n)$, and the two-pointer sweep takes $O(n)$.
- **Auxiliary Space Complexity:** $O(\log n)$ — `std::sort` stack space (if sorting in place is allowed; $O(n)$ if input arrays must not be mutated).
- **Total Space Complexity:** $O(n)$ including input arrays.

---

## H. Dry Run
Example: `arr = [900, 940, 950, 1100, 1500, 1800]`, `dep = [910, 1200, 1120, 1130, 1900, 2000]`
1. Sorted `arr = [900, 940, 950, 1100, 1500, 1800]`
2. Sorted `dep = [910, 1120, 1130, 1200, 1900, 2000]`
3. `900 <= 910`: `plat = 1, max = 1, i = 1`
4. `940 > 910`: `plat = 0, j = 1`
5. `940 <= 1120`: `plat = 1, i = 2`
6. `950 <= 1120`: `plat = 2, max = 2, i = 3`
7. `1100 <= 1120`: `plat = 3, max = 3, i = 4`
8. `1500 > 1120`, `1500 > 1130`, `1500 > 1200`: `plat = 0, j = 4`
9. `1500 <= 1900`, `1800 <= 1900`: `plat = 2, i = 6` -> loop ends.
10. Return `3`.

---

## I. Edge Cases
- **Simultaneous arrival and departure (`arr[i] == dep[j]`):** Handled by `<=`, which increments `platforms` before decrementing, ensuring two trains at the same minute don't share a platform.
- **Single train (`n = 1`):** Returns `1`.
- **All trains disjoint:** `platforms` alternates `0 -> 1 -> 0 -> 1`, returns `1`.

---

## J. Correctness Explanation
At any time $t$, the number of trains at the station is $(\text{number of arrivals } \le t) - (\text{number of departures } < t)$. Because `arr` and `dep` are sorted and `arr[i] <= dep[j]` processes all arrivals at time $t$ before any departures at time $t$, `platforms` reaches the exact peak occupancy at every event timestamp.

---

## K. Additional Learning Information
- **Key Takeaway:** To find maximum overlap of intervals, decouple starts and ends, sort both, and sweep.
- **Pattern:** P123 · Meeting Rooms / Min Platforms.
- **Common Mistakes:**
  - Using `<` instead of `<=` in `arr[i] <= dep[j]` (on GfG Minimum Platforms, equal arrival and departure requires 2 platforms, unlike Meeting Rooms II where `start == end` can reuse a room).
  - Sorting `(arr[i], dep[i])` pairs together instead of sorting `arr` and `dep` independently.
- **Interview Tips:** Contrast `arr[i] <= dep[j]` (GFG Minimum Platforms) with `start >= end` (LeetCode Meeting Rooms II) to show careful attention to problem rules.
- **Related Concepts:** Meeting Rooms II, My Calendar II / III, Car Pooling.
