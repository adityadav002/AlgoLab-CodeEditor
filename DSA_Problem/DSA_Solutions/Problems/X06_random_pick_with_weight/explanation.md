# Random Pick with Weight

## A. Problem Information
- **ID:** X06
- **Title:** Random Pick with Weight
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/random-pick-with-weight/
- **Topic(s):** Prefix Sum, Binary Search, Randomized
- **Pattern:** P198 · Reservoir / Weighted Sampling, P03 · Prefix Sum (1D)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Keep item i with probability 1/i; weighted picks via prefix sums + binary search.
- **What You Learn (Hint/Learning):** Prefix sums + binary search
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an array of positive integers `w` where `w[i]` is the weight of index `i`, implement `pickIndex()` which randomly returns an index `i` in `[0, w.length - 1]` with probability $\frac{w[i]}{\sum w}$.

- **Constraints:** $1 \le w.\text{length} \le 10^4$, $1 \le w[i] \le 10^5$, at most $10^4$ calls to `pickIndex()`.
- **Key Observations:**
  - Representing each index `i` as a contiguous interval of length `w[i]` on $[1, \text{totalSum}]$ turns weighted sampling into uniform integer sampling followed by locating the containing interval.
  - Because all weights are positive, the prefix sum array is strictly increasing, allowing binary search (`lower_bound`).

## D. Intuition
Imagine laying out `w[0], w[1], ..., w[n-1]` end-to-end as segments of lengths `w[i]` along the number line `[1, total]`. Index `i` owns the integers in `(prefix[i-1], prefix[i]]` (a range of exactly `w[i]` integers). Picking a uniform random integer `target` in `[1, total]` and finding the first `prefix[i] >= target` selects index `i` with exact probability `w[i] / total`.

## E. Optimal Approach
1. **Constructor ($O(n)$):** Compute `prefix[i] = prefix[i - 1] + w[i]` using `long long` to prevent overflow.
2. **`pickIndex()` ($O(\log n)$):**
   - Generate a uniform random integer `target` in `[1, prefix.back()]` using `mt19937` and `uniform_int_distribution<long long>`.
   - Find the first index `i` with `prefix[i] >= target` via `std::lower_bound`.
   - Return `i`.

**Alternative / Trade-off:**
- **Alias Method (Walker's Alias Method):** Achieves $O(1)$ per `pickIndex()` after $O(n)$ preprocessing, but is more complex to implement and subject to floating-point/precision subtleties. Prefix sums + binary search is simple, exact, and fast ($O(\log n)$).

## F. C++ Solution
- Builds 64-bit prefix sums in the constructor and uses `std::mt19937` + `std::lower_bound` in `pickIndex()`.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X06_random_pick_with_weight/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ for the constructor; $O(\log n)$ per `pickIndex()` call.
- **Auxiliary Space Complexity:** $O(n)$ for the `prefix` array.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input: `w = [1, 3]`
- `prefix = [1, 4]`, `total = 4`.
- `pickIndex()` samples `target` uniformly from `{1, 2, 3, 4}`:
  - `target = 1` -> `lower_bound` finds `prefix[0] = 1` -> returns `0` (1/4 chance).
  - `target = 2, 3, 4` -> `lower_bound` finds `prefix[1] = 4` -> returns `1` (3/4 chance).

## I. Edge Cases
- **Single element (`w = [5]`):** `prefix = [5]`, `target` is in `[1, 5]`, always returns `0`.
- **Large weights:** Using `long long` for `prefix` avoids overflow even if $\sum w > 2^{31} - 1$.

## J. Correctness Explanation
Since $w[i] \ge 1$, `prefix` is strictly increasing: `0 < prefix[0] < prefix[1] < ... < prefix[n-1]`. The number of integers `target` in `[1, prefix[n-1]]` for which `prefix[i]` is the smallest prefix sum $\ge \text{target}$ is `prefix[i] - prefix[i-1] = w[i]` (with `prefix[-1] = 0`). Because `target` is chosen uniformly from `prefix[n-1]` integers, index `i` is selected with exact probability `w[i] / prefix[n-1]`.

## K. Additional Learning Information
- **Key Takeaway:** Prefix sums + `lower_bound` is the standard exact technique for discrete weighted random sampling.
- **Pattern:** Weighted Sampling (Prefix Sum + Binary Search).
- **Common Mistakes:**
  - Sampling `target` from `[0, total - 1]` and using `lower_bound` instead of `upper_bound`, which shifts probabilities by 1! (For `[1, total]`, use `lower_bound`; for `[0, total - 1]`, use `upper_bound`.)
- **Interview Tips:** Mention Vose's Alias Method as an $O(1)$ query-time alternative if `pickIndex()` is called millions of times.
- **Related Concepts:** Reservoir Sampling (LC 382, LC 398), Vose's Alias Method, Cumulative Distribution Function (CDF) inversion.
