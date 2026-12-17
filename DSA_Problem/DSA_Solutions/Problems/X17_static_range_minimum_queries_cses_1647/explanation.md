# X17 · Static Range Minimum Queries (CSES 1647)

## A. Problem Information
- **ID:** X17 (Num ID: 339)
- **Title:** Static Range Minimum Queries (CSES 1647)
- **Platform:** CSES ([Task 1647](https://cses.fi/problemset/task/1647))
- **Topic(s):** Range Queries, Sparse Table, RMQ
- **Pattern:** P192 · Sparse Table
- **Difficulty:** n/a

## B. Original Information from Excel
- **Approach:** Precompute 2^k-length range answers for O(1) idempotent range queries (min/max).
- **What You Learn:** Sparse table
- **Complexity:** O(n log n) build, O(1) query
- **Link Note:** CSES link written from memory - verify it opens
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an immutable array of $n$ integers $x_1, x_2, \dots, x_n$ and $q$ queries $[a, b]$ (1-indexed), output the minimum value in the range $[a, b]$ for each query.

- **Input:**
  - Line 1: $n$ and $q$
  - Line 2: $n$ integers $x_1, \dots, x_n$
  - Next $q$ lines: $a$ and $b$ ($1 \le a \le b \le n$)
- **Output:** $q$ lines, each containing the minimum value in $[a, b]$.
- **Constraints:**
  - $1 \le n, q \le 2 \cdot 10^5$
  - $1 \le x_i \le 10^9$
  - Time limit: 1.00 s, Memory limit: 512 MB.
- **Key Observations:**
  - The array is static (no updates), and `min` is **idempotent** ($\min(x, x) = x$).
  - Therefore, overlapping two intervals of length $2^k$ that cover $[l, r]$ yields the exact range minimum in $O(1)$.

## D. Intuition
Precompute `st[k][i]` = minimum of the subarray of length $2^k$ starting at index `i` (`[i, i + 2^k - 1]`). Any query `[l, r]` of length `len = r - l + 1` can be covered by two overlapping blocks of size $2^k$ where $k = \lfloor \log_2(\text{len}) \rfloor$:
- Left block: `[l, l + 2^k - 1]` -> `st[k][l]`
- Right block: `[r - 2^k + 1, r]` -> `st[k][r - 2^k + 1]`
Because `min` is idempotent, overlapping elements in the middle do not affect the minimum.

## E. Optimal Approach
1. Precompute `lg[1..n]` where `lg[i] = lg[i / 2] + 1` (`lg[1] = 0`).
2. Read the $n$ values directly into `st[0][0..n-1]`.
3. For `k = 1` to `lg[n]`:
   - For `i = 0` to `n - 2^k`:
     - `st[k][i] = min(st[k - 1][i], st[k - 1][i + 2^(k-1)])`.
4. For each query `(a, b)`:
   - Convert to 0-indexed `l = a - 1`, `r = b - 1`.
   - `k = lg[r - l + 1]`.
   - Output `min(st[k][l], st[k][r - (1 << k) + 1])`.
5. **Alternatives & Trade-offs:**
   - *Segment Tree:* $O(n)$ build and $O(\log n)$ per query; supports updates, whereas Sparse Table is $O(1)$ per query for static idempotent queries.

## F. C++ Solution
Implemented as a complete standalone C++17 program with fast I/O and Sparse Table in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X17_static_range_minimum_queries_cses_1647/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n + q)$ — $O(n \log n)$ to build the Sparse Table and $O(1)$ per query.
- **Auxiliary Space:** $O(n \log n)$ — For `st` of size $\approx 18 \times 2 \cdot 10^5$ ints ($\approx 14.4$ MB, well within 512 MB).
- **Total Space:** $O(n \log n)$.

## H. Dry Run
Array (0-indexed): `[3, 2, 4, 5, 1, 1, 5, 3]` ($n = 8$)
- `st[0] = [3, 2, 4, 5, 1, 1, 5, 3]`
- `st[1] = [2, 2, 4, 1, 1, 1, 3]`
- `st[2] = [2, 1, 1, 1, 1]`
- `st[3] = [1]`
Query `[a=2, b=4]` -> 0-indexed `[l=1, r=3]`, `len = 3`, `k = lg[3] = 1`:
- `min(st[1][1], st[1][3 - 2 + 1]) = min(st[1][1], st[1][2]) = min(2, 4) = 2`.

## I. Edge Cases
- Single-element query `a == b`: `len = 1`, `k = 0`, `min(st[0][l], st[0][l]) = st[0][l]`.
- Full-array query `[1, n]`: `k = lg[n]`, `r - (1 << k) + 1 >= 0`, covers `[0, n - 1]`.
- `n = 1`: `maxLog = 1`, `k` loop does not execute, queries use `st[0][0]`.

## J. Correctness Explanation
Since $2^k \le r - l + 1 < 2^{k+1}$ for $k = \lfloor \log_2(r - l + 1) \rfloor$, we have:
- `l + 2^k - 1 <= r` (left block stays inside `[l, r]`),
- `r - 2^k + 1 >= l` (right block stays inside `[l, r]`), and
- `(l + 2^k - 1) >= (r - 2^k + 1) - 1` (the two blocks cover every index in `[l, r]` without any gap).
Because `min` is associative, commutative, and idempotent, taking the minimum of the two overlapping blocks equals the minimum of `[l, r]`.

## K. Additional Learning Information
- **Key Takeaway:** Sparse Table gives $O(1)$ range minimum/maximum/GCD queries on static arrays by exploiting idempotence.
- **Pattern:** P192 · Sparse Table.
- **Common Mistakes:**
  - Forgetting `std::ios::sync_with_stdio(false); std::cin.tie(nullptr);` on CSES with $2 \cdot 10^5$ queries, which can cause TLE.
  - Using `std::endl` instead of `'\n'` (flushing $2 \cdot 10^5$ times causes TLE).
  - Off-by-one when converting 1-indexed `[a, b]` to 0-indexed `[l, r]`.
- **Interview Tips:** Note that Sparse Table only gives $O(1)$ for *idempotent* operations (`min`, `max`, `gcd`, `&`, `|`); non-idempotent operations like `sum` require $O(\log n)$ per query (or simple prefix sums for static arrays).
- **Related Concepts:** Static Range Sum Queries (CSES 1646), Dynamic Range Minimum Queries (CSES 1649).
