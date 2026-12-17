# Valid Perfect Square

## A. Problem Information
- **ID:** D05
- **Title:** Valid Perfect Square
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/valid-perfect-square/
- **Topic(s):** D Binary Search, Math
- **Pattern:** P44 · Monotonic Function Search
- **Difficulty:** Easy (Level: Easy)

---

## B. Original Information from Excel
- **Approach:** Search a monotone predicate over integers (sqrt, first bad version). Watch overflow.
- **What You Learn (Hint/Learning):** Monotonic check
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **What it asks:** Given a positive integer `num`, return `true` if `num` is a perfect square (`num == k * k` for some integer `k`), and `false` otherwise, without using any built-in library function such as `sqrt`.
- **Input / Output:**
  - Input: `int num`
  - Output: `bool`
- **Constraints:**
  - `1 <= num <= 2^31 - 1`
- **Key Observations:**
  - For `num >= 2`, any integer `k` with `k^2 == num` satisfies `1 <= k <= num / 2`.
  - Since `k^2` is strictly increasing for `k >= 1`, we can binary search `[1, num / 2]` for an exact match `mid^2 == num`.
  - `1LL * mid * mid` prevents 32-bit signed integer overflow.

---

## D. Intuition
Instead of checking `1^2, 2^2, 3^2, ...` linearly (`O(sqrt(num))`), exploit the monotonicity of `f(k) = k^2`:
- If `mid^2 == num`, `num` is a perfect square (`true`).
- If `mid^2 < num`, any square root must be larger than `mid` (`lo = mid + 1`).
- If `mid^2 > num`, any square root must be smaller than `mid` (`hi = mid - 1`).
If the search range becomes empty, no integer `k` satisfies `k^2 == num`.

---

## E. Optimal Approach
1. If `num == 1`, return `true`.
2. Initialize `lo = 1`, `hi = num / 2`.
3. While `lo <= hi`:
   - `mid = lo + (hi - lo) / 2`.
   - `sq = 1LL * mid * mid`.
   - If `sq == num`, return `true`.
   - If `sq < num`, set `lo = mid + 1`.
   - Else, set `hi = mid - 1`.
4. Return `false`.

**Alternatives / Trade-offs:**
- Summing odd numbers `1 + 3 + 5 + ...` takes `O(sqrt(num))` time, which is much slower than `O(log num)` binary search when `num` is near `2^31 - 1`.

---

## F. C++ Solution
Standard binary search over `[1, num / 2]` checking `1LL * mid * mid == num`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D05_valid_perfect_square/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(log num)` — halves the search space each iteration.
- **Auxiliary Space Complexity:** `O(1)` — constant extra variables.
- **Total Space Complexity:** `O(1)`.

---

## H. Dry Run
`num = 16`:
1. `lo = 1, hi = 8`: `mid = 4`, `sq = 16 == 16` -> return `true`.

`num = 14`:
1. `lo = 1, hi = 7`: `mid = 4`, `sq = 16 > 14` -> `hi = 3`.
2. `lo = 1, hi = 3`: `mid = 2`, `sq = 4 < 14` -> `lo = 3`.
3. `lo = 3, hi = 3`: `mid = 3`, `sq = 9 < 14` -> `lo = 4`.
4. `lo = 4 > hi = 3`: loop ends -> return `false`.

---

## I. Edge Cases
- `num = 1`: handled explicitly (or by `hi = 1`), returns `true`.
- `num = 2`, `3`: returns `false`.
- `num = 2147395600` (`46340^2`): `1LL * mid * mid` avoids overflow and returns `true`.
- `num = 2147483647` (`2^31 - 1`): returns `false` without overflow.

---

## J. Correctness Explanation
- **Loop Invariant:** If an integer `k` with `k^2 == num` exists, then `k` lies in `[lo, hi]`.
- Because `k^2` is strictly increasing on positive integers, `mid^2 < num` rules out `[lo, mid]` and `mid^2 > num` rules out `[mid, hi]`.
- When `lo > hi`, no such integer `k` exists, so `false` is guaranteed correct.

---

## K. Additional Learning Information
- **Key Takeaway:** Exact-match binary search over a monotonic function `f(k) = k^2` finds integer roots in `O(log n)` time.
- **Pattern:** Monotonic Function Search (P44).
- **Common Mistakes:**
  - Multiplying `mid * mid` as `int`, causing overflow for `mid >= 46341`.
  - Using `hi = num / 2` without handling `num == 1` (since `1 / 2 == 0 < lo = 1`).
- **Interview Tips:** Mention why `num / 2` is a valid upper bound for `num >= 2` (`(num / 2)^2 >= num` for `num >= 4`, and for `2, 3` `num / 2 = 1` is still >= `sqrt(num)` floored).
- **Related Concepts:** Sqrt(x) (D04), Sum of Square Numbers.
