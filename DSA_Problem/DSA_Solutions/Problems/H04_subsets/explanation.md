# H04 · Subsets

## A. Problem Information
- **ID:** H04
- **Title:** Subsets
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/subsets/
- **Topic(s):** H Recursion Backtracking
- **Pattern:** P81 · Subsets
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Include/exclude each element (or loop from start); record at every node; append a COPY of the path.
- **What You Learn (Hint / Learning):** Choose/explore/unchoose
- **Complexity:** O(2^n * n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `nums` of **unique** elements, return all possible subsets (the power set). The solution set must not contain duplicate subsets, and subsets can be returned in any order.

**Constraints (LeetCode):**
- `1 <= nums.length <= 10`
- `-10 <= nums[i] <= 10`
- All numbers in `nums` are unique.

**Key Observations:**
- There are `2^n` subsets for `n` distinct elements.
- Every subset can be uniquely represented as a strictly increasing sequence of indices `0 <= i_1 < i_2 < ... < i_k < n`.

## D. Intuition
Using backtracking with a `start` index enforces strictly increasing index order so each subset is generated exactly once. At each recursion call, the current `path` is itself a valid subset, so we record a copy of `path` immediately, then loop `i` from `start` to `n - 1`: **choose** `nums[i]`, **explore** `i + 1`, and **unchoose** (`pop_back`) to restore `path`.

## E. Optimal Approach
1. Initialize `res` (reserving `1 << n` capacity) and an empty `path`.
2. Define `backtrack(start, nums, path, res)`:
   - Append a copy of `path` to `res`.
   - For `i` from `start` to `n - 1`:
     - `path.push_back(nums[i])`
     - `backtrack(i + 1, nums, path, res)`
     - `path.pop_back()`
3. Call `backtrack(0, nums, path, res)` and return `res`.

**Alternative / Trade-offs:**
- **Include/Exclude binary tree:** At index `i`, either skip `nums[i]` or include `nums[i]`, recording `path` only at leaves (`i == n`). Same `O(n * 2^n)` complexity.
- **Iterative bitmasking:** Loop `mask` from `0` to `(1 << n) - 1` and collect elements where `(mask >> i) & 1`. Also `O(n * 2^n)`, but backtracking generalizes directly to Subsets II (H05) and Combinations.

## F. C++ Solution
Uses classic `choose / explore / unchoose` backtracking with `start` index and `res.reserve(1 << nums.size())`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H04_subsets/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n * 2^n)` — `2^n` subsets are generated, and copying each `path` of average length `n / 2` takes `O(n)`.
- **Auxiliary Space:** `O(n)` for the recursion call stack and `path` (excluding the output `res`).
- **Total Space:** `O(n * 2^n)` including the output power set.

## H. Dry Run
`nums = [1, 2]`:
- `backtrack(0, [])`: `res = [[]]`
  - `i = 0`: `path = [1]` -> `backtrack(1, [1])`: `res = [[], [1]]`
    - `i = 1`: `path = [1, 2]` -> `backtrack(2, [1, 2])`: `res = [[], [1], [1, 2]]`
    - pop `2` -> `path = [1]`
  - pop `1` -> `path = []`
  - `i = 1`: `path = [2]` -> `backtrack(2, [2])`: `res = [[], [1], [1, 2], [2]]`
  - pop `2` -> `path = []`
- Returns `[[], [1], [1, 2], [2]]`.

## I. Edge Cases
- **Single element `nums = [0]`:** Returns `[[], [0]]`.
- **Negative numbers:** Handled identically since only indices matter.

## J. Correctness Explanation
Every subset of `{0, ..., n - 1}` corresponds bijectively to a unique sorted tuple of indices `(i_1, ..., i_k)`. The `backtrack(start)` recursion explores all and only strictly increasing index sequences starting from `start`, recording each prefix once upon entry. Because `nums` has unique elements, distinct index sequences yield distinct subsets.

## K. Additional Learning Information
- **Key Takeaway:** Recording `path` at every node in a `start`-indexed loop generates all subsets cleanly without duplicates.
- **Pattern:** P81 · Subsets.
- **Common Mistakes:** Passing `start + 1` instead of `i + 1` to the recursive call (which causes duplicate/invalid combinations); forgetting `path.pop_back()` (unchoose step).
- **Interview Tips:** Mention both the backtracking template and the bitmask alternative, and note why `O(n * 2^n)` is optimal (the output size itself is `n * 2^(n-1)`).
- **Related Concepts:** Subsets II (H05), Combinations (LeetCode 77), Combination Sum.
