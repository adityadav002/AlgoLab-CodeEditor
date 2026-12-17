# H10 · Permutations II

## A. Problem Information
- **ID:** H10 (Numeric ID: 155)
- **Title:** Permutations II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/permutations-ii/
- **Topic(s):** Recursion, Backtracking
- **Pattern:** P82 · Permutations
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** used[] array (or swapping), no start index; skip duplicates via sort + same-level check.
- **What You Learn (Hint / Learning):** Duplicate pruning
- **Complexity:** O(n! * n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a collection of numbers `nums` that **might contain duplicates**, return all possible **unique** permutations in any order.

- **Input:** `vector<int>& nums` (`1 <= nums.length <= 8`, `-10 <= nums[i] <= 10`).
- **Output:** `vector<vector<int>>` containing all distinct permutations.
- **Key Observations:**
  - Identical values at different indices (e.g. `nums = [1, 1, 2]`) would produce duplicate permutations if treated as distinct.
  - Sorting `nums` groups identical values together so we can enforce a canonical ordering among equal elements.

---

## D. Intuition
Sort `nums` first. Suppose `nums[i] == nums[i - 1]`. If `used[i - 1]` is `false`, that means `nums[i - 1]` is NOT currently in the prefix—it was already tried at this exact recursion level (and backtracked), or will be tried. Picking `nums[i]` while `nums[i - 1]` is unused would place the second copy before the first copy, generating the exact same permutation as placing the first copy before the second. Therefore, we skip `nums[i]` whenever `i > 0 && nums[i] == nums[i - 1] && !used[i - 1]`.

---

## E. Optimal Approach
1. Sort `nums` in ascending order.
2. Initialize `used(n, false)`, `current` (reserved to `n`), and `result`.
3. Define `backtrack(nums, used, current, result)`:
   - If `current.size() == nums.size()`, append `current` to `result` and return.
   - Loop `i` from `0` to `n - 1`:
     - If `used[i]`, `continue`.
     - If `i > 0 && nums[i] == nums[i - 1] && !used[i - 1]`, `continue`.
     - Mark `used[i] = true`, push `nums[i]` to `current`.
     - Recurse `backtrack(nums, used, current, result)`.
     - Pop from `current` and reset `used[i] = false`.
4. Return `result`.

---

## F. C++ Solution
Sorts `nums` and uses the `used[]` array with the condition `i > 0 && nums[i] == nums[i - 1] && !used[i - 1]` to prune duplicate branches at the same recursion level.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H10_permutations_ii/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n! \cdot n)$ in the worst case (when all elements are distinct). With duplicates, the number of unique permutations is $\frac{n!}{c_1! c_2! \cdots c_m!}$, and copying each takes $O(n)$.
- **Auxiliary Space:** $O(n)$ for the recursion stack, `used` array, and `current` vector (excluding the output).
- **Total Space:** $O(n! \cdot n)$ in the worst case to store the output.

---

## H. Dry Run
Input: `nums = [1, 1, 2]` (already sorted)

1. `current=[]`, `used=[F,F,F]`:
   - `i=0 (1)`: `used=[T,F,F]`, `current=[1]`:
     - `i=0`: `used[0]` is true -> skip.
     - `i=1 (1)`: `used[0]` is **true**, so `!used[0]` is false -> allowed! `used=[T,T,F]`, `current=[1,1]`:
       - `i=2 (2)`: `current=[1,1,2]` -> record `[1,1,2]`.
     - `i=2 (2)`: `used=[T,F,T]`, `current=[1,2]`:
       - `i=1 (1)`: `used[0]` is true -> allowed! `current=[1,2,1]` -> record `[1,2,1]`.
   - `i=1 (1)`: `nums[1] == nums[0]` and `!used[0]` is **true** -> **skipped!**
   - `i=2 (2)`: `used=[F,F,T]`, `current=[2]`:
     - `i=0 (1)`: `used=[T,F,T]`, `current=[2,1]`:
       - `i=1 (1)`: `used[0]` is true -> allowed! `current=[2,1,1]` -> record `[2,1,1]`.
     - `i=1 (1)`: `!used[0]` is true -> **skipped!**

Output: `[[1,1,2],[1,2,1],[2,1,1]]`.

---

## I. Edge Cases
- All elements identical, e.g., `[2, 2, 2]`: Only `i = 0` is ever picked at depth 0, `i = 1` at depth 1, `i = 2` at depth 2 -> returns `[[2, 2, 2]]`.
- Single element `[1]`: Returns `[[1]]`.
- All elements distinct: Behaves identically to Permutations (H09).

---

## J. Correctness Explanation
- **Canonical Ordering of Equal Elements:** The condition `!used[i - 1]` forces that among any group of identical values at indices $p, p+1, \dots, p+k-1$, index $p+j$ can only be placed *after* index $p+j-1$ has already been placed in `current`.
- **Bijection:** Every unique permutation of values corresponds to a **unique** permutation of indices in which equal values appear in strictly increasing index order. Thus every unique permutation is generated once and only once.

---

## K. Additional Learning Information
- **Key Takeaway:** Sorting + `!used[i - 1]` enforces that duplicate elements are used in left-to-right index order, eliminating duplicate permutations.
- **Pattern:** P82 · Permutations.
- **Common Mistakes:**
  - Forgetting to sort `nums` first.
  - Using `used[i - 1]` instead of `!used[i - 1]` (actually `used[i - 1]` also works by enforcing reverse index order, though `!used[i - 1]` is more intuitive because it skips immediately at the top level rather than pruning at the leaves).
- **Interview Tips:** Explain *why* `!used[i - 1]` is preferred over `used[i - 1]`: `!used[i - 1]` prunes at the root of duplicate subtrees, whereas `used[i - 1]` explores the subtree and only skips when the next duplicate is encountered.
- **Related Concepts:** Permutations (LeetCode 46), Next Permutation (LeetCode 31), Combination Sum II (LeetCode 40).
