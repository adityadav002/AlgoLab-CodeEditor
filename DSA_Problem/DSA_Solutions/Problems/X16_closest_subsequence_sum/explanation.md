# X16 · Closest Subsequence Sum

## A. Problem Information
- **ID:** X16 (Num ID: 338)
- **Title:** Closest Subsequence Sum
- **Platform:** LeetCode ([Problem 1755](https://leetcode.com/problems/closest-subsequence-sum/))
- **Topic(s):** Array, Two Pointers, Dynamic Programming, Bit Manipulation, Meet in the Middle
- **Pattern:** P199 · Meet in the Middle
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Split n~40 into two halves, enumerate each, combine with sorting + two pointers.
- **What You Learn:** Meet in the middle
- **Complexity:** O(2^(n/2))
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `nums` and an integer `goal`, choose a subsequence of `nums` (including the empty subsequence with sum `0`) such that `abs(sum - goal)` is minimized, and return that minimum absolute difference.

- **Constraints:**
  - $1 \le \text{nums.length} \le 40$
  - $-10^7 \le \text{nums}[i] \le 10^7$
  - $-10^9 \le \text{goal} \le 10^9$
- **Key Observations:**
  - $n \le 40$ makes $O(2^n)$ impossible ($2^{40} \approx 10^{12}$), and value range $\pm 10^7$ makes DP over sums impossible.
  - However, $2^{n/2} \le 2^{20} \approx 10^6$, which is easily feasible!

## D. Intuition
Use **Meet in the Middle**: split `nums` into two halves of size $\le 20$. Enumerate all $2^{n_1}$ subset sums of the left half and all $2^{n_2}$ subset sums of the right half. Sort both lists of subset sums. Then use **two pointers** (`i` at the start of `leftSums`, `j` at the end of `rightSums`) to find the pair `(leftSums[i], rightSums[j])` whose sum is closest to `goal`.

## E. Optimal Approach
1. Split `nums` at `mid = n / 2` into `[0, mid)` and `[mid, n)`.
2. Generate `leftSums` and `rightSums` iteratively using `long long` (starting from `{0}`, doubling the vector for each element).
3. Sort `leftSums` and `rightSums` in ascending order.
4. Initialize `i = 0`, `j = rightSums.size() - 1`, `best = abs(goal)`.
5. While `i < leftSums.size() && j >= 0`:
   - `sum = leftSums[i] + rightSums[j]`
   - Update `best = min(best, abs(sum - goal))`; if `best == 0`, return `0`.
   - If `sum < goal`, increment `i` to increase `sum`; else decrement `j` to decrease `sum`.
6. Return `best`.
7. **Alternatives & Trade-offs:**
   - *Binary search instead of two pointers:* Sort only `rightSums` and binary search `goal - leftSums[i]` for each `leftSums[i]`. Both are $O(2^{n/2} \cdot n)$ / $O(n \cdot 2^{n/2})$ overall, though two pointers avoids $2^{n/2}$ binary searches.

## F. C++ Solution
Implemented using Meet in the Middle + sorting + two pointers in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X16_closest_subsequence_sum/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \cdot 2^{n/2})$ — Generating subset sums takes $O(2^{n/2})$, sorting arrays of size $2^{n/2}$ takes $O(2^{n/2} \log(2^{n/2})) = O(n \cdot 2^{n/2})$, and the two-pointer scan takes $O(2^{n/2})$.
- **Auxiliary Space:** $O(2^{n/2})$ — To store `leftSums` and `rightSums` (each at most $2^{20} \approx 10^6$ `long long`s).
- **Total Space:** $O(2^{n/2})$.

## H. Dry Run
`nums = [5, -7, 3, 5]`, `goal = 6`
- `left = [5, -7]` -> `leftSums` sorted: `[-7, -2, 0, 5]`
- `right = [3, 5]` -> `rightSums` sorted: `[0, 3, 5, 8]`
- Two pointers (`i = 0`, `j = 3`):
  - `(-7) + 8 = 1 < 6` -> `best = 5`, `++i`
  - `(-2) + 8 = 6 == 6` -> `best = 0`, return `0`.

## I. Edge Cases
- `n = 1`: `leftSums = [0]`, `rightSums = [0, nums[0]]`, tests both empty (`0`) and `[nums[0]]`.
- `goal = 0`: empty subsequence always gives `0`, so `best` starts at `abs(goal)` and immediately matches `0 + 0 = 0`.
- Large `goal` ($\pm 10^9$) and sums: `long long` prevents signed 32-bit overflow when computing `sum - goal` (e.g., `4e8 - (-1e9) = 1.4e9`, or if sums were larger).

## J. Correctness Explanation
Every subsequence of `nums` is uniquely formed by choosing a subset from `[0, mid)` and a subset from `[mid, n)`, so every valid subsequence sum appears as `leftSums[i] + rightSums[j]`. Because `leftSums` and `rightSums` are sorted ascending, if `leftSums[i] + rightSums[j] < goal`, no `j' < j` can get closer to `goal` with `i` (they are even smaller), so advancing `i` is safe. Symmetrically, if `sum >= goal`, decrementing `j` is safe. Thus the two-pointer scan never skips an optimal pair.

## K. Additional Learning Information
- **Key Takeaway:** When $n \approx 40$ and DP over values is infeasible, Meet in the Middle reduces $2^n$ to $2^{n/2}$.
- **Pattern:** P199 · Meet in the Middle.
- **Common Mistakes:**
  - Using `int` for `sum - goal` when `goal` can be $-10^9$ and `sum` could be large, risking overflow.
  - Forgetting that the empty subsequence (sum `0`) is valid (automatically included by seeding `{0}`).
- **Interview Tips:** Mention that you can optimize `buildSubsetSums` + `sort` to $O(2^{n/2})$ by merging two sorted lists (`sums` and `sums + val`) at each step, removing the $\log(2^{n/2})$ sorting factor.
- **Related Concepts:** Partition Array Into Two Arrays to Minimize Sum Difference (LC 2035), 4Sum II (LC 454).
