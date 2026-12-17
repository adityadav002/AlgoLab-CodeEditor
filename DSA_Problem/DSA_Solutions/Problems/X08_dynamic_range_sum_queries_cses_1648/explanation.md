# Dynamic Range Sum Queries (CSES 1648)

## A. Problem Information
- **ID:** X08
- **Title:** Dynamic Range Sum Queries (CSES 1648)
- **Platform:** CSES
- **URL:** https://cses.fi/problemset/task/1648
- **Topic(s):** Fenwick Tree (Binary Indexed Tree), Range Queries
- **Pattern:** P191 · Fenwick Tree (BIT)
- **Difficulty:** n/a (Medium)

## B. Original Information from Excel
- **Approach:** 1-indexed prefix sums with point updates; pair with coordinate compression for counting problems.
- **What You Learn (Hint/Learning):** Fenwick tree practice
- **Complexity:** O(log n)
- **Link Note:** CSES link written from memory - verify it opens
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an array of $n$ integers ($1$-indexed), process $q$ queries of two types:
1. `1 k u`: Update the value at position $k$ to $u$.
2. `2 a b`: Print the sum of values in the range $[a, b]$.

- **Input:**
  - First line: $n$ and $q$ ($1 \le n, q \le 2 \cdot 10^5$).
  - Second line: $x_1, x_2, \dots, x_n$ ($1 \le x_i \le 10^9$).
  - Next $q$ lines: queries (`1 k u` with $1 \le k \le n, 1 \le u \le 10^9$, or `2 a b` with $1 \le a \le b \le n$).
- **Output:** For each type `2` query, print the range sum on its own line.
- **Key Observations:**
  - The maximum possible sum is $2 \cdot 10^5 \times 10^9 = 2 \cdot 10^{14}$, which overflows 32-bit signed `int`; 64-bit `long long` is mandatory.
  - Queries are already $1$-indexed, matching a Fenwick Tree (BIT) directly.

## D. Intuition
A Fenwick Tree maintains partial sums over power-of-two blocks in $O(\log n)$ per update and query. Since type `1` queries *set* `arr[k] = u` (rather than adding `u`), we keep `arr[1..n]` alongside the BIT so we can compute `delta = u - arr[k]` and add `delta` to the BIT.

## E. Optimal Approach
1. Read $n, q$ and $1$-indexed `arr[1..n]` using fast I/O (`ios::sync_with_stdio(false); cin.tie(nullptr);`).
2. Build the `FenwickTree` in $O(n)$ time by adding `arr[i]` to `bit[i]` and propagating `bit[i]` to `i + (i & -i)`.
3. For query `1 k u`: compute `delta = u - arr[k]`, update `arr[k] = u`, and call `bit.add(k, delta)` in $O(\log n)$.
4. For query `2 a b`: compute `bit.prefixSum(b) - bit.prefixSum(a - 1)` in $O(\log n)$ and print with `'\n'`.

**Alternative / Trade-off:**
- A Segment Tree also runs in $O(n + q \log n)$ time, but uses $2\times$–$4\times$ more memory and is slightly slower in practice for pure point-update + range-sum queries.

## F. C++ Solution
- Standalone C++17 program using a 64-bit `FenwickTree` with $O(n)$ construction and fast I/O.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X08_dynamic_range_sum_queries_cses_1648/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n + q \log n)$ total ($O(n)$ build, $O(\log n)$ per query).
- **Auxiliary Space Complexity:** $O(n)$ for `arr` and `bit`.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input:
```
8 4
3 2 4 5 1 1 5 3
2 1 4
2 5 6
1 3 1
2 1 4
```
- Initial `arr = [0, 3, 2, 4, 5, 1, 1, 5, 3]`.
- `2 1 4`: `prefixSum(4) - prefixSum(0) = 14 - 0 = 14`.
- `2 5 6`: `prefixSum(6) - prefixSum(4) = 16 - 14 = 2`.
- `1 3 1`: `delta = 1 - 4 = -3`, `arr[3] = 1`, `bit.add(3, -3)`.
- `2 1 4`: `prefixSum(4) - prefixSum(0) = 11 - 0 = 11`.

## I. Edge Cases
- **$n = 1$:** Single element, `a = b = k = 1`, `prefixSum(0) == 0`.
- **Large values ($x_i = 10^9, n = 2 \cdot 10^5$):** `long long` prevents 32-bit integer overflow.
- **Large I/O ($q = 2 \cdot 10^5$):** `'\n'` instead of `std::endl` avoids flushing on every line.

## J. Correctness Explanation
By maintaining `arr[k]` equal to the current value at position `k`, every `1 k u` query translates a replacement into an additive `delta = u - arr[k]`. The Fenwick Tree invariant guarantees `bit.prefixSum(x)` equals $\sum_{i=1}^{x} \text{arr}[i]$, so `prefixSum(b) - prefixSum(a - 1)` is always $\sum_{i=a}^{b} \text{arr}[i]$.

## K. Additional Learning Information
- **Key Takeaway:** Always use `long long` for CSES range sum problems and store the base array when handling point-assignment updates (`arr[k] = u`) with a Fenwick Tree.
- **Pattern:** Fenwick Tree (Binary Indexed Tree).
- **Common Mistakes:**
  - Using `int` instead of `long long` (overflows when sum exceeds $2^{31}-1$).
  - Calling `bit.add(k, u)` instead of `bit.add(k, u - arr[k])`.
  - Using `std::endl` in a $2 \cdot 10^5$ query loop, causing TLE.
- **Interview Tips:** Know how to build a BIT in $O(n)$ (propagating `bit[i]` to `i + (i & -i)`) instead of $O(n \log n)$ repeated `add` calls.
- **Related Concepts:** Static Range Sum Queries (CSES 1646), Range Update Queries (CSES 1651), Segment Tree.
