# M28 · Russian Doll Envelopes

## A. Problem Information
- **ID:** M28 (`num_id`: 280)
- **Title:** Russian Doll Envelopes
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/russian-doll-envelopes/
- **Topic(s):** Dynamic Programming, Binary Search, Sorting
- **Pattern:** P155 · Longest Increasing Subsequence (Secondary: P07 · Sorting-Based Patterns)
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** `O(n^2) DP, or a tails array + bisect (bisect_left for strictly increasing).`
- **Hint / What You Learn:** Sort + LIS
- **Complexity:** `O(n log n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
You are given a 2D array of integers `envelopes` where `envelopes[i] = [w_i, h_i]` represents the width and the height of an envelope.
One envelope can fit into another if and only if both the width and height of one envelope are **strictly greater** than the other envelope's width and height.
Return the maximum number of envelopes you can Russian doll (i.e., put one inside the other). You cannot rotate an envelope.

- **Input:** `envelopes` (`1 <= envelopes.length <= 10^5`, `envelopes[i].length == 2`, `1 <= w_i, h_i <= 10^5`).
- **Output:** Maximum integer number of nested envelopes.
- **Key Observations:**
  - Since `n <= 10^5`, an `O(n^2)` DP solution will Time Limit Exceed (TLE); we need `O(n log n)`.
  - Sorting by width ascending reduces the problem to finding a Longest Increasing Subsequence (LIS) on heights, **provided** envelopes of equal width cannot chain together.

## D. Intuition
If we sort envelopes by width ascending, any increasing subsequence of widths is valid—*except* when two envelopes have the **same** width (`w_i == w_j`), because `w_i` is not strictly less than `w_j`.
The trick is to sort ties in width by height **descending**. Then, within any group of equal width, the heights strictly decrease (or stay equal), so a strictly increasing subsequence of heights can pick **at most one** envelope from that width group.

## E. Optimal Approach
1. Sort `envelopes` with custom comparator:
   - Primary key: `w` ascending (`a[0] < b[0]`).
   - Secondary key: `h` descending (`a[1] > b[1]`).
2. Run `O(n log n)` Patience Sorting / LIS on the heights `h`:
   - Maintain `tails`, where `tails[k]` is the minimum possible ending height of an increasing subsequence of length `k + 1`.
   - For each `h`: find `it = lower_bound(tails.begin(), tails.end(), h)`.
   - If `it == tails.end()`, append `h`; otherwise, set `*it = h`.
3. Return `tails.size()`.

## F. C++ Solution
Sorts `envelopes` by `(w asc, h desc)` and computes the strictly increasing LIS on heights using `std::lower_bound`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M28_russian_doll_envelopes/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n log n)`, where `n = envelopes.size()`. Sorting takes `O(n log n)`, and each of the `n` binary searches takes `O(log n)`.
- **Auxiliary Space Complexity:** `O(n)` for `tails` (plus `O(log n)` stack space for `std::sort`).
- **Total Space Complexity:** `O(n)`.

## H. Dry Run
Let `envelopes = [[5,4],[6,4],[6,7],[2,3]]`.
1. Sort by `(w asc, h desc)`:
   `[[2,3], [5,4], [6,7], [6,4]]`
2. Run LIS on heights `[3, 4, 7, 4]`:
   - `h = 3`: `tails = [3]`
   - `h = 4`: `tails = [3, 4]`
   - `h = 7`: `tails = [3, 4, 7]`
   - `h = 4`: `lower_bound` finds `4` at index 1 -> `tails = [3, 4, 7]`
3. Result: `tails.size() = 3` (`[2,3] -> [5,4] -> [6,7]`).

## I. Edge Cases
- Single envelope (`[[1, 1]]`): returns `1`.
- All envelopes have the same width (`[[5, 1], [5, 2], [5, 3]]`): sorted heights are `[3, 2, 1]`, LIS is `1`.
- Identical envelopes (`[[2, 2], [2, 2]]`): `lower_bound` replaces `2` with `2`, LIS is `1`.

## J. Correctness Explanation
1. **Valid nesting:** Every strictly increasing subsequence of heights in the sorted order also has strictly increasing widths, because any two elements with equal width have non-increasing heights (`h_1 >= h_2`), so they cannot both appear in a strictly increasing subsequence of heights.
2. **Completeness:** Any valid nesting chain `e_1 < e_2 < ... < e_k` has strictly increasing widths (`w_1 < w_2 < ... < w_k`) and strictly increasing heights (`h_1 < h_2 < ... < h_k`). Since widths are strictly increasing, their relative order in the `(w asc, h desc)`-sorted array is preserved, so their heights form a strictly increasing subsequence of length `k`.
3. Thus, the maximum nesting depth equals the LIS length of the heights after sorting.

## K. Additional Learning Information
- **Key Takeaway:** Sorting one dimension ascending and the other descending turns a 2D strict-dominance LIS problem into a standard 1D LIS problem.
- **Pattern:** P155 · Longest Increasing Subsequence / P07 · Sorting-Based Patterns.
- **Common Mistakes:** Sorting both `w` and `h` ascending (which allows `[5, 3]` and `[5, 4]` to both be picked), or using `upper_bound` instead of `lower_bound` (which allows equal heights).
- **Interview Tips:** Explain *why* descending height on equal width prevents double-counting, as interviewers frequently test this exact insight.
- **Related Concepts:** Longest Increasing Subsequence, Maximum Height by Stacking Cuboids, Box Stacking.
