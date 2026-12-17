# B10 · 3Sum

## A. Problem Information
- **ID:** B10
- **Title:** 3Sum
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/3sum/
- **Topic(s):** Array, Two Pointers, Sorting
- **Pattern:** P23 · Three Pointers (3Sum) (Secondary: P07 · Sorting-Based Patterns)
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Sort, fix i, run two-pointer on the rest; skip duplicates for i, l and r.`
- **Hint / What You Learn:** `Fix one + two pointers, skip duplicates`
- **Complexity:** `O(n^2)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given an integer array `nums`, return all **unique** triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, `j != k`, and `nums[i] + nums[j] + nums[k] == 0`.
- **Input / Output:**
  - Input: `vector<int>& nums`
  - Output: `vector<vector<int>>` (no duplicate triplets)
- **Constraints:**
  - `3 <= nums.length <= 3000`
  - `-10^5 <= nums[i] <= 10^5`
- **Key Observations:**
  - Sorting `nums` enables both two-pointer search in $O(n)$ per fixed element and trivial duplicate skipping by comparing adjacent elements.
  - If the smallest element `nums[i]` in a triplet is `> 0`, no triplet starting at `i` or later can sum to `0`.

---

## D. Intuition
Sorting reduces 3Sum to $n$ instances of sorted 2Sum: fix `nums[i]` as the smallest element of the triplet, then find all pairs `(nums[l], nums[r])` in `nums[i+1..n-1]` that sum to `-nums[i]`. To avoid duplicate triplets without needing a `set`, skip repeated values for `i`, and after recording a valid triplet, advance `l` and retreat `r` past any duplicate values.

---

## E. Optimal Approach
1. Sort `nums` in non-decreasing order.
2. For `i` from `0` to `n - 3`:
   - If `nums[i] > 0`, `break` (remaining elements are positive).
   - If `i > 0 && nums[i] == nums[i - 1]`, `continue` (avoid duplicate first element).
   - Set `l = i + 1`, `r = n - 1`.
   - While `l < r`:
     - `sum = nums[i] + nums[l] + nums[r]`.
     - If `sum == 0`: record `{nums[i], nums[l], nums[r]}`, increment `l`, decrement `r`, then skip duplicates: `while (l < r && nums[l] == nums[l - 1]) ++l;` and `while (l < r && nums[r] == nums[r + 1]) --r;`.
     - Else if `sum < 0`, `++l`.
     - Else `--r`.
3. Return `result`.

---

## F. C++ Solution
Sorts `nums`, uses `long long` for the 3-element sum, prunes when `nums[i] > 0`, and skips duplicates at all three pointer positions (`i`, `l`, `r`).

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/B10_3sum/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n^2)$, where $n = \text{nums.size()}$. Sorting takes $O(n \log n)$, and the outer loop runs $O(n)$ times with an $O(n)$ two-pointer scan each time.
- **Auxiliary Space Complexity:** $O(\log n)$ for `std::sort`'s recursion stack (or $O(1)$ excluding sorting stack and output).
- **Total Space Complexity:** $O(n + \text{output})$.

---

## H. Dry Run
Example: `nums = [-1, 0, 1, 2, -1, -4]`
After sort: `[-4, -1, -1, 0, 1, 2]`
- `i = 0 (-4)`: `l = 1 (-1), r = 5 (2)` -> sum `-3 < 0` -> `l` moves up; max sum `-4 + 1 + 2 = -1 < 0`, no match.
- `i = 1 (-1)`: `l = 2 (-1), r = 5 (2)`:
  - `-1 + -1 + 2 = 0` -> record `[-1, -1, 2]`, `l = 3, r = 4`.
  - `l = 3 (0), r = 4 (1)`: `-1 + 0 + 1 = 0` -> record `[-1, 0, 1]`, `l = 4, r = 3` -> loop ends.
- `i = 2 (-1)`: `nums[2] == nums[1]`, skip!
- `i = 3 (0)`: `l = 4 (1), r = 5 (2)` -> `0 + 1 + 2 = 3 > 0` -> `r = 4` -> loop ends.
Result: `[[-1, -1, 2], [-1, 0, 1]]`.

---

## I. Edge Cases
- All zeros (`[0, 0, 0, 0]`): returns `[[0, 0, 0]]` without duplicates.
- No valid triplets (`[1, 2, -2, -1]`): returns `[]`.
- All positive (`[1, 2, 3]`): breaks immediately at `i = 0`, returns `[]`.
- Large values near $\pm 10^5$: `long long` sum avoids any overflow concern.

---

## J. Correctness Explanation
- **Completeness:** Every valid triplet has a sorted representation `(a, b, c)` with `a <= b <= c`. When `i` is at the *first* occurrence of `a`, all occurrences of `b` and `c` in `nums[i+1..n-1]` are available to the two-pointer scan, which by sorted 2Sum correctness finds `(b, c)` if it exists.
- **Uniqueness:** Skipping `nums[i] == nums[i-1]` guarantees each `a` is used as the triplet's first element at most once. For a fixed `a`, advancing `l` past `nums[l-1]` and `r` past `nums[r+1]` after recording `(a, b, c)` guarantees `(b, c)` is never recorded twice.

---

## K. Additional Learning Information
- **Key Takeaway:** Sorting + fixing one element + two pointers reduces $k$-Sum from $O(n^k)$ to $O(n^{k-1})$.
- **Pattern:** Three Pointers / 3Sum (`P23`).
- **Common Mistakes:**
  - Skipping duplicates *before* checking `l < r` or forgetting `i > 0` in `nums[i] == nums[i-1]`.
  - Using `nums[i] == nums[i+1]` to skip `i`, which skips valid triplets like `[-1, -1, 2]`.
- **Interview Tips:** Explain why we compare `nums[i] == nums[i - 1]` (skip after using the first occurrence) rather than `nums[i] == nums[i + 1]`.
- **Related Concepts:** 3Sum Closest (LC 16), 4Sum (LC 18), Two Sum II (LC 167).
