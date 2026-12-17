# D16 · Capacity To Ship Packages Within D Days

## A. Problem Information
- **ID:** D16
- **Title:** Capacity To Ship Packages Within D Days
- **Platform:** LeetCode (Problem 1011)
- **URL:** https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/
- **Topic(s):** Binary Search, Array, Greedy
- **Pattern:** P43 · Binary Search on Answer
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Define a monotone feasible(x); search the answer range; set lo/hi from the data; check feasibility greedily.
- **What You Learn (Hint / Learning):** Greedy check + search
- **Complexity:** O(log R * check)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** A conveyor belt has packages where the $i$-th package has weight `weights[i]`. Packages must be shipped in order within `days` days. Each day, we load packages onto the ship up to its maximum weight capacity. Return the least weight capacity of the ship that will result in all packages being shipped within `days` days.
- **Input / Output:**
  - Input: `vector<int>& weights`, `int days`.
  - Output: `int` — minimum ship capacity.
- **Constraints:**
  - $1 \le \text{days} \le \text{weights.length} \le 5 \cdot 10^4$
  - $1 \le \text{weights}[i] \le 500$
- **Key Observations:**
  - Every package must fit on the ship, so `capacity >= max(weights)`.
  - If `capacity == sum(weights)`, all packages ship in 1 day.
  - For a fixed `capacity`, loading as many consecutive packages as possible each day is greedily optimal (minimizes total days needed).

## D. Intuition
If a ship of capacity `C` can ship all packages within `days`, any larger capacity `C' > C` can also do so. Thus, feasibility is monotone in `C`. We can binary search `[max(weights), sum(weights)]` and use a linear greedy simulation to check if a candidate capacity `mid` requires $\le \text{days}$.

## E. Optimal Approach
1. Set `lo = *max_element(weights)` and `hi = accumulate(weights)`.
2. Define `canShip(capacity)`:
   - Start with `neededDays = 1`, `currentLoad = 0`.
   - For each `w` in `weights`: if `currentLoad + w > capacity`, start a new day (`++neededDays`, `currentLoad = w`); otherwise add `w` to `currentLoad`.
   - Return `neededDays <= days`.
3. Binary search while `lo < hi`: if `canShip(mid)`, set `hi = mid`; else `lo = mid + 1`.
4. Return `lo`.

**Alternatives / Trade-offs:**
- DP over `(days, index)` takes $O(\text{days} \cdot n^2)$, which is far slower than $O(n \log(\text{sum}))$.

## F. C++ Solution
The solution implements binary search on capacity with a greedy feasibility check in `Solution::shipWithinDays` using `<vector>`, `<algorithm>`, and `<numeric>`.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D16_capacity_to_ship_packages_within_d_days/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log S)$, where $n = \text{weights.length}$ and $S = \sum \text{weights} - \max(\text{weights}) \le 2.5 \cdot 10^7$.
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(n)$ for the input array.

## H. Dry Run
Input: `weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]`, `days = 5`
- `lo = 10`, `hi = 55`.
- `mid = 32`: days needed = `[1..7](28), [8,9](17), [10](10)` = 3 $\le 5 \implies$ `hi = 32`.
- `mid = 21`: days needed = `[1..6](21), [7,8](15), [9](9), [10](10)` = 4 $\le 5 \implies$ `hi = 21`.
- `mid = 15`: days needed = `[1..5](15), [6,7](13), [8](8), [9](9), [10](10)` = 5 $\le 5 \implies$ `hi = 15`.
- Testing `14`: `[1..4](10), [5,6](11), [7](7), [8](8), [9](9), [10](10)` = 6 $> 5$.
- Converges to `lo == hi == 15`.

## I. Edge Cases
- **`days == 1`:** Returns `sum(weights)`.
- **`days == weights.length`:** Returns `max(weights)`.
- **All weights equal:** Works seamlessly without special cases.

## J. Correctness Explanation
By an exchange argument, packing each day as full as possible without exceeding `capacity` never increases the number of days compared to leaving space unused on an earlier day. Since `neededDays(C)` is non-increasing in `C` and `lo = max(weights)` guarantees every single package fits, binary search finds the exact minimum feasible capacity.

## K. Additional Learning Information
- **Key Takeaway:** Partitioning a contiguous array into at most `D` subarrays while minimizing the maximum subarray sum is identical to Split Array Largest Sum (D19).
- **Pattern:** `P43 · Binary Search on Answer`.
- **Common Mistakes:** Initializing `lo = 1` instead of `max(weights)` — if `capacity < w`, the greedy check breaks.
- **Interview Tips:** Mention that this is structurally the exact same problem as Split Array Largest Sum (D19).
- **Related Concepts:** Split Array Largest Sum (D19), Painter's Partition Problem.
