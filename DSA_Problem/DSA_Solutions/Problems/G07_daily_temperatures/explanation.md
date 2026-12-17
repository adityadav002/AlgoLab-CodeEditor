# G07 · Daily Temperatures

## A. Problem Information
- **ID:** G07
- **Title:** Daily Temperatures
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/daily-temperatures/
- **Topic(s):** Array, Stack, Monotonic Stack
- **Pattern:** P70 · Monotonic Stack
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Keep a stack with monotone values; each element is pushed/popped once. Use a sentinel to flush leftovers.
- **What You Learn (Hint/Learning):** Pop when answered
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an array of integers `temperatures` representing daily temperatures, return an array `answer` such that `answer[i]` is the number of days you have to wait after the `i`-th day to get a warmer temperature. If there is no future day for which this is possible, keep `answer[i] == 0`.

**Constraints:**
- `1 <= temperatures.length <= 10^5`
- `30 <= temperatures[i] <= 100`

**Key Observations:**
- For each day `i`, we want the index `j > i` of the **first** day with `temperatures[j] > temperatures[i]`, and the answer is `j - i`.
- Days waiting for a warmer day form a non-increasing sequence of temperatures; as soon as a warmer day arrives, all cooler days at the top of that sequence are answered simultaneously.

## D. Intuition
Instead of looking forward from each day `i` (which takes `O(n^2)` in a decreasing sequence), process days from left to right and keep unresolved days on a stack. Whenever today's temperature is warmer than the temperature at the top of the stack, today is the *first* warmer day for that stacked index—so we pop it and record `i - prevDay`.

## E. Optimal Approach
1. Initialize `ans` of size `n` filled with `0`, and an empty stack `st` of indices.
2. For each day `i` from `0` to `n - 1`:
   - While `st` is non-empty and `temperatures[st.top()] < temperatures[i]`:
     - Pop `prevDay = st.top()`.
     - Set `ans[prevDay] = i - prevDay`.
   - Push `i` onto `st`.
3. Any indices left in `st` at the end have no warmer future day, and their `ans` entries are already `0` (so no explicit flush is needed).

**Alternatives & Trade-offs:**
- **Reverse traversal with jump pointers (`O(1)` extra space):** Iterate backwards from `n - 1` to `0`, using already-computed `ans` values to jump past cooler days. Achieves `O(1)` auxiliary space and `O(n)` time, though slightly less direct than a monotonic stack.

## F. C++ Solution
Uses a monotonic decreasing stack of day indices; each index is pushed once and popped at most once when a strictly warmer day is encountered.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G07_daily_temperatures/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)`. Each index is pushed onto `st` once and popped at most once.
- **Auxiliary Space:** `O(n)` in the worst case (strictly decreasing temperatures) for the stack.
- **Total Space:** `O(n)` including the output vector `ans`.

## H. Dry Run
`temperatures = [73, 74, 75, 71, 69, 72, 76, 73]`

- `i = 0 (73)`: push `0`. `st = [0]`
- `i = 1 (74)`: `73 < 74` -> pop `0`, `ans[0] = 1 - 0 = 1`. Push `1`. `st = [1]`
- `i = 2 (75)`: `74 < 75` -> pop `1`, `ans[1] = 2 - 1 = 1`. Push `2`. `st = [2]`
- `i = 3 (71)`: `75 >= 71` -> push `3`. `st = [2, 3]`
- `i = 4 (69)`: `71 >= 69` -> push `4`. `st = [2, 3, 4]`
- `i = 5 (72)`: `69 < 72` -> pop `4`, `ans[4] = 1`; `71 < 72` -> pop `3`, `ans[3] = 2`. Push `5`. `st = [2, 5]`
- `i = 6 (76)`: `72 < 76` -> pop `5`, `ans[5] = 1`; `75 < 76` -> pop `2`, `ans[2] = 4`. Push `6`. `st = [6]`
- `i = 7 (73)`: `76 >= 73` -> push `7`. `st = [6, 7]`

Result: `[1, 1, 4, 2, 1, 1, 0, 0]`.

## I. Edge Cases
- **Single day:** `[80]` -> `[0]`.
- **Strictly decreasing temperatures:** `[90, 80, 70]` -> `[0, 0, 0]`.
- **Equal temperatures:** `[70, 70, 71]` -> `[2, 1, 0]` (strict `<` ensures equal temperatures do not pop).

## J. Correctness Explanation
**Invariant:** Indices in `st` have non-increasing temperatures from bottom to top, and no index in `st` has seen a strictly warmer day since it was pushed.
- When `temperatures[i] > temperatures[st.top()]`, day `i` is guaranteed to be the *first* day after `st.top()` that is warmer, because any warmer day `k` with `st.top() < k < i` would have already popped `st.top()`.
- Remaining indices in `st` after day `n - 1` have no warmer future day, so `0` is exact.

## K. Additional Learning Information
- **Key Takeaway:** When looking for the distance to the next greater element, push indices onto a monotonic stack and compute `i - st.top()` upon popping.
- **Pattern:** Monotonic Decreasing Stack (`P70 · Monotonic Stack`).
- **Common Mistakes:**
  - Pushing values instead of indices (loses the day distance `i - prevDay`).
  - Using `<=` instead of `<` (wrongly counts an equal temperature as warmer).
- **Interview Tips:** Mention the `O(1)`-space reverse-jump optimization if the interviewer asks for constant auxiliary space.
- **Related Concepts:** Next Greater Element I & II, Online Stock Span.
