# A07 · Find Pivot Index

## A. Problem Information
- **ID**: A07
- **Title**: Find Pivot Index
- **Platform**: LeetCode
- **URL**: https://leetcode.com/problems/find-pivot-index/
- **Topic(s)**: A Arrays and Hashing
- **Primary Pattern**: P03 · Prefix Sum (1D)
- **Secondary Patterns**: -
- **Level / Difficulty**: Foundation / Easy

## B. Original Information from Excel
- **Approach**: Precompute running totals: sum(l..r) = P[r+1] - P[l]. Pad with a leading 0 to avoid edge cases.
- **What You Learn (Hint / Learning)**: Left/right sums
- **Complexity**: O(n) build, O(1) query
- **Link Note**: Not provided in Excel.
- **My Notes**: Not provided in Excel.

## C. Problem Understanding
- **What it asks**: Given an integer array `nums`, find the leftmost index `i` (pivot index) such that the sum of all elements strictly to its left equals the sum of all elements strictly to its right. Return `-1` if no such index exists.
- **Input / Output**:
  - Input: `vector<int>& nums`.
  - Output: `int` (leftmost pivot index, or `-1`).
- **Constraints**:
  - `1 <= nums.length <= 10^4`
  - `-1000 <= nums[i] <= 1000`
- **Key Observations**:
  - For any index `i`, `leftSum + nums[i] + rightSum == totalSum`.
  - Therefore `rightSum = totalSum - leftSum - nums[i]`, which can be computed in $O(1)$ without storing a separate prefix or suffix array.

## D. Intuition
If we know the total sum of the array upfront, then as we walk from left to right maintaining the running `leftSum`, we immediately know `rightSum` at every index `i` by subtracting `leftSum` and `nums[i]` from `totalSum`. The first index where `leftSum == rightSum` is the leftmost pivot.

## E. Optimal Approach
1. Compute `totalSum` of `nums` using `std::accumulate` with `0LL`.
2. Initialize `leftSum = 0`.
3. Iterate `i` from `0` to `nums.size() - 1`:
   - `rightSum = totalSum - leftSum - nums[i]`.
   - If `leftSum == rightSum`, return `i`.
   - Add `nums[i]` to `leftSum`.
4. Return `-1` if no pivot index is found.

- **Data Structures**: Scalar `long long` variables.
- **Alternatives & Trade-offs**:
  - *Explicit Prefix Array (`O(n)` time, `O(n)` space)*: Store `P[0..n]`, then check `P[i] == P[n] - P[i + 1]`. Uses $O(n)$ extra memory unnecessarily.
  - *Running `leftSum` (`O(n)` time, `O(1)` space)*: Optimal space while still scanning left-to-right.

## F. C++ Solution
Computes `totalSum` with `std::accumulate`, then scans left-to-right checking `leftSum == totalSum - leftSum - nums[i]`. See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A07_find_pivot_index/solution.cpp).

## G. Complexity Analysis
- **Time Complexity**: $O(n)$ — two linear passes (`accumulate` + loop).
- **Auxiliary Space Complexity**: $O(1)$ — only `totalSum`, `leftSum`, `rightSum`, and `i`.
- **Total Space Complexity**: $O(n)$ — including the input array.

## H. Dry Run
Input: `nums = [1, 7, 3, 6, 5, 6]`
- `totalSum = 28`, `leftSum = 0`
- `i = 0`: `rightSum = 28 - 0 - 1 = 27` (`0 != 27`), `leftSum = 1`
- `i = 1`: `rightSum = 28 - 1 - 7 = 20` (`1 != 20`), `leftSum = 8`
- `i = 2`: `rightSum = 28 - 8 - 3 = 17` (`8 != 17`), `leftSum = 11`
- `i = 3`: `rightSum = 28 - 11 - 6 = 11` (`11 == 11`) → return `3`.

## I. Edge Cases
- **Pivot at index `0`** (`nums = [2, 1, -1]`): `leftSum = 0`, `rightSum = 2 - 0 - 2 = 0` → returns `0`.
- **Pivot at last index** (`nums = [1, -1, 5]`): At `i = 2`, `leftSum = 0`, `rightSum = 0` → returns `2`.
- **No pivot** (`nums = [1, 2, 3]`): Returns `-1`.
- **Single element** (`nums = [0]` or `[5]`): At `i = 0`, `leftSum = 0`, `rightSum = 0` → returns `0`.

## J. Correctness Explanation
- **Invariant**: At index `i`, `leftSum` equals $\sum_{k=0}^{i-1} \text{nums}[k]$ (0 when `i == 0`).
- `rightSum = totalSum - leftSum - nums[i]` equals $\sum_{k=i+1}^{n-1} \text{nums}[k]$ (0 when `i == n - 1`).
- Checking in increasing order of `i` from `0` to `n - 1` guarantees returning the *leftmost* index satisfying `leftSum == rightSum`, or `-1` if none exists.

## K. Additional Learning Information
- **Key Takeaway**: When only a single pass of prefix/suffix sums is needed, `totalSum` + running `leftSum` replaces an $O(n)$ prefix array with $O(1)$ space.
- **Pattern**: P03 · Prefix Sum (1D).
- **Common Mistakes**: Checking `leftSum == totalSum - leftSum` (forgetting to exclude `nums[i]`), or returning the rightmost pivot by not returning early.
- **Interview Tips**: Note that negative numbers are allowed, so you cannot use binary search or two pointers to shrink from both ends.
- **Related Concepts**: Find the Middle Index in Array (identical problem), Product of Array Except Self.
