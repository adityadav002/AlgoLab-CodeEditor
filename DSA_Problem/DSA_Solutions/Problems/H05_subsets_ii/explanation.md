# H05 · Subsets II

## A. Problem Information
- **ID:** H05
- **Title:** Subsets II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/subsets-ii/
- **Topic(s):** H Recursion Backtracking
- **Pattern:** P81 · Subsets
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Include/exclude each element (or loop from start); record at every node; append a COPY of the path.
- **What You Learn (Hint / Learning):** Same-level dedup
- **Complexity:** O(2^n * n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `nums` that **may contain duplicates**, return all possible subsets (the power set). The solution set must not contain duplicate subsets, and subsets can be returned in any order.

**Constraints (LeetCode):**
- `1 <= nums.length <= 10`
- `-10 <= nums[i] <= 10`

**Key Observations:**
- Unlike H04, duplicate values in `nums` mean two different index subsets can produce the same multiset of values (e.g., `[1, 2, 2]`: picking index `1` vs index `2` both yield `[1, 2]`).
- Sorting `nums` groups identical values adjacently so duplicates can be skipped in `O(1)` per step without a hash set.

## D. Intuition
After sorting `nums`, suppose we are at recursion depth with `start` and looping `i` from `start` to `n - 1`. Picking `nums[i]` at this level means "the next element in `path` is `nums[i]`". If `i > start` and `nums[i] == nums[i - 1]`, we already explored all subsets starting with `path + [nums[i - 1]]` at this exact same tree level! Skipping `i` avoids duplicate branches at the same level while still allowing `[2, 2]` (because the second `2` is chosen at a deeper level where `i == start`).

## E. Optimal Approach
1. Sort `nums` in ascending order (`O(n log n)`).
2. Initialize `res` and `path`.
3. Define `backtrack(start, nums, path, res)`:
   - Append a copy of `path` to `res`.
   - For `i` from `start` to `n - 1`:
     - If `i > start && nums[i] == nums[i - 1]`, `continue` (same-level deduplication).
     - `path.push_back(nums[i])`
     - `backtrack(i + 1, nums, path, res)`
     - `path.pop_back()`
4. Call `backtrack(0, nums, path, res)` and return `res`.

**Alternative / Trade-offs:**
- Generating all `2^n` subsets and deduplicating with a `set<vector<int>>` adds an extra `O(n log(2^n))` factor and heavy memory overhead. Sorting + `i > start && nums[i] == nums[i - 1]` prunes duplicates at the source.

## F. C++ Solution
Sorts `nums` and applies same-level duplicate skipping (`i > start && nums[i] == nums[i - 1]`) inside the standard `start`-indexed backtracking loop.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H05_subsets_ii/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n * 2^n)` in the worst case (when all elements are distinct, `2^n` subsets of average size `n / 2` are copied; sorting takes `O(n log n)` which is dominated by `O(n * 2^n)`).
- **Auxiliary Space:** `O(n)` for the recursion stack and `path` (plus `O(log n)` for `std::sort`), excluding the output `res`.
- **Total Space:** `O(n * 2^n)` in the worst case for `res`.

## H. Dry Run
`nums = [1, 2, 2]` (already sorted):
- `backtrack(0, [])`: `res = [[]]`
  - `i = 0` (`1`): `path = [1]` -> `res = [[], [1]]`
    - `i = 1` (`2`): `path = [1, 2]` -> `res = [[], [1], [1, 2]]`
      - `i = 2` (`2`, `i == start == 2`): `path = [1, 2, 2]` -> `res = [[], [1], [1, 2], [1, 2, 2]]`
    - `i = 2` (`2`, `i > start` and `nums[2] == nums[1]`): **skipped!**
  - `i = 1` (`2`): `path = [2]` -> `res = [..., [2]]`
    - `i = 2` (`2`, `i == start == 2`): `path = [2, 2]` -> `res = [..., [2, 2]]`
  - `i = 2` (`2`, `i > start` and `nums[2] == nums[1]`): **skipped!**
- Final `res`: `[[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]`.

## I. Edge Cases
- **All identical elements `nums = [2, 2, 2]`:** Produces `[[], [2], [2, 2], [2, 2, 2]]` (4 subsets instead of 8).
- **Unsorted input `nums = [2, 1, 2]`:** Sorting first ensures duplicates are adjacent.
- **Single element `nums = [0]`:** Returns `[[], [0]]`.

## J. Correctness Explanation
**Canonical Representation:** Since `nums` is sorted, any multiset subset `S` has a unique canonical index representation formed by always picking the **leftmost** available occurrence of each distinct value at each step.
- If a value `v` appears `k` times consecutively starting at index `p`, choosing `v` at index `p` (`i == start` or `nums[i] != nums[i-1]`) explores all subsets containing `>= 1` copies of `v` (by allowing subsequent levels to pick `p + 1, ...`).
- Skipping `i > start && nums[i] == nums[i - 1]` forbids picking a later copy of `v` as the *first* copy at this level, enforcing the canonical leftmost choice and guaranteeing every unique subset is generated **at least once** and **at most once**.

## K. Additional Learning Information
- **Key Takeaway:** `sort` + `if (i > start && nums[i] == nums[i - 1]) continue;` is the universal template for same-level deduplication in subset/combination backtracking.
- **Pattern:** P81 · Subsets.
- **Common Mistakes:** Writing `i > 0` instead of `i > start` (which wrongly blocks picking `[2, 2]` across different recursion depths); forgetting to `sort(nums)` before backtracking.
- **Interview Tips:** Draw the recursion tree for `[1, 2, 2]` to visually contrast "same-level duplicate" (horizontal) vs "deeper-level duplicate" (vertical).
- **Related Concepts:** Subsets (H04), Combination Sum II (LeetCode 40), Permutations II (LeetCode 47).
