# G16 · Largest Rectangle in Histogram

## A. Problem Information
- **ID:** G16
- **Title:** Largest Rectangle in Histogram
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/largest-rectangle-in-histogram/
- **Topic(s):** G Stack and Queue
- **Pattern:** P70 · Monotonic Stack
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Keep a stack with monotone values; each element is pushed/popped once. Use a sentinel to flush leftovers.
- **What You Learn (Hint / Learning):** Sentinel flush
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an array of integers `heights` representing the histogram's bar heights where the width of each bar is `1`, return the area of the largest rectangle in the histogram.

**Constraints (LeetCode):**
- `1 <= heights.length <= 10^5`
- `0 <= heights[i] <= 10^4`

**Key Observations:**
- Any maximal rectangle has a height equal to the height of at least one bar `heights[k]` in its span.
- For each bar `k`, its maximal horizontal span extends left until the first bar strictly shorter than `heights[k]` (index `left`) and right until the first bar strictly shorter than `heights[k]` (index `right`). The width is `right - left - 1`.

## D. Intuition
If we maintain a monotonic increasing stack of bar indices, whenever we encounter a bar at index `i` shorter than (or equal to) the bar at the top of the stack `idx`, we have just found the right boundary `i` for `idx`! And the new top of the stack (after popping `idx`) is the nearest bar to the left that is strictly shorter than `heights[idx]`. Thus, popping `idx` immediately gives both its left and right boundaries in `O(1)`. Appending a virtual bar of height `0` at `i = n` forces all remaining bars on the stack to pop and be evaluated.

## E. Optimal Approach
1. Initialize an empty stack `st` (implemented via `vector<int>`) storing indices, and `maxArea = 0`.
2. Loop `i` from `0` to `n` inclusive:
   - Let `currHeight = (i == n) ? 0 : heights[i]` (the sentinel `0` at `i = n` flushes the stack).
   - While `!st.empty()` and `heights[st.back()] >= currHeight`:
     - Pop `idx = st.back()`, let `h = heights[idx]`.
     - If `st` is now empty, no bar to the left is shorter, so `width = i`.
     - Otherwise, the left boundary is `st.back()`, so `width = i - st.back() - 1`.
     - Update `maxArea = max(maxArea, h * width)`.
   - Push `i` onto `st`.
3. Return `maxArea`.

**Alternative / Trade-offs:**
- Two-pass approach computing `leftSmaller[i]` and `rightSmaller[i]` arrays takes `O(n)` time and `O(n)` extra space for 3 arrays. The single-pass sentinel monotonic stack uses only one stack and is faster in practice.

## F. C++ Solution
Uses a `std::vector<int>` as a monotonic increasing stack of indices with a virtual `0`-height sentinel at `i = n`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G16_largest_rectangle_in_histogram/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)`. Each index `0..n` is pushed once and popped at most once.
- **Auxiliary Space:** `O(n)` for the stack in the worst case (strictly increasing heights).
- **Total Space:** `O(n)`.

## H. Dry Run
`heights = [2, 1, 5, 6, 2, 3]` (`n = 6`):
- `i = 0` (`h = 2`): push `0`. Stack: `[0]`.
- `i = 1` (`h = 1`): `heights[0]=2 >= 1` -> pop `0`, `h=2`, stack empty -> `width = 1`, `area = 2`. Push `1`. Stack: `[1]`.
- `i = 2` (`h = 5`): push `2`. Stack: `[1, 2]`.
- `i = 3` (`h = 6`): push `3`. Stack: `[1, 2, 3]`.
- `i = 4` (`h = 2`):
  - `heights[3]=6 >= 2` -> pop `3`, `h=6`, `st.back()=2` -> `width = 4 - 2 - 1 = 1`, `area = 6`.
  - `heights[2]=5 >= 2` -> pop `2`, `h=5`, `st.back()=1` -> `width = 4 - 1 - 1 = 2`, `area = 10` (max!).
  - `heights[1]=1 < 2` -> stop. Push `4`. Stack: `[1, 4]`.
- `i = 5` (`h = 3`): push `5`. Stack: `[1, 4, 5]`.
- `i = 6` (`currHeight = 0` sentinel):
  - pop `5` (`h=3`): `width = 6 - 4 - 1 = 1`, `area = 3`.
  - pop `4` (`h=2`): `width = 6 - 1 - 1 = 4`, `area = 8`.
  - pop `1` (`h=1`): stack empty -> `width = 6`, `area = 6`.
- Answer: `10`.

## I. Edge Cases
- **Single bar:** `heights = [5]` -> sentinel pops it with `width = 1`, returns `5`.
- **All zeros:** `heights = [0, 0]` -> returns `0`.
- **Strictly increasing:** `[1, 2, 3, 4]` -> nothing pops until sentinel `i = n` flushes everything.
- **Equal adjacent bars:** `>=` pops the earlier equal bar; the later equal bar still has the full left span because the earlier one was popped, so the true maximum is still computed accurately.

## J. Correctness Explanation
**Invariant:** At the start of each iteration `i`, the indices in `st` have strictly increasing heights (`heights[st[0]] < heights[st[1]] < ...`) when using `>=` in the pop condition. Therefore, for any popped index `idx`:
1. Every index between `st.back()` (after popping `idx`) and `idx` was already popped, meaning all those bars had height `>= heights[idx]`.
2. Every index between `idx` and `i` was already popped (or is `idx` itself), meaning all bars in `(idx, i)` had height `>= heights[idx]`.
3. Both `heights[st.back()] < heights[idx]` and `heights[i] <= heights[idx]`.
For the rightmost bar among any contiguous block of equal-height bars, `i` is strictly shorter, so `i - st.back() - 1` is its exact maximal width.

## K. Additional Learning Information
- **Key Takeaway:** Monotonic stack + sentinel `0` at the end cleanly computes nearest smaller on both left and right in one pass.
- **Pattern:** P70 · Monotonic Stack.
- **Common Mistakes:** Forgetting the sentinel flush at `i = n` (leaving bars on the stack unmeasured); using `i - st.back()` instead of `i - st.back() - 1` for width.
- **Interview Tips:** Clearly explain what the stack invariant is and why `width = i` when the stack becomes empty.
- **Related Concepts:** Maximal Rectangle (G17), Trapping Rain Water, Next Smaller Element.
