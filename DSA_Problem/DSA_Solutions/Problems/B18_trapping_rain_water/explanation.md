# B18 · Trapping Rain Water

## A. Problem Information
- **ID:** B18
- **Title:** Trapping Rain Water
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/trapping-rain-water/
- **Topic(s):** Two Pointers, Dynamic Programming (Prefix/Suffix), Monotonic Stack
- **Pattern:** P20 · Opposite-Direction Two Pointers (Secondary: P16 · Prefix/Suffix Two-Pass; P70 · Monotonic Stack)
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Pointers at both ends of sorted/symmetric data; move the one that can only improve the answer, and be able to justify why.
- **What You Learn (Hint / Learning):** Three solutions, one problem
- **Complexity:** O(n), O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given `n` non-negative integers representing an elevation map where the width of each bar is `1`, compute how much water it can trap after raining.
- **Input / Output:**
  - Input: `vector<int>& height`
  - Output: `int` (total units of trapped water)
- **Constraints:**
  - $n == \text{height.length}$
  - $1 \le n \le 2 \times 10^4$
  - $0 \le \text{height}[i] \le 10^5$
- **Key Observations:**
  1. Water trapped above bar `i` equals $\max(0, \min(\text{maxLeft}[i], \text{maxRight}[i]) - \text{height}[i])$, where `maxLeft[i]` is the maximum height in `[0..i]` and `maxRight[i]` is the maximum height in `[i..n-1]`.
  2. We do not need to know the exact value of the *larger* of `maxLeft[i]` and `maxRight[i]`—only the *smaller* one determines the water level at index `i`.

## D. Intuition
With two pointers `left` and `right` starting at the two ends, we maintain `leftMax` (max of `height[0..left]`) and `rightMax` (max of `height[right..n-1]`).
If `height[left] <= height[right]`, then `leftMax` is guaranteed to be $\le$ the true maximum to the right of `left` (because `height[right]` itself is already $\ge \text{height}[left]$ and if `leftMax` came from an earlier bar, we only ever advance `left` when `height[left] <= height[right]`, meaning `leftMax <= rightMax`). Thus, `leftMax` is the bottleneck for `left`, and we can finalize the water at `left` immediately in $O(1)$ space! Symmetrically, if `height[left] > height[right]`, `rightMax` is the bottleneck for `right`.

## E. Optimal Approach
1. Initialize `left = 0`, `right = n - 1`, `leftMax = 0`, `rightMax = 0`, `water = 0`.
2. While `left < right`:
   - If `height[left] <= height[right]`:
     - Update `leftMax = max(leftMax, height[left])`.
     - Add `leftMax - height[left]` to `water`.
     - Increment `left`.
   - Else:
     - Update `rightMax = max(rightMax, height[right])`.
     - Add `rightMax - height[right]` to `water`.
     - Decrement `right`.
3. Return `water`.

**Alternatives & Trade-offs ("Three solutions, one problem"):**
1. **Prefix/Suffix Max Arrays (P16):** Precompute `leftMax[i]` and `rightMax[i]` in two passes. $O(n)$ time, $O(n)$ space. Very intuitive.
2. **Monotonic Decreasing Stack (P70):** Compute water layer-by-layer horizontally when a taller bar pops shorter bars. $O(n)$ time, $O(n)$ space. Useful for 2D/histogram variants.
3. **Opposite-Direction Two Pointers (P20 — Optimal):** $O(n)$ time, $O(1)$ space.

## F. C++ Solution
The solution uses opposite-direction two pointers (`left`, `right`) and running maximums (`leftMax`, `rightMax`) to compute trapped water in a single pass with $O(1)$ auxiliary space.

