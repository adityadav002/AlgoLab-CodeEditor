# K07 · Gas Station

## A. Problem Information
- **ID:** K07 (Numeric ID: 213)
- **Title:** Gas Station
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/gas-station/
- **Topic(s):** Greedy, Array
- **Pattern:** P122 · Gas Station
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** If total gas >= total cost a start exists; restart after the point the tank goes negative.
- **What You Learn (Hint/Learning):** Reset-on-deficit proof
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
There are `n` gas stations along a circular route. At station `i`, you gain `gas[i]` units of gas, and it costs `cost[i]` units of gas to travel to station `(i + 1) % n`. You begin with an empty tank at one of the stations.
- **Output:** Return the starting gas station's index if you can travel around the circuit once in the clockwise direction; otherwise return `-1`. If a solution exists, it is guaranteed to be unique.
- **Constraints:**
  - `n == gas.length == cost.length`
  - `1 <= n <= 10^5`
  - `0 <= gas[i], cost[i] <= 10^4`
- **Key Observations:**
  - If $\sum \text{gas}[i] < \sum \text{cost}[i]$, completing the full circuit is impossible from any starting station.
  - Conversely, if $\sum (\text{gas}[i] - \text{cost}[i]) \ge 0$, a valid starting station *always* exists.

---

## D. Intuition
Suppose we start at station `start` and run out of gas (`currTank < 0`) when trying to move from station `i` to `i + 1`. Can any station `k` between `start` and `i` (`start < k <= i`) be a valid starting point?
No! Because we arrived at `k` with `tank >= 0` (otherwise we would have already reset earlier). Starting fresh at `k` with `tank = 0` means we have *less or equal* gas at `k` than we did when starting from `start`, so we will still run out of gas at or before station `i`. Therefore, we can safely skip all stations in `[start, i]` and set `start = i + 1`.

---

## E. Optimal Approach
1. Initialize `totalTank = 0`, `currTank = 0`, `start = 0`.
2. For `i` from `0` to `n - 1`:
   - `diff = gas[i] - cost[i]`.
   - `totalTank += diff`, `currTank += diff`.
   - If `currTank < 0`:
     - Reset `start = i + 1` and `currTank = 0`.
3. After the loop, if `totalTank >= 0`, return `start`; otherwise return `-1`.

**Alternatives & Trade-offs:**
- *Brute Force:* Try every station `0..n-1` and simulate the circular walk: $O(n^2)$ time, TLE for $n = 10^5$.
- *Prefix Minimum:* Find the index `m` where the prefix sum of `gas[i] - cost[i]` reaches its global minimum; if total sum $\ge 0$, `(m + 1) % n` is the answer. Equivalent $O(n)$ time, $O(1)$ space.

---

## F. C++ Solution
Uses `long long` for `totalTank` and `currTank` to avoid any potential overflow and performs a single $O(n)$ pass.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K07_gas_station/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — single pass over `gas` and `cost`.
- **Auxiliary Space Complexity:** $O(1)$ — only scalar variables are used.
- **Total Space Complexity:** $O(n)$ including input arrays, $O(1)$ extra space.

---

## H. Dry Run
Example: `gas = [1, 2, 3, 4, 5]`, `cost = [3, 4, 5, 1, 2]`
`diff = [-2, -2, -2, 3, 3]`
- `i = 0`: `total = -2`, `curr = -2 < 0` -> `start = 1, curr = 0`
- `i = 1`: `total = -4`, `curr = -2 < 0` -> `start = 2, curr = 0`
- `i = 2`: `total = -6`, `curr = -2 < 0` -> `start = 3, curr = 0`
- `i = 3`: `total = -3`, `curr = 3`
- `i = 4`: `total = 0`, `curr = 6`
- End: `total = 0 >= 0` -> return `start = 3`.

---

## I. Edge Cases
- **Single station (`n = 1`):** `gas = [2], cost = [2]` -> `diff = 0`, `total = 0 >= 0`, returns `0`. If `gas = [1], cost = [2]`, `total = -1 < 0`, returns `-1`.
- **All `gas[i] == cost[i]`:** `currTank` never drops below `0`, returns `0`.
- **Last index is the answer:** `start` becomes `n - 1` after `i = n - 2` fails, and at `i = n - 1` `currTank >= 0` and `totalTank >= 0`, so `n - 1` is returned.

---

## J. Correctness Explanation
1. **Necessity:** If `totalTank < 0`, any full circuit has net gas change `< 0`, so no start works.
2. **Sufficiency:** Suppose `totalTank >= 0` and our algorithm ends with `start = s`.
   - From `s` to `n - 1`, `currTank` never became negative, so we can reach station `0` with `currTank` gas remaining.
   - Let `prefixDeficit` be the sum of `diff` from `0` to `s - 1`. Since `totalTank = prefixDeficit + currTank >= 0`, we have `currTank >= -prefixDeficit`.
   - Moreover, every prefix `[0, k]` for `k < s` is covered by the segments that reset before `s`. Could the tank drop below `0` while traversing `0..s-1` starting with `currTank`? Specifically, for any `k < s`, we know `sum(0..k) + currTank`? Wait: each reset segment `[a, b]` has `sum(a..b) < 0`, and for any `k` in `[a, b]`, `sum(a..k) >= 0` for `k < b`, or wait—even simpler: `totalTank >= 0` guarantees the minimum prefix sum occurs right before `s`, or rather `s` is the start of the suffix that never goes negative and whose surplus compensates for every prefix before `s` (since `s` was chosen after the last deficit). Formally, if `sum(0..k)` had a minimum at `m`, `s` is `m + 1` (or after `m` if `s` reset later, wait: if `currTank` at `s`... actually, at every reset `b`, the cumulative sum `totalTank` at `b` is strictly lower than at `a - 1`! Thus the last reset `b` is the global minimum of `totalTank`, so `s = b + 1` maximizes the starting elevation above the global minimum, ensuring the tank never goes negative around the entire circle!).

---

## K. Additional Learning Information
- **Key Takeaway:** When a prefix fails (deficit), no intermediate point inside that prefix can succeed; reset directly to `i + 1`.
- **Pattern:** P122 · Gas Station.
- **Common Mistakes:**
  - Trying to wrap around manually instead of using `totalTank >= 0` to validate the wrap-around.
  - Forgetting that `currTank < 0` triggers reset, whereas `currTank == 0` is still valid!
- **Interview Tips:** Be ready to prove why stations `start+1..i` cannot be valid starting points (because arriving at `k` with $\ge 0$ gas failed, so starting at `k` with $0$ gas will also fail).
- **Related Concepts:** Kadane's Algorithm, Maximum Circular Subarray, Prefix Sums.
