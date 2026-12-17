# G14 · Sum of Subarray Minimums

## A. Problem Information
- **ID:** G14
- **Title:** Sum of Subarray Minimums
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/sum-of-subarray-minimums/
- **Topic(s):** Array, Dynamic Programming, Stack, Monotonic Stack
- **Pattern:** P70 · Monotonic Stack (Secondary: P150 · 1D DP)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Keep a stack with monotone values; each element is pushed/popped once. Use a sentinel to flush leftovers.
- **What You Learn (Hint/Learning):** Contribution counting
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an array of integers `arr`, find the sum of `min(b)`, where `b` ranges over every (contiguous) subarray of `arr`. Since the answer may be large, return the answer modulo `10^9 + 7`.

**Constraints:**
- `1 <= arr.length <= 3 * 10^4`
- `1 <= arr[i] <= 3 * 10^4`

**Key Observations:**
- There are `n * (n + 1) / 2` subarrays (up to `~4.5 * 10^8`), so enumerating subarrays is too slow (`O(n^2)`).
- Instead of asking "what is the minimum of each subarray?", invert the perspective (**contribution technique**): for each element `arr[mid]`, count how many subarrays have `arr[mid]` as their minimum.

## D. Intuition
For `arr[mid]` to be the minimum of subarray `arr[l..r]` (with `l <= mid <= r`), `arr[mid]` must be smaller than all other elements in `arr[l..r]`.
To handle duplicate minimums without double-counting, assign each subarray to the **leftmost** (or rightmost) occurrence of its minimum:
- Left boundary: `arr[mid]` can extend left until the **Previous Strictly Smaller Element** (`< arr[mid]`) at index `prevLess`. That gives `leftSpan = mid - prevLess` choices for `l` (or `mid + 1` if none exists).
- Right boundary: `arr[mid]` can extend right until the **Next Smaller-or-Equal Element** (`<= arr[mid]`) at index `nextLessEq`. That gives `rightSpan = nextLessEq - mid` choices for `r` (or `n - mid` if none exists).

Then `arr[mid]` contributes `arr[mid] * leftSpan * rightSpan` to the total sum.

## E. Optimal Approach
1. Maintain a monotonic strictly increasing stack `st` of indices.
2. Iterate `i` from `0` to `n`, using `cur = (i == n) ? 0 : arr[i]` as a sentinel (`0 < 1 <= arr[i]`) to flush all remaining indices at the end:
   - While `st` is non-empty and `arr[st.top()] >= cur`:
     - Pop `mid = st.top()`.
     - Since `st` is strictly increasing, the new `st.top()` (if any) is the nearest index to the left with `arr[st.top()] < arr[mid]`. Thus `leftSpan = st.empty() ? mid + 1 : mid - st.top()`.
     - `i` is the first index to the right with `arr[i] <= arr[mid]`. Thus `rightSpan = i - mid`.
     - Add `(arr[mid] * leftSpan % MOD) * rightSpan % MOD` to `ans` (modulo `10^9 + 7`).
   - Push `i` onto `st`.
3. Return `ans`.

**Alternatives & Trade-offs:**
- **Two-pass (`PLE` + `NLE` arrays) or 1D DP:** Computes `left[i]` and `right[i]` in separate arrays, taking `O(n)` extra space for those arrays. The single-pass sentinel stack computes both spans on the fly with only one stack.

## F. C++ Solution
Single-pass monotonic strictly increasing stack with a sentinel at `i == n` (`0`) and `long long` modular arithmetic.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G14_sum_of_subarray_minimums/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)`. Each index `0..n-1` is pushed once and popped once.
- **Auxiliary Space:** `O(n)` for the monotonic stack.
- **Total Space:** `O(n)`.

## H. Dry Run
`arr = [3, 1, 2, 4]`, `n = 4`

- `i = 0 (3)`: `st = [0]`
- `i = 1 (1)`: `arr[0] = 3 >= 1` -> pop `mid = 0`. `leftSpan = 0 + 1 = 1`, `rightSpan = 1 - 0 = 1`. `ans += 3 * 1 * 1 = 3`. Push `1`. `st = [1]`
- `i = 2 (2)`: `arr[1] = 1 < 2` -> push `2`. `st = [1, 2]`
- `i = 3 (4)`: `arr[2] = 2 < 4` -> push `3`. `st = [1, 2, 3]`
- `i = 4 (sentinel 0)`:
  - pop `mid = 3 (4)`: `leftSpan = 3 - 2 = 1`, `rightSpan = 4 - 3 = 1`. `ans += 4 * 1 * 1 = 4` (`ans = 7`).
  - pop `mid = 2 (2)`: `leftSpan = 2 - 1 = 1`, `rightSpan = 4 - 2 = 2`. `ans += 2 * 1 * 2 = 4` (`ans = 11`).
  - pop `mid = 1 (1)`: `st` empty -> `leftSpan = 1 + 1 = 2`, `rightSpan = 4 - 1 = 3`. `ans += 1 * 2 * 3 = 6` (`ans = 17`).

Result: `17`.

## I. Edge Cases
- **Duplicate elements:** `arr = [2, 2]` -> `mid = 0` gets `leftSpan=1, rightSpan=1` (`[2]`), `mid = 1` gets `leftSpan=2, rightSpan=1` (`[2, 2], [2]`). Total `2 + 4 = 6` (no double-counting).
- **Single element:** `arr = [5]` -> `5 * 1 * 1 = 5`.
- **Large product before modulo:** `arr[mid] * leftSpan * rightSpan` can reach `3 * 10^4 * (1.5 * 10^4)^2 ≈ 6.75 * 10^12`, which overflows 32-bit `int`—handled safely via `long long` and intermediate `% MOD`.

## J. Correctness Explanation
**Unique-Ownership Partition:**
Every subarray `[l, r]` has a unique **rightmost** index `mid` where `arr[mid]` attains the minimum of `arr[l..r]`. Because `mid` is the rightmost minimum, all elements in `[l, mid - 1]` are `>= arr[mid]` (up to the previous strictly smaller element `st.top()`), and all elements in `[mid + 1, r]` are strictly `> arr[mid]` (up to the next smaller-or-equal element `i`). Thus, the intervals `st.top() < l <= mid <= r < i` partition all `n * (n + 1) / 2` subarrays disjointly across `mid = 0 .. n - 1`.

## K. Additional Learning Information
- **Key Takeaway:** Contribution counting + monotonic stack (`PLE` & `NLE`) reduces `O(n^2)` subarray-min/max problems to `O(n)`.
- **Pattern:** Contribution Counting with Monotonic Stack (`P70 · Monotonic Stack`).
- **Common Mistakes:**
  - Using `<` on *both* sides (double-counts subarrays with duplicate minimums) or `<=` on *both* sides (skips them).
  - Integer overflow when multiplying `arr[mid] * leftSpan * rightSpan` in 32-bit `int`.
- **Interview Tips:** Explain the tie-breaking rule (`<` on one side, `<=` on the other) clearly using `[2, 2]` as an example.
- **Related Concepts:** Sum of Subarray Ranges, Largest Rectangle in Histogram, Maximum Subarray Min-Product.
