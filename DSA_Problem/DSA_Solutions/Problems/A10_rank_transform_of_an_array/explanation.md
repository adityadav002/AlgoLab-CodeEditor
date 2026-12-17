# A10 · Rank Transform of an Array

## A. Problem Information
- **ID**: A10
- **Title**: Rank Transform of an Array
- **Platform**: LeetCode
- **URL**: https://leetcode.com/problems/rank-transform-of-an-array/
- **Topic(s)**: A Arrays and Hashing
- **Primary Pattern**: P12 · Coordinate Compression
- **Secondary Patterns**: -
- **Level / Difficulty**: Foundation / Easy

## B. Original Information from Excel
- **Approach**: Map huge values to ranks 0..m-1 via sorted unique values; compress interval endpoints consistently.
- **What You Learn (Hint / Learning)**: Value to rank mapping
- **Complexity**: O(n log n)
- **Link Note**: Not provided in Excel.
- **My Notes**: Not provided in Excel.

## C. Problem Understanding
- **What it asks**: Given an integer array `arr`, replace each element with its 1-based rank. Smaller elements get smaller ranks; equal elements get the same rank; ranks are as small as possible (`1, 2, ..., m` where `m` is the number of distinct elements).
- **Input / Output**:
  - Input: `vector<int>& arr`.
  - Output: `vector<int>` of ranks.
- **Constraints**:
  - `0 <= arr.length <= 10^5`
  - `-10^9 <= arr[i] <= 10^9`
- **Key Observations**:
  - This is classic **Coordinate Compression** (with 1-based ranks).
  - Sorting a copy of `arr` and deduplicating with `std::unique` produces the sorted list of distinct values, where the 0-based index of any value `v` is `rank(v) - 1`.

## D. Intuition
If we sort all distinct values in `arr` into a deduplicated array `sorted`, then the position of any value `x` in `sorted` tells us exactly how many distinct elements are strictly smaller than `x`. Adding `1` to that 0-based index gives its 1-based rank.

## E. Optimal Approach
1. Copy `arr` into `sorted`.
2. Sort `sorted` in ascending order and deduplicate with `sorted.erase(unique(...), sorted.end())`.
3. Allocate `result(arr.size())`.
4. For each `i` from `0` to `arr.size() - 1`:
   - Find `arr[i]` in `sorted` using `std::lower_bound`.
   - Set `result[i] = (it - sorted.begin()) + 1`.
5. Return `result`.

- **Data Structures**: `std::vector<int>` for sorted unique values and result.
- **Alternatives & Trade-offs**:
  - *`unordered_map<int, int>` after sorting*: $O(n \log n)$ time, $O(n)$ space, but has hash overhead and $O(n^2)$ worst-case on hash collisions.
  - *Sort + `unique` + `lower_bound`*: Deterministic $O(n \log n)$ worst-case, cache-friendly, no hash collisions.

## F. C++ Solution
Uses `std::sort`, `std::unique`, and `std::lower_bound` for deterministic $O(n \log n)$ coordinate compression. See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A10_rank_transform_of_an_array/solution.cpp).

## G. Complexity Analysis
- **Time Complexity**: $O(n \log n)$ — `sort` takes $O(n \log n)$, `unique` takes $O(n)$, and `n` binary searches take $O(n \log n)$.
- **Auxiliary Space Complexity**: $O(n)$ — for `sorted` and `result`.
- **Total Space Complexity**: $O(n)$.

## H. Dry Run
Input: `arr = [40, 10, 20, 20]`
- `sorted` after `sort`: `[10, 20, 20, 40]`
- `sorted` after `unique` + `erase`: `[10, 20, 40]`
- `arr[0] = 40`: `lower_bound` → index `2` → rank `3`
- `arr[1] = 10`: `lower_bound` → index `0` → rank `1`
- `arr[2] = 20`: `lower_bound` → index `1` → rank `2`
- `arr[3] = 20`: `lower_bound` → index `1` → rank `2`
- Return `[3, 1, 2, 2]`.

## I. Edge Cases
- **Empty array** (`arr = []`): Returns `{}` cleanly.
- **All identical elements** (`[100, 100, 100]`): `sorted = [100]`, returns `[1, 1, 1]`.
- **Negative and extreme values** (`[-10^9, 0, 10^9]`): Returns `[1, 2, 3]`.

## J. Correctness Explanation
`sorted` contains every distinct value from `arr` in strictly increasing order. For any element `x = arr[i]`, `lower_bound` returns the unique index `k` such that `sorted[k] == x`. Since `sorted` is strictly increasing, there are exactly `k` distinct values in `arr` strictly smaller than `x`, so `k + 1` is the exact 1-based rank of `x`.

## K. Additional Learning Information
- **Key Takeaway**: `sort` + `unique` + `lower_bound` is the standard C++ idiom for coordinate compression.
- **Pattern**: P12 · Coordinate Compression.
- **Common Mistakes**: Forgetting `sorted.erase(...)` after `std::unique` (leaving trailing garbage elements), or using 0-based ranks instead of 1-based ranks.
- **Interview Tips**: Coordinate compression is essential whenever values are up to $10^9$ but `n <= 10^5` and you need to index into a Fenwick Tree or Segment Tree.
- **Related Concepts**: Count of Smaller Numbers After Self, Fenwick Tree with coordinate compression.
