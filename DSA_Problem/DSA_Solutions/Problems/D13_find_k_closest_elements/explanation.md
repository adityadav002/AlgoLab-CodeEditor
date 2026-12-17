# D13 · Find K Closest Elements

## A. Problem Information
- **ID:** D13
- **Title:** Find K Closest Elements
- **Platform:** LeetCode (Problem 658)
- **URL:** https://leetcode.com/problems/find-k-closest-elements/
- **Topic(s):** Binary Search, Two Pointers, Sliding Window
- **Pattern:** P41 · Lower / Upper Bound
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** First index with a[i] >= x (lower) or > x (upper) using the predicate template.
- **What You Learn (Hint / Learning):** Binary search the window start
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given a sorted integer array `arr`, two integers `k` and `x`, return the `k` closest integers to `x` in the array, sorted in ascending order. An integer `a` is closer to `x` than `b` if `|a - x| < |b - x|`, or `|a - x| == |b - x|` and `a < b`.
- **Input / Output:**
  - Input: `vector<int>& arr`, `int k`, `int x`.
  - Output: `vector<int>` of length `k`.
- **Constraints:**
  - $1 \le k \le \text{arr.length} \le 10^4$
  - `arr` is sorted in ascending order
  - $-10^4 \le \text{arr}[i], x \le 10^4$
- **Key Observations:**
  - Because `arr` is sorted, the `k` closest elements must form a **contiguous subarray** of length `k`: `arr[lo .. lo + k - 1]`.
  - Finding the answer reduces to finding the optimal starting index `lo` in `[0, n - k]`.

## D. Intuition
Consider a candidate window starting at `mid`: `arr[mid .. mid + k - 1]`, and compare it with the next window `arr[mid + 1 .. mid + k]`. The two windows differ only in `arr[mid]` versus `arr[mid + k]`.
- If `arr[mid + k]` is strictly closer to `x` than `arr[mid]`, i.e. `x - arr[mid] > arr[mid + k] - x`, then shifting the window right is strictly better, so `lo` must be at least `mid + 1`.
- Otherwise (`x - arr[mid] <= arr[mid + k] - x`), `arr[mid]` is at least as close (and smaller on ties), so the optimal start is at most `mid`.

Using `x - arr[mid] > arr[mid + k] - x` without `abs()` automatically handles cases where `x < arr[mid]` (left side negative, right side positive $\implies$ `false`, shift left) or `x > arr[mid + k]` (left side positive, right side negative $\implies$ `true`, shift right), as well as duplicate values!

## E. Optimal Approach
1. Initialize `lo = 0`, `hi = n - k`.
2. While `lo < hi`:
   - `mid = lo + (hi - lo) / 2`.
   - If `x - arr[mid] > arr[mid + k] - x`, set `lo = mid + 1`.
   - Else, set `hi = mid`.
3. Return `vector<int>(arr.begin() + lo, arr.begin() + lo + k)`.

**Alternatives / Trade-offs:**
- Two pointers shrinking from `[0, n - 1]` takes $O(n - k)$ time.
- Binary search on the window start takes $O(\log(n - k) + k)$ time, which is optimal.

## F. C++ Solution
The solution implements binary search on the window start in `Solution::findClosestElements` using `<vector>`.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D13_find_k_closest_elements/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(\log(n - k) + k)$ — $O(\log(n - k))$ for binary search and $O(k)$ to construct the output slice.
- **Auxiliary Space Complexity:** $O(1)$ excluding the output vector (or $O(k)$ including output).
- **Total Space Complexity:** $O(n + k)$.

## H. Dry Run
Input: `arr = [1, 2, 3, 4, 5]`, `k = 4`, `x = 3` ($n = 5$)
1. `lo = 0, hi = 5 - 4 = 1`.
2. `mid = 0`. Compare `x - arr[0] = 3 - 1 = 2` vs `arr[4] - x = 5 - 3 = 2`.
   `2 > 2` is `false` $\implies$ `hi = 0`.
3. Loop ends (`lo == hi == 0`). Return `arr[0..3] = [1, 2, 3, 4]`.

## I. Edge Cases
- **`x <= arr[0]`:** `x - arr[mid] <= 0 <= arr[mid + k] - x`, so `hi` shrinks to `0`, returning the first `k` elements.
- **`x >= arr[n - 1]`:** `x - arr[mid] >= 0 >= arr[mid + k] - x` (strictly greater unless equal), shifting `lo` to `n - k`.
- **All elements equal (`[1, 1, 1, 1]`):** `x - 1 > 1 - x` is `false` when `x <= 1` (gives index 0) and `true` when `x > 1` (any window is identical).
- **`k == n`:** `lo = 0, hi = 0`, returns the entire array.

## J. Correctness Explanation
Let $f(i) = (x - \text{arr}[i]) - (\text{arr}[i + k] - x) = 2x - \text{arr}[i] - \text{arr}[i + k]$.
Since `arr` is sorted non-decreasingly, both `arr[i]` and `arr[i + k]` are non-decreasing in $i$, so $f(i)$ is **non-increasing** in $i$.
Therefore, the predicate $f(i) \le 0$ is monotone (`false, false, ..., true, true`). Binary search finds the smallest index $i \in [0, n - k]$ such that $f(i) \le 0$ (or $n - k$ if none), which is the unique optimal window start respecting tie-breaking toward smaller values.

## K. Additional Learning Information
- **Key Takeaway:** When selecting a contiguous window of size `k` in a sorted array, binary search the window's left boundary instead of finding `x` and expanding outward.
- **Pattern:** `P41 · Lower / Upper Bound` (monotone predicate on window start).
- **Common Mistakes:** Using `abs(x - arr[mid]) > abs(arr[mid + k] - x)` — this fails when `arr[mid] == arr[mid + k]` and `x > arr[mid + k]`, because `abs` gives `false` and moves left instead of right!
- **Interview Tips:** Explicitly explain why `x - arr[mid] > arr[mid + k] - x` without `abs()` is critical for duplicate elements.
- **Related Concepts:** Lower/upper bound, sliding window.
