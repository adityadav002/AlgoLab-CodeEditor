# G06 · Next Greater Element II

## A. Problem Information
- **ID:** G06
- **Title:** Next Greater Element II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/next-greater-element-ii/
- **Topic(s):** Array, Stack, Monotonic Stack
- **Pattern:** P72 · Next Greater / Smaller Element
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Monotonic stack of indices; pop while the current element answers them.
- **What You Learn (Hint/Learning):** Circular via double pass
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a circular integer array `nums` (the next element of `nums[nums.length - 1]` is `nums[0]`), return the **next greater number** for every element in `nums`. The next greater number of `x` is the first greater number to its traversing-order next in the array (wrapping around circularly). If it doesn't exist, return `-1` for that element.

**Constraints:**
- `1 <= nums.length <= 10^4`
- `-10^9 <= nums[i] <= 10^9`

**Key Observations:**
- A circular array of length `n` can be simulated without extra array allocation by iterating `i` from `0` to `2 * n - 1` and indexing with `i % n`.
- Every element only needs at most one full wrap-around to find its next greater element, so two passes suffice.

## D. Intuition
In a non-circular array, a monotonic decreasing stack of unresolved indices lets us resolve each index the moment a strictly larger element arrives. For a circular array, elements near the end might need to wrap around to the beginning to find their next greater element. Running the loop for `2 * n` steps (using `i % n`) gives every element from the first pass a chance to be resolved by elements from the wrap-around pass.

## E. Optimal Approach
1. Initialize `ans` of size `n` with `-1`, and an empty stack `st` that stores indices whose next greater element has not been found yet.
2. Loop `i` from `0` to `2 * n - 1`:
   - Let `idx = i % n`.
   - While `st` is non-empty and `nums[st.top()] < nums[idx]`:
     - `ans[st.top()] = nums[idx]`
     - `st.pop()`
   - Only push `idx` when `i < n` (first pass), because we only need to find answers for the `n` original indices once.
3. Any index still in `st` after `2 * n` iterations has no greater element in `nums`, so its answer remains `-1`.

**Alternatives & Trade-offs:**
- **Concatenating `nums` with itself (`2n` array):** Uses `O(n)` extra space for the doubled array; using `i % n` avoids that copy.
- **Pushing in the second pass too:** Works if `ans` is overwritten, or if `st` only resolves indices, but skipping `push` when `i >= n` keeps stack size bounded by `n` and avoids redundant work.

## F. C++ Solution
Uses a single monotonic decreasing stack of indices over a virtual `2n` traversal via `i % n`, pushing indices only in the first pass (`i < n`).

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G06_next_greater_element_ii/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)`. Each of the `n` indices is pushed onto the stack once and popped at most once, and the loop runs `2n` times.
- **Auxiliary Space:** `O(n)` for the monotonic stack (excluding the output array `ans`).
- **Total Space:** `O(n)` including `ans`.

## H. Dry Run
`nums = [1, 2, 1]`, `n = 3`, `ans = [-1, -1, -1]`, `st = []`

- `i = 0` (`idx = 0`, val `1`): `st` empty -> push `0`. `st = [0]`
- `i = 1` (`idx = 1`, val `2`): `nums[0] = 1 < 2` -> `ans[0] = 2`, pop `0`. Push `1`. `st = [1]`
- `i = 2` (`idx = 2`, val `1`): `nums[1] = 2` not `< 1`. Push `2`. `st = [1, 2]`
- `i = 3` (`idx = 0`, val `1`): `nums[2] = 1` not `< 1`. (`i >= n`, don't push)
- `i = 4` (`idx = 1`, val `2`): `nums[2] = 1 < 2` -> `ans[2] = 2`, pop `2`. `nums[1] = 2` not `< 2`.
- `i = 5` (`idx = 2`, val `1`): `nums[1] = 2` not `< 1`.

Result: `ans = [2, -1, 2]`.

## I. Edge Cases
- **All elements equal:** `[5, 5, 5]` -> strictly greater condition `<` never pops; returns `[-1, -1, -1]`.
- **Single element:** `[42]` -> `[-1]`.
- **Strictly decreasing array:** `[5, 4, 3, 2, 1]` -> only the maximum (`5`) stays `-1`; `[4, 3, 2, 1]` all wrap around to `5`: `[-1, 5, 5, 5, 5]`.
- **Negative numbers:** `-10^9` is handled normally since `ans` is initialized to `-1` and `nums[idx]` is compared directly.

## J. Correctness Explanation
**Invariant:** At any point, the indices in `st` have non-increasing values in `nums` from bottom to top, and none of them have encountered a strictly greater element since they were pushed.
- Whenever `nums[idx]` is strictly greater than `nums[st.top()]`, `idx` (in circular order) is the very first element after `st.top()` that exceeds `nums[st.top()]`, because any earlier element would have already popped `st.top()`.
- Running `i` up to `2n - 1` guarantees every index `j in [0, n-1]` sees all `n - 1` subsequent circular elements `j+1, ..., j+n-1 (mod n)`.

## K. Additional Learning Information
- **Key Takeaway:** Circular array problems with next-element queries are cleanly linearized by looping `2 * n` times with modulo indexing `i % n`.
- **Pattern:** Monotonic Decreasing Stack (`P72 · Next Greater / Smaller Element`).
- **Common Mistakes:**
  - Using `<=` instead of `<` in the pop condition (treats equal elements as "greater").
  - Forgetting `if (i < n)` when pushing, or forgetting to initialize `ans` to `-1`.
- **Interview Tips:** Point out why `i < n` for `push` is a clean optimization that keeps the stack size `<= n` and avoids duplicate resolution.
- **Related Concepts:** Next Greater Element I, Daily Temperatures, Next Greater Element III.
