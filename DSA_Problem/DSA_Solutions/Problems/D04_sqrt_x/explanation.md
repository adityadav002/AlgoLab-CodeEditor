# Sqrt(x)

## A. Problem Information
- **ID:** D04
- **Title:** Sqrt(x)
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/sqrtx/
- **Topic(s):** D Binary Search, Math
- **Pattern:** P44 · Monotonic Function Search
- **Difficulty:** Easy (Level: Easy)

---

## B. Original Information from Excel
- **Approach:** Search a monotone predicate over integers (sqrt, first bad version). Watch overflow.
- **What You Learn (Hint/Learning):** Search the answer space
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **What it asks:** Given a non-negative integer `x`, compute and return the square root of `x`, rounded **down** to the nearest integer. Built-in exponent/sqrt functions (`pow`, `sqrt`) are not allowed.
- **Input / Output:**
  - Input: `int x`
  - Output: `int` (`floor(sqrt(x))`).
- **Constraints:**
  - `0 <= x <= 2^31 - 1`
- **Key Observations:**
  - We want the largest non-negative integer `k` such that `k^2 <= x`.
  - For `x >= 2`, `floor(sqrt(x)) <= x / 2`, so the search space can be narrowed to `[1, x / 2]`.
  - Computing `mid * mid` in 32-bit `int` overflows when `mid >= 46341`; using `long long` (`1LL * mid * mid`) avoids overflow cleanly.

---

## D. Intuition
The function `f(k) = k^2` is strictly increasing for `k >= 0`. Therefore, the predicate `k^2 <= x` is `true` up to `floor(sqrt(x))` and `false` thereafter.
We can binary search `[1, x / 2]` for the largest `mid` where `mid^2 <= x`:
- Whenever `mid^2 <= x`, `mid` is a valid candidate (`ans = mid`) and we try larger values (`lo = mid + 1`).
- Whenever `mid^2 > x`, `mid` is too large, so we search smaller values (`hi = mid - 1`).

---

## E. Optimal Approach
1. Handle `x < 2` directly by returning `x` (`0 -> 0`, `1 -> 1`).
2. Initialize `lo = 1`, `hi = x / 2`, `ans = 1`.
3. While `lo <= hi`:
   - `mid = lo + (hi - lo) / 2`.
   - Compute `sq = 1LL * mid * mid`.
   - If `sq == x`, return `mid`.
   - If `sq < x`, update `ans = mid` and set `lo = mid + 1`.
   - Else, set `hi = mid - 1`.
4. Return `ans`.

**Alternatives / Trade-offs:**
- Comparing `mid <= x / mid` avoids `long long` entirely (as long as `mid > 0`). Using `1LL * mid * mid` is equally fast on 64-bit systems and very readable.
- Newton's method also converges in `O(log x)` iterations, though binary search is simpler to prove and free of floating-point concerns.

---

## F. C++ Solution
Binary searches `[1, x / 2]` using `1LL * mid * mid` to prevent 32-bit integer overflow.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D04_sqrt_x/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(log x)` — search space `[1, x / 2]` halves each step.
- **Auxiliary Space Complexity:** `O(1)` — constant extra variables.
- **Total Space Complexity:** `O(1)`.

---

## H. Dry Run
`x = 8`:
1. `lo = 1, hi = 4, ans = 1`: `mid = 2`, `sq = 4 < 8` -> `ans = 2`, `lo = 3`.
2. `lo = 3, hi = 4`: `mid = 3`, `sq = 9 > 8` -> `hi = 2`.
3. `lo = 3 > hi = 2`: loop ends -> return `ans = 2`.

---

## I. Edge Cases
- `x = 0`: returns `0`.
- `x = 1`: returns `1`.
- `x = 2147483647` (`2^31 - 1`): `hi = 1073741823`, `mid` reaches `46340` (`46340^2 = 2147395600 <= 2^31 - 1`), `1LL * mid * mid` prevents overflow and returns `46340`.

---

## J. Correctness Explanation
- **Invariant:** `ans` always stores the largest tested value with `ans^2 <= x`, and the true answer `k*` lies in `[ans, hi]` (or has already been found).
- Every time `sq < x`, `ans` moves up to `mid` and `[lo, mid]` is discarded; every time `sq > x`, `[mid, hi]` is discarded because `k^2 > x` for all `k >= mid`.
- When `lo > hi`, all integers in `[1, hi]` have been verified `<= x` (max is `ans`), and `hi + 1` has been verified `> x` (or `ans == hi`), so `ans == floor(sqrt(x))`.

---

## K. Additional Learning Information
- **Key Takeaway:** Binary search on the answer space works whenever you can test a candidate answer in `O(1)` (or `O(n)`) and the feasibility predicate is monotonic.
- **Pattern:** Monotonic Function Search (P44).
- **Common Mistakes:**
  - `int sq = mid * mid` causing signed integer overflow (undefined behavior in C++).
  - Returning `lo` instead of `hi` / `ans` when rounding down.
- **Interview Tips:** Mention both `1LL * mid * mid` and `mid <= x / mid` as ways to avoid overflow.
- **Related Concepts:** Valid Perfect Square (D05), Pow(x, n).
