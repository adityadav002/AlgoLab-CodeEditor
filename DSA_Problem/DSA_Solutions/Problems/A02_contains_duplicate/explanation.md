# A02 · Contains Duplicate

## A. Problem Information
- **ID**: A02
- **Title**: Contains Duplicate
- **Platform**: LeetCode
- **URL**: https://leetcode.com/problems/contains-duplicate/
- **Topic(s)**: A Arrays and Hashing
- **Primary Pattern**: P01 · Hash Map / Set
- **Secondary Patterns**: -
- **Level / Difficulty**: Foundation / Easy

## B. Original Information from Excel
- **Approach**: Store seen values (or value->index) as you scan; look up the needed complement BEFORE inserting the current element.
- **What You Learn (Hint / Learning)**: Set membership
- **Complexity**: O(n) time, O(n) space
- **Link Note**: Not provided in Excel.
- **My Notes**: Not provided in Excel.

## C. Problem Understanding
- **What it asks**: Given an integer array `nums`, return `true` if any value appears at least twice in the array, and `false` if every element is distinct.
- **Input / Output**:
  - Input: `vector<int>& nums`.
  - Output: `bool`.
- **Constraints**:
  - `1 <= nums.length <= 10^5`
  - `-10^9 <= nums[i] <= 10^9`
- **Key Observations**:
  - Values are arbitrary integers in `[-10^9, 10^9]`, so a fixed-size boolean array is infeasible.
  - A hash set supports $O(1)$ average-time membership checks and insertions, allowing early exit on the first duplicate.

## D. Intuition
As we scan the array from left to right, we only need to know whether the current element has appeared earlier. A hash set tracks all previously seen elements and lets us check + insert in a single operation.

## E. Optimal Approach
1. Initialize an `unordered_set<int> seen` and call `seen.reserve(nums.size())` to minimize rehashing.
2. For each element `x` in `nums`:
   - Attempt `seen.insert(x)`.
   - `insert` returns a `pair<iterator, bool>` where `.second` is `false` if `x` was already present.
   - If `!seen.insert(x).second`, return `true` immediately.
3. If the loop finishes without duplicates, return `false`.

- **Data Structures**: `std::unordered_set<int>`.
- **Alternatives & Trade-offs**:
  - *Sorting (`O(n log n)` time, `O(1)` or `O(log n)` space)*: Sort `nums` and check adjacent elements. Useful if extra space is restricted and input mutation is allowed.
  - *Hash Set (`O(n)` average time, `O(n)` space)*: Fastest in practice and doesn't mutate the input.

## F. C++ Solution
Uses `std::unordered_set<int>` with `reserve(nums.size())` and checks `insert(x).second` for single-lookup insertion. See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A02_contains_duplicate/solution.cpp).

## G. Complexity Analysis
- **Time Complexity**: $O(n)$ average, $O(n^2)$ worst-case (hash collisions, though rare with standard library hashing).
- **Auxiliary Space Complexity**: $O(n)$ — up to `n` distinct elements stored in `seen`.
- **Total Space Complexity**: $O(n)$ — input array plus hash set.

## H. Dry Run
Input: `nums = [1, 2, 3, 1]`
- `x = 1`: `seen.insert(1)` succeeds → `seen = {1}`
- `x = 2`: `seen.insert(2)` succeeds → `seen = {1, 2}`
- `x = 3`: `seen.insert(3)` succeeds → `seen = {1, 2, 3}`
- `x = 1`: `seen.insert(1).second` is `false` → return `true`.

## I. Edge Cases
- **Single element** (`[1]`): Loop inserts `1`, finishes, returns `false`.
- **All identical** (`[7, 7, 7]`): Returns `true` on the second element.
- **Negative numbers and extremes** (`[-10^9, 10^9]`): Handled natively by `int` and `unordered_set<int>`.

## J. Correctness Explanation
- Before processing element `nums[i]`, `seen` contains the exact set `{nums[0], ..., nums[i - 1]}`.
- If `nums[i]` is already in `seen`, there exists `j < i` with `nums[j] == nums[i]`, so returning `true` is correct.
- If the loop completes without returning `true`, every element was distinct from all preceding elements, so all elements are pairwise distinct and returning `false` is correct.

## K. Additional Learning Information
- **Key Takeaway**: `unordered_set::insert(x).second` performs lookup and insertion in one hash probe instead of calling `count(x)` followed by `insert(x)`.
- **Pattern**: P01 · Hash Map / Set.
- **Common Mistakes**: Calling `find`/`count` and then `insert` (two hash lookups instead of one), or forgetting `reserve()` on large inputs.
- **Interview Tips**: Mention the sorting trade-off ($O(n \log n)$ time, $O(1)$ space) when asked how to optimize memory.
- **Related Concepts**: Contains Duplicate II (sliding window + set), Contains Duplicate III (balanced BST / buckets).
