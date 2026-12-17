# A08 · Range Sum Query - Immutable

## A. Problem Information
- **ID**: A08
- **Title**: Range Sum Query - Immutable
- **Platform**: LeetCode
- **URL**: https://leetcode.com/problems/range-sum-query-immutable/
- **Topic(s)**: A Arrays and Hashing
- **Primary Pattern**: P03 · Prefix Sum (1D)
- **Secondary Patterns**: -
- **Level / Difficulty**: Foundation / Easy

## B. Original Information from Excel
- **Approach**: Precompute running totals: sum(l..r) = P[r+1] - P[l]. Pad with a leading 0 to avoid edge cases.
- **What You Learn (Hint / Learning)**: O(1) range query
- **Complexity**: O(n) build, O(1) query
- **Link Note**: Not provided in Excel.
- **My Notes**: Not provided in Excel.

## C. Problem Understanding
- **What it asks**: Design a `NumArray` class initialized with an integer array `nums` that supports `sumRange(left, right)` returning the sum of elements between indices `left` and `right` inclusive.
- **Input / Output**:
  - Constructor: `NumArray(vector<int>& nums)`
  - Query: `int sumRange(int left, int right)` → `int`
- **Constraints**:
  - `1 <= nums.length <= 10^4`
  - `-10^5 <= nums[i] <= 10^5`
  - `0 <= left <= right < nums.length`
  - At most `10^4` calls to `sumRange`.
- **Key Observations**:
  - The array is immutable, so precomputing a 1-indexed prefix sum array padded with `prefix[0] = 0` lets every `sumRange(left, right)` query run in $O(1)$ without special-casing `left == 0`.

## D. Intuition
Any range sum `nums[left] + ... + nums[right]` is the sum of the first `right + 1` elements minus the sum of the first `left` elements. Padding the prefix array with `prefix[0] = 0` makes `prefix[right + 1] - prefix[left]` work uniformly even when `left == 0`.

## E. Optimal Approach
1. **Constructor**: Allocate `prefix` of size `nums.size() + 1` initialized to `0`.
2. For `i = 0` to `nums.size() - 1`: `prefix[i + 1] = prefix[i] + nums[i]`.
3. **Query `sumRange(left, right)`**: Return `static_cast<int>(prefix[right + 1] - prefix[left])`.

- **Data Structures**: `std::vector<long long>` of size `n + 1`.
- **Alternatives & Trade-offs**:
  - *No precomputation (`O(1)` build, `O(n)` query)*: Too slow when `10^4` queries are made (`O(n * q)` = `10^8` operations).
  - *Prefix sum (`O(n)` build, `O(1)` query)*: Optimal for immutable arrays. (For mutable arrays, use a Fenwick Tree / Segment Tree).

## F. C++ Solution
Stores a `long long` prefix sum array padded with a leading `0` so `sumRange(left, right)` is a single subtraction. See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A08_range_sum_query_immutable/solution.cpp).

## G. Complexity Analysis
- **Time Complexity**: $O(n)$ for `NumArray` construction; $O(1)$ per `sumRange` query.
- **Auxiliary Space Complexity**: $O(n)$ for the `prefix` vector of size `n + 1`.
- **Total Space Complexity**: $O(n)$.

## H. Dry Run
Input: `nums = [-2, 0, 3, -5, 2, -1]`
- `prefix = [0, -2, -2, 1, -4, -2, -3]`
- `sumRange(0, 2)` → `prefix[3] - prefix[0] = 1 - 0 = 1`
- `sumRange(2, 5)` → `prefix[6] - prefix[2] = -3 - (-2) = -1`
- `sumRange(0, 5)` → `prefix[6] - prefix[0] = -3 - 0 = -3`.

## I. Edge Cases
- **Single-element range** (`left == right`): `prefix[left + 1] - prefix[left] = nums[left]`.
- **Full-array range** (`left == 0, right == n - 1`): `prefix[n] - prefix[0] = prefix[n]`.
- **Large intermediate sums**: Using `long long` for `prefix` prevents intermediate overflow if constraints are scaled up.

## J. Correctness Explanation
By induction on `i`, `prefix[k] = sum(nums[0..k-1])` for `0 <= k <= n` (with `prefix[0] = 0` as the empty sum). Therefore:
$$\text{prefix}[\text{right} + 1] - \text{prefix}[\text{left}] = \sum_{k=0}^{\text{right}} \text{nums}[k] - \sum_{k=0}^{\text{left}-1} \text{nums}[k] = \sum_{k=\text{left}}^{\text{right}} \text{nums}[k].$$

## K. Additional Learning Information
- **Key Takeaway**: Always pad prefix sum arrays with a leading `0` (`size = n + 1`) to eliminate `if (left == 0)` branches.
- **Pattern**: P03 · Prefix Sum (1D).
- **Common Mistakes**: Off-by-one errors (`prefix[right] - prefix[left - 1]`) and crashing when `left == 0`.
- **Interview Tips**: Be prepared for the mutable follow-up (Range Sum Query - Mutable → Fenwick Tree / Binary Indexed Tree or Segment Tree) and 2D version (Range Sum Query 2D - Immutable).
- **Related Concepts**: 2D Prefix Sums, Fenwick Tree, Segment Tree.
