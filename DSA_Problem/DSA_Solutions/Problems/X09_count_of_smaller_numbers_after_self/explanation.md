# X09 · Count of Smaller Numbers After Self

## A. Problem Information
- **ID:** X09 (Num ID: 331)
- **Title:** Count of Smaller Numbers After Self
- **Platform:** LeetCode ([Problem 315](https://leetcode.com/problems/count-of-smaller-numbers-after-self/))
- **Topic(s):** Array, Binary Indexed Tree, Coordinate Compression, Divide and Conquer
- **Pattern:** P191 · Fenwick Tree (BIT), P12 · Coordinate Compression
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** 1-indexed prefix sums with point updates; pair with coordinate compression for counting problems.
- **What You Learn:** BIT + compression
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `nums`, return an integer array `counts` where `counts[i]` is the number of strictly smaller elements to the right of `nums[i]` (i.e., `j > i` such that `nums[j] < nums[i]`).

- **Input:** `vector<int>& nums`
- **Output:** `vector<int>` of length `n`
- **Constraints:**
  - $1 \le \text{nums.length} \le 10^5$
  - $-10^4 \le \text{nums}[i] \le 10^4$
- **Key Observations:**
  - If we process `nums` from right to left, at index `i` all elements `nums[j]` with `j > i` have already been seen.
  - We need a data structure that supports: (1) inserting an element's value and (2) querying how many previously inserted elements are strictly less than `nums[i]`.

## D. Intuition
A Fenwick Tree (Binary Indexed Tree) maintains prefix sums over a 1-indexed frequency array in $O(\log M)$ time per update and query, where $M$ is the number of distinct values. Because values can be negative or sparse in general, we first apply **coordinate compression** to map each distinct value in `nums` to a dense 1-indexed rank in $[1, M]$ ($M \le n$). Walking from right to left, the count of smaller elements after `nums[i]` is simply the prefix sum `query(rank - 1)` before we increment `rank` by `1`.

## E. Optimal Approach
1. **Coordinate Compression:**
   - Copy `nums` into `sorted`, sort it, and remove duplicates with `std::unique`.
   - Each value `x` maps to 1-indexed `rank = lower_bound(sorted, x) - sorted.begin() + 1`.
2. **Fenwick Tree (BIT):**
   - Initialize a BIT of size `m = sorted.size()`.
   - Iterate `i` from `n - 1` down to `0`:
     - Query `bit.query(rank - 1)` to get the count of elements already inserted with strictly smaller rank.
     - Store it in `counts[i]`.
     - Call `bit.add(rank, 1)` to record `nums[i]`.
3. **Alternatives & Trade-offs:**
   - *Merge Sort (Inversion Count):* Also $O(n \log n)$ time and $O(n)$ space, without needing coordinate compression, but modifies/copies index pairs during recursion.
   - *Offset Array + BIT:* Since $-10^4 \le \text{nums}[i] \le 10^4$, adding offset $10^4 + 1$ avoids sorting, but coordinate compression works for arbitrary 32-bit/64-bit integer ranges.

## F. C++ Solution
Implemented with an explicit `FenwickTree` class and `std::lower_bound` coordinate compression in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X09_count_of_smaller_numbers_after_self/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ — Sorting takes $O(n \log n)$, and each of the $n$ iterations performs one binary search ($O(\log m)$), one BIT prefix query ($O(\log m)$), and one BIT point update ($O(\log m)$), with $m \le n$.
- **Auxiliary Space:** $O(n)$ — For `sorted` and the Fenwick Tree array of size $m + 1 \le n + 1$.
- **Total Space:** $O(n)$ including the output array `counts`.

## H. Dry Run
Input: `nums = [5, 2, 6, 1]`
- Unique sorted values: `[1, 2, 5, 6]` -> ranks: `1->1, 2->2, 5->3, 6->4`.
- `i = 3` (`1`, rank 1): `query(0) = 0`, `counts[3] = 0`, `add(1, 1)` -> BIT freq `[1, 0, 0, 0]`.
- `i = 2` (`6`, rank 4): `query(3) = 1`, `counts[2] = 1`, `add(4, 1)` -> BIT freq `[1, 0, 0, 1]`.
- `i = 1` (`2`, rank 2): `query(1) = 1`, `counts[1] = 1`, `add(2, 1)` -> BIT freq `[1, 1, 0, 1]`.
- `i = 0` (`5`, rank 3): `query(2) = 2`, `counts[0] = 2`, `add(3, 1)` -> BIT freq `[1, 1, 1, 1]`.
- Output: `[2, 1, 1, 0]`.

## I. Edge Cases
- Single element `nums = [x]`: returns `[0]`.
- All elements equal `nums = [3, 3, 3]`: `rank = 1`, `query(0) = 0` for all, returns `[0, 0, 0]`.
- Strictly increasing array: returns all `0`s.
- Strictly decreasing array: returns `[n-1, n-2, ..., 0]`.
- Negative values: handled seamlessly by coordinate compression.

## J. Correctness Explanation
**Invariant:** At the start of iteration `i` (moving right to left), the Fenwick Tree stores the exact frequency distribution of `nums[i+1 .. n-1]`. Because coordinate compression is strictly order-preserving (`a < b` $\iff$ `rank(a) < rank(b)`), `bit.query(rank(nums[i]) - 1)` returns the exact number of elements in `nums[i+1 .. n-1]` strictly less than `nums[i]`.

## K. Additional Learning Information
- **Key Takeaway:** Combining coordinate compression with a 1-indexed Fenwick Tree turns value-range counting problems into $O(n \log n)$ prefix-sum queries.
- **Pattern:** P191 · Fenwick Tree (BIT) + P12 · Coordinate Compression.
- **Common Mistakes:**
  - Using 0-indexed BIT (`i += i & -i` loops forever at `i = 0`).
  - Querying `rank` instead of `rank - 1` (which would count equal elements `<=` instead of strictly `<`).
- **Interview Tips:** Mention both the BIT + compression approach and the Merge Sort inversion-counting approach; interviewers appreciate knowing both.
- **Related Concepts:** Count of Range Sum (LC 327), Reverse Pairs (LC 493).