See [solution.cpp](solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — each element is visited at most once as `left` and `right` move toward each other.
- **Auxiliary Space Complexity:** $O(1)$ — only a constant number of scalar variables.
- **Total Space Complexity:** $O(n)$ — for the input vector `height`.

## H. Dry Run
Suppose `height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]`.
- `l = 0 (0)`, `r = 11 (1)`: `0 <= 1` -> `leftMax = 0`, `water += 0`, `l = 1`.
- `l = 1 (1)`, `r = 11 (1)`: `1 <= 1` -> `leftMax = 1`, `water += 0`, `l = 2`.
- `l = 2 (0)`, `r = 11 (1)`: `0 <= 1` -> `leftMax = 1`, `water += 1 - 0 = 1` (`water = 1`), `l = 3`.
- `l = 3 (2)`, `r = 11 (1)`: `2 > 1` -> `rightMax = 1`, `water += 0`, `r = 10`.
- `l = 3 (2)`, `r = 10 (2)`: `2 <= 2` -> `leftMax = 2`, `water += 0`, `l = 4`.
- `l = 4 (1)`, `r = 10 (2)`: `1 <= 2` -> `leftMax = 2`, `water += 1` (`water = 2`), `l = 5`.
- `l = 5 (0)`, `r = 10 (2)`: `0 <= 2` -> `leftMax = 2`, `water += 2` (`water = 4`), `l = 6`.
- `l = 6 (1)`, `r = 10 (2)`: `1 <= 2` -> `leftMax = 2`, `water += 1` (`water = 5`), `l = 7`.
- `l = 7 (3)`, `r = 10 (2)`: `3 > 2` -> `rightMax = 2`, `water += 0`, `r = 9`.
- `l = 7 (3)`, `r = 9 (1)`: `3 > 1` -> `rightMax = 2`, `water += 1` (`water = 6`), `r = 8`.
- `l = 7 (3)`, `r = 8 (2)`: `3 > 2` -> `rightMax = 2`, `water += 0`, `r = 7`.
- `l == r == 7`: loop terminates.
Return `6`.

## I. Edge Cases
- **Single or two bars (`n <= 2`):** Cannot trap water; returns `0`.
- **Monotonically increasing or decreasing heights:** No valley exists; `leftMax - height[left]` or `rightMax - height[right]` is always `0`, returns `0`.
- **All zeros or flat terrain:** Returns `0`.
- **Large heights ($10^5$):** `water` uses `long long` internally to prevent any intermediate overflow.

## J. Correctness Explanation
**Invariant:** At any step before `left` and `right` meet, `leftMax = max(height[0..left-1])` (or `0` initially) and `rightMax = max(height[right+1..n-1])` (or `0` initially). Moreover, whichever pointer was *not* moved most recently sits at a bar whose height is $\ge \max(\text{leftMax}, \text{rightMax})$ — wait: more precisely, if `height[left] <= height[right]`, then `max(height[left..n-1]) >= height[right] >= height[left]`, and by induction `max(height[left..n-1]) >= leftMax` (because `leftMax` was only ever updated from bars $\le$ some bar on the right). Therefore, $\min(\text{maxLeft}[\text{left}], \text{maxRight}[\text{left}]) = \max(\text{leftMax}, \text{height}[\text{left}])$, so `leftMax - height[left]` (after updating `leftMax`) is exact. The symmetric argument holds when `height[left] > height[right]`.

## K. Additional Learning Information
- **Key Takeaway:** Recognizing that `min(leftMax, rightMax)` only needs the *smaller* side allows collapsing two $O(n)$ prefix/suffix arrays into $O(1)$ space with two pointers.
- **Pattern:** P20 · Opposite-Direction Two Pointers.
- **Common Mistakes:**
  - Using `leftMax < rightMax` vs `height[left] <= height[right]` carelessly without updating `leftMax`/`rightMax` first. Both work if `leftMax` and `rightMax` are updated consistently, but `height[left] <= height[right]` is standard and clean.
  - Forgetting that `n <= 2` traps `0` water (handled naturally by `while (left < right)`).
- **Interview Tips:** Be ready to explain all three $O(n)$ approaches (prefix/suffix, monotonic stack, two pointers) and why two pointers reduces space to $O(1)$.
- **Related Concepts:** Container With Most Water (LC 11), Largest Rectangle in Histogram (LC 84), Trapping Rain Water II (LC 407).
