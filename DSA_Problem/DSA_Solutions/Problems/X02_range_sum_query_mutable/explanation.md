# Range Sum Query - Mutable

## A. Problem Information
- **ID:** X02
- **Title:** Range Sum Query - Mutable
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/range-sum-query-mutable/
- **Topic(s):** Binary Indexed Tree (Fenwick Tree), Segment Tree, Design
- **Pattern:** P191 · Fenwick Tree (BIT), P190 · Segment Tree
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** 1-indexed prefix sums with point updates; pair with coordinate compression for counting problems.
- **What You Learn (Hint/Learning):** BIT vs segment tree
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `nums`, handle multiple queries of two types:
1. `update(index, val)`: Update the value of `nums[index]` to `val`.
2. `sumRange(left, right)`: Return the sum of elements `nums[left..right]` inclusive.

- **Constraints:** $1 \le n \le 3 \times 10^4$, $-100 \le \text{nums}[i], \text{val} \le 100$, $0 \le \text{left} \le \text{right} < n$, at most $3 \times 10^4$ calls.
- **Key Observations:**
  - A static prefix sum array answers `sumRange` in $O(1)$ but takes $O(n)$ per `update`.
  - A Fenwick Tree (Binary Indexed Tree) supports both point updates and prefix sum queries in $O(\log n)$ time with $O(n)$ space and tiny constant factors.

## D. Intuition
A Fenwick Tree stores partial sums over power-of-two ranges in a 1-indexed array `bit[1..n]`, where `bit[i]` covers `i & -i` elements ending at `i`. To update `nums[index]` to `val`, we compute `delta = val - nums[index]` and add `delta` to all BIT nodes responsible for `index + 1` by jumping `i += i & -i`. To compute `sumRange(left, right)`, we return `prefixSum(right) - prefixSum(left - 1)`, where `prefixSum` jumps `i -= i & -i`.

## E. Optimal Approach
1. **Constructor ($O(n)$):** Copy `nums` and allocate `bit` of size `n + 1`. For `i = 1..n`, add `nums[i - 1]` to `bit[i]` and propagate `bit[i]` to its immediate parent `i + (i & -i)` if within `n`.
2. **`update(index, val)` ($O(\log n)$):** Compute `delta = val - nums[index]`, set `nums[index] = val`, and add `delta` to `bit[i]` for `i = index + 1` stepping by `i += i & -i` while `i <= n`.
3. **`sumRange(left, right)` ($O(\log n)$):** Return `prefixSum(right) - (left > 0 ? prefixSum(left - 1) : 0)`, where `prefixSum(idx)` sums `bit[i]` starting at `i = idx + 1` stepping by `i -= i & -i` while `i > 0`.

**Alternative / Trade-off:**
- A **Segment Tree** also gives $O(\log n)$ `update` and `sumRange` (and generalizes to non-invertible operations like `min`/`max` or lazy range updates), but uses $2n$ to $4n$ memory and slightly more code than a Fenwick Tree.

## F. C++ Solution
- Implements a 1-indexed Fenwick Tree with $O(n)$ linear construction and $O(\log n)$ point updates and range sum queries.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X02_range_sum_query_mutable/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:**
  - Constructor: $O(n)$
  - `update`: $O(\log n)$
  - `sumRange`: $O(\log n)$
- **Auxiliary Space Complexity:** $O(n)$ for `bit` and the local copy of `nums`.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input: `nums = [1, 3, 5]`
- Build `bit` (1-indexed):
  - `i = 1`: `bit[1] = 1`, parent `2` gets `+1` (`bit[2] = 1`).
  - `i = 2`: `bit[2] += 3 = 4`, parent `4 > 3` (skip).
  - `i = 3`: `bit[3] = 5`, parent `4 > 3` (skip).
  - `bit = [0, 1, 4, 5]`.
- `sumRange(0, 2)`: `prefixSum(2) = bit[3] + bit[2] = 5 + 4 = 9`.
- `update(1, 2)`: `delta = 2 - 3 = -1`, `nums[1] = 2`. Update `i = 2` (`bit[2] = 3`), `i = 4 > 3` (stop).
- `sumRange(0, 2)`: `prefixSum(2) = bit[3] + bit[2] = 5 + 3 = 8`.

## I. Edge Cases
- **Single element (`n = 1`):** `left = right = 0`, `prefixSum(0)` returns `bit[1]`.
- **`left == 0`:** Guarded so we don't call `prefixSum(-1)`.
- **Negative values:** `nums[i]` and `val` can be negative (`-100..100`); `delta` and `bit` handle negative values naturally.
- **Sum range:** Max sum is $3 \times 10^4 \times 100 = 3 \times 10^6$, which fits comfortably in 32-bit `int`.

## J. Correctness Explanation
By the Fenwick Tree invariant, `bit[i]` always equals $\sum_{j = i - (i \& -i) + 1}^{i} \text{nums}[j - 1]$.
- During `update(index, val)`, the indices `i` visited by `i += i & -i` are precisely those whose ranges `[i - (i & -i) + 1, i]` contain `index + 1`, so adding `delta` maintains the invariant for all nodes.
- During `prefixSum(idx)`, the indices visited by `i -= i & -i` partition `[1, idx + 1]` into disjoint intervals, so summing `bit[i]` yields the exact prefix sum $\sum_{k=0}^{\text{idx}} \text{nums}[k]$.

## K. Additional Learning Information
- **Key Takeaway:** Prefer a Fenwick Tree over a Segment Tree for invertible range queries (like sum or XOR) with point updates—it uses half the memory, builds in $O(n)$, and is much shorter to write.
- **Pattern:** Fenwick Tree (BIT) — `i & -i` isolates the lowest set bit.
- **Common Mistakes:**
  - Mixing 0-indexed `nums` with 1-indexed `bit` (off-by-one errors).
  - Passing `val` instead of `delta = val - nums[index]` to the BIT update.
- **Interview Tips:** Explain `i & -i` (two's complement lowest set bit) and why Fenwick Trees require an invertible operation (`+` / `-`) for range queries, whereas Segment Trees do not.
- **Related Concepts:** Segment Tree, Prefix Sums, Coordinate Compression + BIT (Inversion Count).
