# C01 · Number of Sub-arrays of Size K and Average >= Threshold

## A. Problem Information
- **ID:** C01
- **Title:** Number of Sub-arrays of Size K and Average >= Threshold
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/
- **Topic(s):** Arrays, Sliding Window
- **Pattern:** P30 · Fixed-Size Sliding Window
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Build the first window, then slide: add a[i], remove a[i-k]. Handle n < k.
- **What You Learn (Hint / Learning):** Fixed window update
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an array of integers `arr` and two integers `k` and `threshold`, return the number of contiguous sub-arrays of size `k` whose average is greater than or equal to `threshold`.
- **Input / Output:**
  - Input: `vector<int>& arr`, `int k`, `int threshold`
  - Output: `int` (count of qualifying sub-arrays)
- **Constraints:**
  - $1 \le \text{arr.length} \le 10^5$
  - $1 \le \text{arr}[i] \le 10^4$
  - $1 \le k \le \text{arr.length}$
  - $0 \le \text{threshold} \le 10^4$
- **Key Observations:**
  1. Checking `sum / k >= threshold` using floating-point division can introduce precision issues; instead, use the exact integer equivalence `sum >= k * threshold`.
  2. Every sub-array of size `k` shares `k - 1` elements with the previous sub-array of size `k`.

## D. Intuition
Recomputing the sum of every `k`-element window from scratch would take $O(nk)$ time. Instead, we maintain a running sum of the current window of size `k`. When the window slides right by one position, we add the incoming element `arr[i]` and subtract the outgoing element `arr[i - k]`, updating the sum in $O(1)$ time.

## E. Optimal Approach
1. Guard against edge cases (`n < k` or `k <= 0`) by returning `0`.
2. Compute `targetSum = static_cast<long long>(k) * threshold`.
3. Sum the first `k` elements `arr[0..k-1]` into `windowSum`.
4. Initialize `count = (windowSum >= targetSum) ? 1 : 0`.
5. For `i = k` to `n - 1`:
   - Update `windowSum += arr[i] - arr[i - k]`.
   - If `windowSum >= targetSum`, increment `count`.
6. Return `count`.

**Alternatives & Trade-offs:**
- Prefix sums: $O(n)$ time and $O(n)$ extra space. Fixed-size sliding window achieves the same $O(n)$ time with $O(1)$ auxiliary space.

## F. C++ Solution
The solution computes `targetSum = k * threshold` using `long long` to avoid overflow, initializes the first window of size `k`, and slides it across `arr` in $O(n)$ time and $O(1)$ space.

See [solution.cpp](solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — each element is added once and subtracted at most once.
- **Auxiliary Space Complexity:** $O(1)$ — only scalar variables (`windowSum`, `targetSum`, `count`).
- **Total Space Complexity:** $O(n)$ — for the input array `arr`.

## H. Dry Run
Suppose `arr = [2, 2, 2, 2, 5, 5, 5, 8]`, `k = 3`, `threshold = 4`.
`targetSum = 3 * 4 = 12`.
- Initial window `[2, 2, 2]`: `windowSum = 6 < 12` -> `count = 0`.
- `i = 3`: `windowSum = 6 + 2 - 2 = 6 < 12` -> `count = 0`.
- `i = 4`: `windowSum = 6 + 5 - 2 = 9 < 12` -> `count = 0`.
- `i = 5`: `windowSum = 9 + 5 - 2 = 12 >= 12` -> `count = 1`.
- `i = 6`: `windowSum = 12 + 5 - 2 = 15 >= 12` -> `count = 2`.
- `i = 7`: `windowSum = 15 + 8 - 5 = 18 >= 12` -> `count = 3`.
Return `3`.

## I. Edge Cases
- **`n < k`:** Guard returns `0`.
- **`k = 1`:** Every element `arr[i] >= threshold` is counted.
- **`k = n`:** Only the single window `[0..n-1]` is checked.
- **`threshold = 0`:** With positive `arr[i]`, all `n - k + 1` windows qualify.
- **Large `k * threshold` or `windowSum`:** `10^5 * 10^4 = 10^9` fits in 32-bit `int`, but using `long long` guarantees safety against larger inputs.

## J. Correctness Explanation
By induction on `i >= k - 1`, `windowSum` equals $\sum_{j = i - k + 1}^{i} \text{arr}[j]$.
- Base case `i = k - 1`: `windowSum` sums `arr[0..k-1]`.
- Inductive step: adding `arr[i]` and subtracting `arr[i - k]` shifts the summed range from `[i - k, i - 1]` to `[i - k + 1, i]`.
Since $k > 0$, $\frac{\text{windowSum}}{k} \ge \text{threshold} \iff \text{windowSum} \ge k \cdot \text{threshold}$. Every window of size `k` is checked exactly once.

## K. Additional Learning Information
- **Key Takeaway:** Replace average comparisons (`sum / k >= t`) with multiplication (`sum >= k * t`) to avoid floating-point inaccuracy.
- **Pattern:** P30 · Fixed-Size Sliding Window.
- **Common Mistakes:**
  - Integer division truncation (`windowSum / k >= threshold` fails for negative values or exactness if not careful, though multiplication is always cleaner).
  - Off-by-one errors when initializing or sliding the window (`i - k` vs `i - k + 1`).
- **Interview Tips:** Mention why avoiding floating-point arithmetic is good practice and state the $O(1)$ space advantage over prefix sums.
- **Related Concepts:** Maximum Average Subarray I (LC 643), K Radius Subarray Averages (LC 2090).
