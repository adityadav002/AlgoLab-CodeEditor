# A04 · Two Sum

## A. Problem Information
- **ID**: A04
- **Title**: Two Sum
- **Platform**: LeetCode
- **URL**: https://leetcode.com/problems/two-sum/
- **Topic(s)**: A Arrays and Hashing
- **Primary Pattern**: P01 · Hash Map / Set
- **Secondary Patterns**: -
- **Level / Difficulty**: Foundation / Easy

## B. Original Information from Excel
- **Approach**: Store seen values (or value->index) as you scan; look up the needed complement BEFORE inserting the current element.
- **What You Learn (Hint / Learning)**: Complement lookup
- **Complexity**: O(n) time, O(n) space
- **Link Note**: Not provided in Excel.
- **My Notes**: Not provided in Excel.

## C. Problem Understanding
- **What it asks**: Given an integer array `nums` and an integer `target`, return the indices of the two distinct elements that add up to `target`. Exactly one valid answer exists, and the same element cannot be used twice.
- **Input / Output**:
  - Input: `vector<int>& nums`, `int target`.
  - Output: `vector<int>` of 2 indices.
- **Constraints**:
  - `2 <= nums.length <= 10^4`
  - `-10^9 <= nums[i] <= 10^9`
  - `-10^9 <= target <= 10^9`
- **Key Observations**:
  - Checking for `target - nums[i]` in a hash map of previously seen elements *before* inserting `nums[i]` guarantees we never pair an element with itself, and handles duplicate values like `[3, 3], target = 6` cleanly.

## D. Intuition
For each number `nums[i]`, the only partner that can complete `target` is `complement = target - nums[i]`. By storing `value -> index` for all elements visited so far in a hash map, we can check in $O(1)$ average time whether `complement` has already appeared.

## E. Optimal Approach
1. Create `unordered_map<long long, int> seen` and call `seen.reserve(nums.size())`.
2. Iterate `i` from `0` to `nums.size() - 1`:
   - Compute `complement = static_cast<long long>(target) - nums[i]` (using `long long` prevents signed overflow in general cases).
   - Look up `complement` in `seen`. If found at `it`, return `{it->second, i}`.
   - Otherwise, store `seen[nums[i]] = i`.
3. Return `{}` as a fallback (unreachable given problem guarantees).

- **Data Structures**: `std::unordered_map<long long, int>`.
- **Alternatives & Trade-offs**:
  - *Brute Force (`O(n^2)` time, `O(1)` space)*: Check all pairs `(i, j)`.
  - *Sort + Two Pointers (`O(n log n)` time, `O(n)` space)*: Requires storing `(value, original_index)` pairs so indices aren't lost; strictly worse than hash map here.

## F. C++ Solution
Single-pass hash map lookup using `seen.find(complement)` before `seen[nums[i]] = i`, with `long long` arithmetic for overflow safety. See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A04_two_sum/solution.cpp).

## G. Complexity Analysis
- **Time Complexity**: $O(n)$ average, $O(n^2)$ worst-case on adversarial hash collisions.
- **Auxiliary Space Complexity**: $O(n)$ — hash map stores up to `n - 1` entries.
- **Total Space Complexity**: $O(n)$.

## H. Dry Run
Input: `nums = [2, 7, 11, 15]`, `target = 9`
- `i = 0`: `nums[0] = 2`, `complement = 7`. Not in `seen`. `seen[2] = 0`.
- `i = 1`: `nums[1] = 7`, `complement = 2`. Found in `seen` at index `0` → return `{0, 1}`.

## I. Edge Cases
- **Duplicate values forming target** (`nums = [3, 3]`, `target = 6`): At `i = 0`, `seen[3] = 0`. At `i = 1`, `complement = 3` is found at `0` before overwriting `seen[3]`, returning `{0, 1}`.
- **Negative numbers** (`nums = [-3, 4, 3, 90]`, `target = 0`): Works identically.
- **Large values**: `long long` avoids overflow if `target - nums[i]` exceeds 32-bit `int` bounds.

## J. Correctness Explanation
- **Invariant**: At the start of iteration `i`, `seen` maps each value in `nums[0..i-1]` to an index `j < i` where it occurred.
- If `complement` is in `seen` at `j`, then `j < i` (so `j != i`) and `nums[j] + nums[i] == target`.
- Because a valid pair `(j, i)` with `j < i` is guaranteed to exist, when the scan reaches the second element `i` of that pair, `nums[j]` is already in `seen`, so the pair is guaranteed to be found.

## K. Additional Learning Information
- **Key Takeaway**: Look up the complement *before* inserting the current element to avoid self-pairing and handle duplicates in one pass.
- **Pattern**: P01 · Hash Map / Set.
- **Common Mistakes**: Inserting all elements first (which can match an element with itself if `target == 2 * nums[i]`) or sorting `nums` directly and losing original indices.
- **Interview Tips**: Contrast with Two Sum II (sorted input → Two Pointers in $O(n)$ time, $O(1)$ space).
- **Related Concepts**: Two Sum II, 3Sum, 4Sum, Subarray Sum Equals K (prefix sum + hash map).
