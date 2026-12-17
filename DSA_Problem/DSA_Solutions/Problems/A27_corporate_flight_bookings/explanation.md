# A27: Corporate Flight Bookings

## A. Problem Information
- **ID:** A27
- **Title:** Corporate Flight Bookings
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/corporate-flight-bookings/
- **Topic(s):** Arrays and Hashing, Prefix Sum, Difference Array
- **Pattern:** P05 · Difference Array
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Add `v` at `l` and subtract at `r+1` for each update; one prefix-sum pass at the end gives final values.
- **What You Learn (Hint / Learning):** Difference array
- **Complexity:** `O(n + updates)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
There are `n` flights labeled `1` to `n`. You are given `bookings`, where `bookings[i] = [first_i, last_i, seats_i]` means `seats_i` seats were reserved on every flight in the inclusive range `[first_i, last_i]`. Return an array `answer` of length `n` where `answer[i]` is the total seats reserved on flight `i + 1`.

- **Input:** `bookings` (`1 <= bookings.size() <= 2 * 10^4`, `1 <= first_i <= last_i <= n`, `1 <= seats_i <= 10^4`), `int n` (`1 <= n <= 2 * 10^4`)
- **Output:** `vector<int>` of size `n`.
- **Key Observations:**
  - Directly looping from `first_i` to `last_i` for each booking takes $O(n \cdot \text{bookings})$ time ($\approx 4 \times 10^8$ operations), which is too slow.
  - All range updates happen *before* any reads, making a **difference array** ideal.
  - Max possible seats per flight is $2 \cdot 10^4 \times 10^4 = 2 \cdot 10^8$, which fits comfortably in a signed 32-bit `int`.

---

## D. Intuition
Instead of adding `seats` to every flight in `[l, r]`, record only the *change* in seat count: `+seats` when entering the range at `l`, and `-seats` right after leaving the range at `r + 1`. Taking a running prefix sum across `1..n` propagates `+seats` through `[l, r]` and cancels it out starting at `r + 1`.

---

## E. Optimal Approach
1. Create a 0-indexed difference array `diff` of size `n + 1` initialized to `0`.
2. For each `[first, last, seats]` in `bookings`:
   - `diff[first - 1] += seats` (flight `first` is at 0-based index `first - 1`).
   - `diff[last] -= seats` (the flight after `last` is at 0-based index `last`).
3. Maintain `running = 0`. For `i = 0 .. n - 1`:
   - `running += diff[i]`
   - `answer[i] = running`
4. Return `answer`.

**Trade-offs / Alternatives:**
- **Segment tree / Fenwick tree:** Supports interleaved updates and queries in $O(\log n)$, but is overkill here since all updates precede all queries.

---

## F. C++ Solution
Uses a size `n + 1` difference array `diff` and a single prefix-sum pass to compute `answer`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A27_corporate_flight_bookings/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n + m)$ where $m = \text{bookings.size()}$. Each booking does $O(1)$ work, and the final prefix-sum pass takes $O(n)$.
- **Auxiliary Space Complexity:** $O(n)$ for `diff` (can even be $O(1)$ extra beyond `answer` if `diff` is accumulated directly inside `answer` with a bounds check `if (last < n)`).
- **Total Space Complexity:** $O(n)$.

---

## H. Dry Run
Input: `bookings = [[1, 2, 10], [2, 3, 20], [2, 5, 25]]`, `n = 5`
1. Initialize `diff = [0, 0, 0, 0, 0, 0]` (size 6).
2. Process `[1, 2, 10]`: `diff[0] += 10`, `diff[2] -= 10` → `[10, 0, -10, 0, 0, 0]`.
3. Process `[2, 3, 20]`: `diff[1] += 20`, `diff[3] -= 20` → `[10, 20, -10, -20, 0, 0]`.
4. Process `[2, 5, 25]`: `diff[1] += 25`, `diff[5] -= 25` → `[10, 45, -10, -20, 0, -25]`.
5. Prefix sum over `i = 0..4`:
   - `i = 0`: `10`
   - `i = 1`: `10 + 45 = 55`
   - `i = 2`: `55 - 10 = 45`
   - `i = 3`: `45 - 20 = 25`
   - `i = 4`: `25 + 0 = 25`
Result: `[10, 55, 45, 25, 25]`.

---

## I. Edge Cases
- **Single flight (`n = 1`):** `first = 1, last = 1` → `diff[0] += seats`, `diff[1] -= seats` (valid since `diff` has size `n + 1 = 2`).
- **Booking ends at `n` (`last == n`):** `diff[n]` is in bounds because `diff.size() == n + 1`.
- **Single-flight booking (`first == last`):** Adds at `first - 1` and subtracts at `first`, affecting only index `first - 1`.

---

## J. Correctness Explanation
By linearity of prefix sums, the contribution of a single booking `(l, r, v)` to `answer[i]` (0-indexed `l = first - 1, r = last - 1`) is:
$$\sum_{k=0}^{i} \delta_k = \begin{cases} 0 & \text{if } i < l \\ v & \text{if } l \le i \le r \\ v - v = 0 & \text{if } i > r \end{cases}$$
Summing over all bookings gives the exact total seats on each flight `i + 1`.

---

## K. Additional Learning Information
- **Key Takeaway:** Whenever you have many offline range-add updates `[l, r] += v` followed by reading the whole array, use a difference array.
- **Pattern:** Difference Array.
- **Common Mistakes:**
  - Off-by-one error between 1-indexed flight numbers and 0-indexed array (`first - 1` vs `last`).
  - Allocating `diff` of size `n` instead of `n + 1`, causing out-of-bounds write at `diff[n]` when `last == n`.
- **Interview Tips:** Note that you can also reuse the `answer` vector itself as `diff` (checking `if (last < n) answer[last] -= seats;`) to achieve $O(1)$ auxiliary space.
- **Related Concepts:** `Range Addition`, `Car Pooling`, `Minimum Number of K Consecutive Bit Flips`.
