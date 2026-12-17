# B11 · 3Sum Closest

## A. Problem Information
- **ID:** B11
- **Title:** 3Sum Closest
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/3sum-closest/
- **Topic(s):** Array, Two Pointers, Sorting
- **Pattern:** P23 · Three Pointers (3Sum)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Sort, fix i, run two-pointer on the rest; skip duplicates for i, l and r.`
- **Hint / What You Learn:** `Track the closest sum`
- **Complexity:** `O(n^2)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given an integer array `nums` of length `n` and an integer `target`, find three integers in `nums` such that their sum is **closest** to `target`. Return the sum of the three integers.
- **Input / Output:**
  - Input: `vector<int>& nums`, `int target`
  - Output: `int` (the closest sum; guaranteed unique)
- **Constraints:**
  - `3 <= nums.length <= 500`
  - `-1000 <= nums[i] <= 1000`
  - `-10^4 <= target <= 10^4`
- **Key Observations:**
  - We only need a single sum, not all triplets, so we track `best` by minimizing `|sum - target|`.
  - If `sum == target`, distance is `0`, which cannot be beaten—we can return `target` immediately.

---

## D. Intuition
Just like 3Sum, sort the array, fix `nums[i]`, and use two pointers `l = i + 1` and `r = n - 1`. At each step, update `best` if `sum` is closer to `target` than `best`. If `sum < target`, increasing `l` is the only way to get closer to `target` (decreasing `r` would only make `sum` even smaller and farther away). Symmetrically, if `sum > target`, decrease `r`.

---

## E. Optimal Approach
1. Sort `nums`.
2. Initialize `best = nums[0] + nums[1] + nums[2]`.
3. For `i` from `0` to `n - 3`:
   - Skip duplicate `nums[i]` (`if (i > 0 && nums[i] == nums[i - 1]) continue;`).
   - Set `l = i + 1`, `r = n - 1`.
   - While `l < r`:
     - `sum = nums[i] + nums[l] + nums[r]`.
     - If `sum == target`, return `target`.
     - If `|sum - target| < |best - target|`, set `best = sum`.
     - If `sum < target`, `++l`; else `--r`.
4. Return `best`.

---

## F. C++ Solution
Uses `long long` and `llabs` to safely compute distances without overflow, and returns early on an exact match.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B11_3sum_closest/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n^2)$, where $n = \text{nums.size()}$. Sorting is $O(n \log n)$ and the nested two-pointer loop runs in $O(n^2)$.
- **Auxiliary Space Complexity:** $O(\log n)$ for `std::sort`'s recursion stack.
- **Total Space Complexity:** $O(n)$ for the input array.

---

## H. Dry Run
Example: `nums = [-1, 2, 1, -4]`, `target = 1`
After sort: `[-4, -1, 1, 2]`, `best = -4 + (-1) + 1 = -4` (`|-4 - 1| = 5`).
- `i = 0 (-4)`:
  - `l = 1 (-1), r = 3 (2)`: `sum = -3`, `|-3 - 1| = 4 < 5` -> `best = -3`. `-3 < 1` -> `++l`.
  - `l = 2 (1), r = 3 (2)`: `sum = -1`, `|-1 - 1| = 2 < 4` -> `best = -1`. `-1 < 1` -> `++l` (`l == r`, end).
- `i = 1 (-1)`:
  - `l = 2 (1), r = 3 (2)`: `sum = 2`, `|2 - 1| = 1 < 2` -> `best = 2`. `2 > 1` -> `--r` (`l == r`, end).
Result: `2`.

---

## I. Edge Cases
- Minimum size `n = 3`: returns the sum of the only three elements.
- Exact match exists: returns `target` immediately.
- All negative or all positive numbers with large `target`: `best` initialized from `nums[0] + nums[1] + nums[2]` avoids sentinel overflow issues.

---

## J. Correctness Explanation
For a fixed `i`, let `(l*, r*)` be the pair in `nums[i+1..n-1]` whose sum with `nums[i]` minimizes `|sum - target|`.
- Whenever `sum < target`, any pair `(l, k)` with `k < r` has `nums[i] + nums[l] + nums[k] <= sum < target`, so `|(nums[i] + nums[l] + nums[k]) - target| >= |sum - target|`. Thus `l` has already achieved its best possible distance for `k <= r`, and advancing `++l` cannot miss a strictly closer sum.
- Symmetrically, when `sum > target`, `--r` cannot miss a strictly closer sum.

---

## K. Additional Learning Information
- **Key Takeaway:** Initialize `best` with a real triplet sum (`nums[0] + nums[1] + nums[2]`) rather than `INT_MAX` to avoid `INT_MAX - target` overflow.
- **Pattern:** Three Pointers / 3Sum (`P23`).
- **Common Mistakes:**
  - Returning `abs(best - target)` (the distance) instead of `best` (the sum).
  - Using `INT_MAX` as initial `best`, which overflows when `target < 0` in `abs(best - target)`.
- **Interview Tips:** Mention the early return when `sum == target` and why `best` is initialized to the first three elements' sum.
- **Related Concepts:** 3Sum (LC 15), 3Sum Smaller (LC 259), Two Sum Less Than K (LC 1099).
