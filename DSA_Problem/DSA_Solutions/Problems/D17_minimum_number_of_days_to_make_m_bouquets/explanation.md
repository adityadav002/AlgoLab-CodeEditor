# D17 · Minimum Number of Days to Make m Bouquets

## A. Problem Information
- **ID:** D17
- **Title:** Minimum Number of Days to Make m Bouquets
- **Platform:** LeetCode (Problem 1482)
- **URL:** https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/
- **Topic(s):** Binary Search, Array
- **Pattern:** P43 · Binary Search on Answer
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Define a monotone feasible(x); search the answer range; set lo/hi from the data; check feasibility greedily.
- **What You Learn (Hint / Learning):** Bounds from the data
- **Complexity:** O(log R * check)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** You are given an integer array `bloomDay`, an integer `m`, and an integer `k`. You need to make `m` bouquets, each using `k` **adjacent** flowers from the garden. The $i$-th flower blooms on `bloomDay[i]`. Return the minimum number of days to wait to be able to make `m` bouquets, or `-1` if impossible.
- **Input / Output:**
  - Input: `vector<int>& bloomDay`, `int m`, `int k`.
  - Output: `int` — minimum days, or `-1`.
- **Constraints:**
  - $1 \le \text{bloomDay.length} \le 10^5$
  - $1 \le \text{bloomDay}[i] \le 10^9$
  - $1 \le m \le 10^6$, $1 \le k \le \text{bloomDay.length}$
- **Key Observations:**
  - Making `m` bouquets of `k` flowers requires at least `m * k` total flowers. If `1LL * m * k > bloomDay.size()`, it is impossible (`-1`).
  - Otherwise, it is always possible by `max(bloomDay)`.
  - If `m` bouquets can be made on day `D`, they can also be made on any day `D' > D`.

## D. Intuition
Wait time `D` is monotone: as `D` increases, more flowers bloom, never fewer. Therefore, the minimum feasible day lies in `[min(bloomDay), max(bloomDay)]`. For any candidate day `mid`, we scan `bloomDay` left-to-right, counting consecutive bloomed flowers (`bloomDay[i] <= mid`) and forming a bouquet greedily whenever the streak hits `k`.

## E. Optimal Approach
1. If `1LL * m * k > bloomDay.size()`, return `-1`.
2. Set `lo = min(bloomDay)`, `hi = max(bloomDay)` using `minmax_element`.
3. Define `canMake(day)`:
   - Maintain `bouquets = 0`, `adjacent = 0`.
   - For each `d` in `bloomDay`: if `d <= day`, increment `adjacent`; if `adjacent == k`, increment `bouquets` and reset `adjacent = 0`. Else reset `adjacent = 0`.
   - Return `bouquets >= m`.
4. Binary search `[lo, hi]` for the smallest `day` where `canMake(day)` is true.

**Alternatives / Trade-offs:**
- Sorting bloom days + Union-Find over adjacent bloomed flowers takes $O(n \log n)$ time and $O(n)$ extra space. Binary search on answer takes $O(n \log D)$ time with $O(1)$ auxiliary space.

## F. C++ Solution
The solution implements binary search on days in `Solution::minDays` using `<vector>` and `<algorithm>`.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D17_minimum_number_of_days_to_make_m_bouquets/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log D)$, where $n = \text{bloomDay.length}$ and $D = \max(\text{bloomDay}) - \min(\text{bloomDay}) \le 10^9$.
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(n)$ for the input array.

## H. Dry Run
Input: `bloomDay = [1, 10, 3, 10, 2]`, `m = 3`, `k = 1`
1. `3 * 1 <= 5` (possible). `lo = 1, hi = 10`.
2. `mid = 5`: bloomed at days $\le 5$ are `[1, _, 3, _, 2]` $\implies$ 3 bouquets $\ge 3 \implies$ `hi = 5`.
3. `mid = 3`: bloomed are `[1, _, 3, _, 2]` $\implies$ 3 bouquets $\ge 3 \implies$ `hi = 3`.
4. `mid = 2`: bloomed are `[1, _, _, _, 2]` $\implies$ 2 bouquets $< 3 \implies$ `lo = 3`.
5. `lo == hi == 3` $\implies$ return `3`.

## I. Edge Cases
- **`m * k > n`:** Can overflow 32-bit `int` since $m \le 10^6, k \le 10^5$ ($m \cdot k \le 10^{11}$). Using `1LL * m * k` avoids signed overflow.
- **All flowers bloom on the same day:** `lo == hi`, returns `lo` immediately.

## J. Correctness Explanation
In any maximal contiguous segment of `L` bloomed flowers, the maximum number of disjoint `k`-length subsegments is $\lfloor L / k \rfloor$, which is exactly what the greedy left-to-right counter achieves. Because `L` for every segment can only grow or merge as `day` increases, `canMake(day)` is monotonically non-decreasing, guaranteeing binary search finds the exact minimum day.

## K. Additional Learning Information
- **Key Takeaway:** Always check feasibility boundaries (`m * k > n`) with `long long` before binary searching, and tighten `[lo, hi]` directly from the input's min/max.
- **Pattern:** `P43 · Binary Search on Answer`.
- **Common Mistakes:** Computing `m * k` in 32-bit `int` (causes signed integer overflow UB when $m = 10^6, k = 10^5$).
- **Interview Tips:** Mentioning `minmax_element` for tight bounds and `1LL * m * k` for overflow prevention demonstrates production-grade C++ awareness.
- **Related Concepts:** Koko Eating Bananas (D15), Capacity To Ship Packages Within D Days (D16).
