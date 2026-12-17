# First Bad Version

## A. Problem Information
- **ID:** D03
- **Title:** First Bad Version
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/first-bad-version/
- **Topic(s):** D Binary Search, Interactive
- **Pattern:** P44 · Monotonic Function Search
- **Difficulty:** Easy (Level: Foundation)

---

## B. Original Information from Excel
- **Approach:** Search a monotone predicate over integers (sqrt, first bad version). Watch overflow.
- **What You Learn (Hint/Learning):** Predicate search
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **What it asks:** Given `n` versions `[1, 2, ..., n]` and an API `bool isBadVersion(int version)`, find the first bad version, minimizing the number of calls to `isBadVersion`. Once a version is bad, all subsequent versions are also bad.
- **Input / Output:**
  - Input: `int n` (plus hidden API `isBadVersion(version)`)
  - Output: `int` (the smallest version `v` in `[1, n]` for which `isBadVersion(v)` is `true`).
- **Constraints:**
  - `1 <= bad <= n <= 2^31 - 1`
- **Key Observations:**
  - The predicate `isBadVersion(v)` is monotonic over `[1, n]`: `false, ..., false, true, ..., true`.
  - Since `n` can be `2^31 - 1` (`INT_MAX`), `(lo + hi) / 2` will overflow a 32-bit signed `int`. We must use `lo + (hi - lo) / 2`.

---

## D. Intuition
This is a direct application of lower-bound binary search on the integer range `[1, n]` instead of an array. Since at least version `n` is guaranteed to be bad (`1 <= bad <= n`), the answer always lies in `[1, n]`.
- If `isBadVersion(mid)` is `true`, `mid` is a candidate for the first bad version, so we discard `(mid, hi]` by setting `hi = mid`.
- If `isBadVersion(mid)` is `false`, `mid` and all earlier versions are good, so we set `lo = mid + 1`.

---

## E. Optimal Approach
1. Initialize `lo = 1`, `hi = n`.
2. While `lo < hi`:
   - `mid = lo + (hi - lo) / 2`.
   - If `isBadVersion(mid)` is `true`, set `hi = mid`.
   - Else, set `lo = mid + 1`.
3. Return `lo`.

---

## F. C++ Solution
Uses the `[lo, hi]` lower-bound predicate template with `lo + (hi - lo) / 2` to prevent `INT_MAX` overflow.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D03_first_bad_version/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(log n)` — makes at most `ceil(log2(n))` calls to `isBadVersion`.
- **Auxiliary Space Complexity:** `O(1)` — only `lo`, `hi`, `mid`.
- **Total Space Complexity:** `O(1)`.

---

## H. Dry Run
`n = 5`, `bad = 4`:
1. `lo = 1, hi = 5`: `mid = 3`, `isBadVersion(3) = false` -> `lo = 4`.
2. `lo = 4, hi = 5`: `mid = 4`, `isBadVersion(4) = true` -> `hi = 4`.
3. `lo == hi == 4`: loop ends -> return `4`.

---

## I. Edge Cases
- `n = 1, bad = 1`: `lo = 1, hi = 1`, loop doesn't run, returns `1` with 0 API calls.
- `n = 2^31 - 1, bad = 2^31 - 1`: `lo + (hi - lo) / 2` never overflows `int`, whereas `(lo + hi) / 2` would overflow when `lo > 1`.

---

## J. Correctness Explanation
- **Loop Invariant:** The first bad version `bad` satisfies `lo <= bad <= hi`.
- Initially `1 <= bad <= n`.
- If `isBadVersion(mid)` is `true`, then `bad <= mid`, so `[lo, mid]` still contains `bad`.
- If `isBadVersion(mid)` is `false`, then `bad > mid`, so `[mid + 1, hi]` still contains `bad`.
- When `lo == hi`, the interval has size 1, so `lo == bad`.

---

## K. Additional Learning Information
- **Key Takeaway:** Binary search works on any monotonic predicate over an integer range, not just arrays.
- **Pattern:** Monotonic Function Search (P44).
- **Common Mistakes:**
  - Writing `(lo + hi) / 2`, which causes signed integer overflow when `n` is near `2^31 - 1`.
  - Using `hi = mid - 1` when `isBadVersion(mid)` is `true`, which can discard the actual first bad version.
- **Interview Tips:** Explicitly point out `lo + (hi - lo) / 2` for `n <= 2^31 - 1` — interviewers often test this problem specifically to catch overflow bugs.
- **Related Concepts:** Search Insert Position (D02), Sqrt(x) (D04).
