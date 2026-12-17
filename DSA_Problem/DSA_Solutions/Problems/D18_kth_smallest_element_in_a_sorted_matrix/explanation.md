# D18 · Kth Smallest Element in a Sorted Matrix

## A. Problem Information
- **ID:** D18
- **Title:** Kth Smallest Element in a Sorted Matrix
- **Platform:** LeetCode (Problem 378)
- **URL:** https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/
- **Topic(s):** Binary Search, Matrix, Heap
- **Pattern:** P43 · Binary Search on Answer (Secondary: P111 · Kth Largest / Smallest)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Define a monotone feasible(x); search the answer range; set lo/hi from the data; check feasibility greedily.
- **What You Learn (Hint / Learning):** Count-<=-mid search
- **Complexity:** O(log R * check)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an $n \times n$ matrix where each row and each column is sorted in ascending (non-decreasing) order, return the `k`-th smallest element in the matrix (1-indexed). You must find a solution with a memory complexity better than $O(n^2)$.
- **Input / Output:**
  - Input: `vector<vector<int>>& matrix`, `int k`.
  - Output: `int` — the `k`-th smallest value.
- **Constraints:**
  - $n == \text{matrix.length} == \text{matrix}[i].\text{length}$
  - $1 \le n \le 300$
  - $-10^9 \le \text{matrix}[i][j] \le 10^9$
  - $1 \le k \le n^2$
- **Key Observations:**
  - The minimum value is `matrix[0][0]` and the maximum value is `matrix[n - 1][n - 1]`.
  - For any value `x`, we can count how many elements in the matrix are $\le x$ in $O(n)$ time using a staircase walk from bottom-left `(n - 1, 0)`.

## D. Intuition
We want the smallest value `x` such that `countLessOrEqual(x) >= k`.
Notice two things:
1. `countLessOrEqual(x)` is monotonically non-decreasing in `x`, so we can binary search on the **value range** `[matrix[0][0], matrix[n - 1][n - 1]]`.
2. Even though `mid` might not be an element in the matrix, the **smallest** `x` with `count(x) >= k` is guaranteed to be an element actually present in the matrix (if `x` were not in the matrix, `count(x - 1)` would equal `count(x) >= k`, so `x` wouldn't be the smallest!).

## E. Optimal Approach
1. Set `lo = matrix[0][0]`, `hi = matrix[n - 1][n - 1]` (using `long long` to prevent any arithmetic overflow with negative/large values).
2. Define `countLessOrEqual(target)`:
   - Start at `(r = n - 1, c = 0)`.
   - While `r >= 0 && c < n`:
     - If `matrix[r][c] <= target`, all elements `matrix[0..r][c]` in column `c` are $\le \text{target}$, so add `r + 1` to `count` and move right (`++c`).
     - Else move up (`--r`).
3. Binary search while `lo < hi`:
   - `mid = lo + (hi - lo) / 2` (note: in C++, `/` truncates toward zero, which for negative `lo + (hi - lo) / 2` is safe because `hi - lo >= 0`, so `lo <= mid < hi`).
   - If `countLessOrEqual(mid) < k`, set `lo = mid + 1`; else `hi = mid`.
4. Return `static_cast<int>(lo)`.

**Alternatives / Trade-offs:**
- Min-heap merging `min(n, k)` sorted rows takes $O(k \log n)$ time and $O(n)$ space. Value-range binary search takes $O(n \log(\max - \min))$ time and $O(1)$ auxiliary space, which is faster when $k$ is close to $n^2$ and meets $O(1)$ extra memory.

## F. C++ Solution
The solution implements value-range binary search with $O(n)$ staircase counting in `Solution::kthSmallest` using `<vector>`.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D18_kth_smallest_element_in_a_sorted_matrix/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log(M - m))$, where $M = \text{matrix}[n-1][n-1]$ and $m = \text{matrix}[0][0]$ ($\log_2(2 \cdot 10^9) \approx 31$ iterations, each $O(n)$).
- **Auxiliary Space Complexity:** $O(1)$.
- **Total Space Complexity:** $O(n^2)$ for the input matrix.

## H. Dry Run
Input: `matrix = [[1, 5, 9], [10, 11, 13], [12, 13, 15]]`, `k = 8`
1. `lo = 1, hi = 15`.
2. `mid = 8`: `count(8) = 2` (`1, 5`) $< 8 \implies$ `lo = 9`.
3. `mid = 12`: `count(12) = 6` (`1, 5, 9, 10, 11, 12`) $< 8 \implies$ `lo = 13`.
4. `mid = 14`: `count(14) = 8` (`1, 5, 9, 10, 11, 12, 13, 13`) $\ge 8 \implies$ `hi = 14`.
5. `mid = 13`: `count(13) = 8 >= 8` $\implies$ `hi = 13`.
6. `lo == hi == 13` $\implies$ return `13`.

## I. Edge Cases
- **Negative values (`matrix[0][0] = -10^9, matrix[n-1][n-1] = 10^9`):** `long long` prevents overflow; `lo + (hi - lo) / 2` guarantees `lo <= mid < hi` even when `lo < 0`.
- **Duplicate elements:** `countLessOrEqual` counts all duplicates $\le \text{mid}$, so if `13` appears at ranks 7 and 8, `count(12) = 6 < 8` and `count(13) = 8 >= 8`, returning `13`.
- **$1 \times 1$ matrix:** `lo == hi`, returns `matrix[0][0]`.

## J. Correctness Explanation
Let $C(x)$ be the number of matrix entries $\le x$. $C(x)$ is a non-decreasing step function that jumps only at values present in `matrix`. If $v$ is the $k$-th smallest element in `matrix`, then $C(v - 1) < k \le C(v)$. Thus, $v$ is the **minimum** integer $x$ satisfying $C(x) \ge k$. Binary search on `[matrix[0][0], matrix[n-1][n-1]]` finds the exact minimum $x$ with $C(x) \ge k$, which must be $v$.

## K. Additional Learning Information
- **Key Takeaway:** To find the $k$-th smallest element without flattening, binary search the value space and count elements $\le \text{mid}$.
- **Pattern:** `P43 · Binary Search on Answer` + `P111 · Kth Largest / Smallest`.
- **Common Mistakes:** Using `(lo + hi) / 2` with negative numbers (truncates toward zero instead of floor, breaking `lo <= mid < hi` when `lo + hi < 0`), or thinking `mid` might not be in the matrix at termination.
- **Interview Tips:** Explain clearly why the smallest `x` with `count(x) >= k` is guaranteed to exist in the matrix.
- **Related Concepts:** Search a 2D Matrix II (D12), Find K-th Smallest Pair Distance.
