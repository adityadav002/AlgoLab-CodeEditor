# B17 · Number of Subsequences That Satisfy the Given Sum Condition

## A. Problem Information
- **ID:** B17
- **Title:** Number of Subsequences That Satisfy the Given Sum Condition
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/
- **Topic(s):** Two Pointers, Sorting, Combinatorics
- **Pattern:** P20 · Opposite-Direction Two Pointers (Secondary: P07 · Sorting-Based Patterns)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Pointers at both ends of sorted/symmetric data; move the one that can only improve the answer, and be able to justify why.
- **What You Learn (Hint / Learning):** Sort + powers of 2
- **Complexity:** O(n), O(1)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an integer array `nums` and an integer `target`, return the number of non-empty subsequences of `nums` such that the sum of the minimum and maximum elements in the subsequence is less than or equal to `target`. Since the answer may be very large, return it modulo $10^9 + 7$.
- **Input / Output:**
  - Input: `vector<int>& nums`, `int target`
  - Output: `int` (count modulo $10^9 + 7$)
- **Constraints:**
  - $1 \le \text{nums.length} \le 10^5$
  - $1 \le \text{nums}[i] \le 10^6$
  - $1 \le \text{target} \le 10^6$
- **Key Observations:**
  1. A subsequence's validity depends **only** on its minimum and maximum elements, not on the relative order of elements in `nums`. Therefore, sorting `nums` does not change the count of valid subsequences.
  2. Once `nums` is sorted, if we fix the minimum element at index `left` and know the largest index `right >= left` such that `nums[left] + nums[right] <= target`, then any subset of the elements in `nums[left + 1 .. right]` combined with `nums[left]` forms a valid subsequence.

## D. Intuition
If we sort `nums`, the smallest and largest elements of any subsequence chosen from a range `[left, right]` are bounded by `nums[left]` and `nums[right]`.
When `nums[left] + nums[right] <= target`, every element between `left + 1` and `right` is at least `nums[left]` and at most `nums[right]`. Thus, we can freely include or exclude each of the `right - left` elements in `[left + 1, right]` while keeping `nums[left]` as the minimum and ensuring the maximum is $\le \text{nums}[right]$. That gives $2^{\text{right} - \text{left}}$ valid subsequences whose minimum is at index `left`.

## E. Optimal Approach
1. Sort `nums` in non-decreasing order.
2. Precompute `pow2[i] = 2^i mod (10^9 + 7)` for $0 \le i < n$.
3. Initialize two pointers: `left = 0`, `right = n - 1`, and `ans = 0`.
4. While `left <= right`:
   - If `nums[left] + nums[right] <= target`:
     - All $2^{\text{right} - \text{left}}$ subsequences starting with `nums[left]` and using any subset of `nums[left + 1 .. right]` are valid.
     - Add `pow2[right - left]` to `ans` modulo $10^9 + 7$.
     - Increment `left` to count subsequences with the next minimum.
   - Else (`nums[left] + nums[right] > target`):
     - `nums[right]` is too large to pair with `nums[left]` (and any larger element to the right of `left`).
     - Decrement `right`.
5. Return `ans`.

**Alternatives & Trade-offs:**
- Binary search for each `left` to find `right`: $O(n \log n)$ time, same asymptotic complexity as sorting + two pointers, but two pointers avoids repeated binary searches and runs in $O(n)$ after sorting.
- Computing powers of 2 on the fly with modular exponentiation saves $O(n)$ space (using $O(\log n)$ time per step), trading space for a slight constant-factor time increase. Precomputing `pow2` is cleaner and faster.

## F. C++ Solution
The solution sorts `nums`, precomputes powers of 2 modulo $10^9 + 7$, and uses opposite-direction two pointers to accumulate valid subsequence counts in one linear pass.

See [solution.cpp](solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ — sorting `nums` takes $O(n \log n)$, precomputing `pow2` takes $O(n)$, and the two-pointer scan takes $O(n)$. (Note: the Excel sheet lists $O(n)$ for the two-pointer phase itself.)
- **Auxiliary Space Complexity:** $O(n)$ — for the `pow2` array (plus $O(\log n)$ stack space for `std::sort`).
- **Total Space Complexity:** $O(n)$ — input array plus `pow2`.

## H. Dry Run
Suppose `nums = [3, 5, 6, 7]`, `target = 9`.
Already sorted: `[3, 5, 6, 7]`, `pow2 = [1, 2, 4, 8]`.
- `left = 0` (`3`), `right = 3` (`7`): `3 + 7 = 10 > 9` -> `right = 2`.
- `left = 0` (`3`), `right = 2` (`6`): `3 + 6 = 9 <= 9` -> `ans += pow2[2 - 0] = 4` (`ans = 4`), `left = 1`.
  (Subsequences with min `3`: `[3]`, `[3,5]`, `[3,6]`, `[3,5,6]`)
- `left = 1` (`5`), `right = 2` (`6`): `5 + 6 = 11 > 9` -> `right = 1`.
- `left = 1` (`5`), `right = 1` (`5`): `5 + 5 = 10 > 9` -> `right = 0`.
- Loop ends (`left = 1 > right = 0`).
Return `4`.

## I. Edge Cases
- **Single element (`n = 1`):** If `2 * nums[0] <= target`, `pow2[0] = 1` is added, returning `1`; otherwise `0`.
- **No valid subsequence:** e.g. `2 * min(nums) > target` -> `right` decrements below `0`, returns `0`.
- **All subsequences valid:** e.g. `2 * max(nums) <= target` -> `left` advances `0 .. n - 1`, summing $2^{n-1} + 2^{n-2} + \dots + 1 = 2^n - 1$.
- **Duplicate elements:** Handled naturally because each index represents a distinct position in the subsequence.
- **Large `n` ($10^5$):** `pow2` prevents $2^n$ overflow via modulo $10^9 + 7$.

## J. Correctness Explanation
- **Sorting invariance:** Any subsequence of `nums` corresponds bijectively to a subset of indices. Permuting `nums` does not change which multisets of values can be formed, so the count of valid subsequences is unchanged.
- **Partition by minimum index:** Every non-empty valid subsequence has a unique smallest index `left` in the sorted array. Since `nums` is sorted, `nums[left]` is its minimum.
- **Pointer invariant:** Whenever `nums[left] + nums[right] > target`, for all `i >= left`, `nums[i] + nums[right] >= nums[left] + nums[right] > target`, so `nums[right]` can never be the maximum of any valid subsequence whose minimum is at index $\ge \text{left}$. Discarding `right` is therefore safe. Conversely, when `nums[left] + nums[right] <= target`, `right` is the largest valid index for `left`, so all $2^{\text{right} - \text{left}}$ subsets of `(left, right]` combined with `left` are counted once and `left` is never revisited.

## K. Additional Learning Information
- **Key Takeaway:** When a problem asks about subsequences and only depends on `min` and `max` (not order), sorting unlocks two pointers and combinatorics.
- **Pattern:** P20 · Opposite-Direction Two Pointers + P07 · Sorting-Based Patterns.
- **Common Mistakes:**
  - Forgetting to precompute powers of 2 modulo $10^9 + 7$ (computing `1 << (right - left)` overflows 32/64-bit integers).
  - Using `left < right` instead of `left <= right` (misses single-element subsequences `[nums[left]]` when `2 * nums[left] <= target`).
- **Interview Tips:** Explain clearly why sorting is valid for subsequences (unlike subarrays) and prove why decrementing `right` never skips a valid pair for future `left`.
- **Related Concepts:** Two Sum II (sorted array), Count Pairs Whose Sum is Less than Target, Modular Exponentiation.
