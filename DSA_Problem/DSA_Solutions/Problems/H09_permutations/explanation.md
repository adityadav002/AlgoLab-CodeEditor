# H09 · Permutations

## A. Problem Information
- **ID:** H09 (Numeric ID: 154)
- **Title:** Permutations
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/permutations/
- **Topic(s):** Recursion, Backtracking
- **Pattern:** P82 · Permutations
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** used[] array (or swapping), no start index; skip duplicates via sort + same-level check.
- **What You Learn (Hint / Learning):** used[] array
- **Complexity:** O(n! * n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an array `nums` of **distinct** integers, return all possible permutations. You can return the answer in any order.

- **Input:** `vector<int>& nums` (`1 <= nums.length <= 6`, `-10 <= nums[i] <= 10`, all elements distinct).
- **Output:** `vector<vector<int>>` containing all $n!$ permutations.
- **Key Observations:**
  - Order matters: `[1, 2, 3]` and `[1, 3, 2]` are distinct permutations.
  - Unlike combinations, any unused element can be picked at any position, so there is no `start` index—instead we track which indices have already been used.

---

## D. Intuition
To build a permutation of length $n$, at each position `0..n-1` we can choose any element from `nums` that has not been used yet. A boolean array `used[i]` tracks whether `nums[i]` is currently in `current`. Once `current.size() == nums.size()`, we record `current`, then backtrack by popping the last element and resetting `used[i] = false`.

---

## E. Optimal Approach
1. Initialize `used(n, false)`, `current` (reserved to size `n`), and `result`.
2. Define `backtrack(nums, used, current, result)`:
   - If `current.size() == nums.size()`, append `current` to `result` and return.
   - Loop `i` from `0` to `n - 1`:
     - If `used[i]` is true, `continue`.
     - Mark `used[i] = true` and push `nums[i]` to `current`.
     - Recurse `backtrack(nums, used, current, result)`.
     - Pop from `current` and reset `used[i] = false`.
3. Return `result`.

*(Alternative: in-place swapping `swap(nums[idx], nums[i])` avoids the `used` array, though `used[]` generalizes directly to Permutations II with duplicates and preserves lexicographical order when sorted.)*

---

## F. C++ Solution
Uses a `used[]` boolean array with choose-explore-unchoose backtracking to generate all $n!$ permutations.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H09_permutations/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n! \cdot n)$. There are $n!$ permutations, and copying each permutation of length $n$ into `result` takes $O(n)$ time (the recursion tree has $\sum_{k=0}^{n} \frac{n!}{(n-k)!} \le e \cdot n!$ nodes).
- **Auxiliary Space:** $O(n)$ for the recursion call stack, `used` array, and `current` vector (excluding the output).
- **Total Space:** $O(n! \cdot n)$ to store all $n!$ permutations.

---

## H. Dry Run
Input: `nums = [1, 2, 3]`

1. `current=[]`, `used=[F,F,F]`:
   - `i=0 (1)`: `current=[1]`, `used=[T,F,F]`:
     - `i=1 (2)`: `current=[1,2]`, `used=[T,T,F]`:
       - `i=2 (3)`: `current=[1,2,3]` -> record `[1,2,3]`. Unchoose `3`.
     - Unchoose `2`.
     - `i=2 (3)`: `current=[1,3]`, `used=[T,F,T]`:
       - `i=1 (2)`: `current=[1,3,2]` -> record `[1,3,2]`. Unchoose `2`.
     - Unchoose `3`.
   - Unchoose `1`.
   - Similarly starting with `2` yields `[2,1,3], [2,3,1]`, and starting with `3` yields `[3,1,2], [3,2,1]`.

Output: `[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]`.

---

## I. Edge Cases
- Single element `nums = [1]`: Returns `[[1]]`.
- Negative numbers `nums = [-1, 0, 1]`: Handled identically since `used` tracks indices, not values.

---

## J. Correctness Explanation
- **Validity:** Because `used[i]` is set to `true` before recursing and reset to `false` only after returning, no index can appear more than once in `current`, and every `current` of size `n` is a valid permutation.
- **Completeness & Uniqueness:** At depth $d$, there are $n - d$ unused elements, each tried in a separate branch. Since all elements in `nums` are distinct, different choices at depth $d$ produce different prefixes, yielding all $n!$ distinct permutations.

---

## K. Additional Learning Information
- **Key Takeaway:** Permutations loop from `0` to `n - 1` with a `used[]` array, whereas combinations loop from `start` to `n - 1` without `used[]`.
- **Pattern:** P82 · Permutations.
- **Common Mistakes:**
  - Forgetting to reset `used[i] = false` on backtrack.
  - Using a `start` index like combinations, which misses elements before `start`.
- **Interview Tips:** Mention both the `used[]` approach (easy to extend to duplicates) and the in-place `swap` approach (saves the `used` array, though `O(n)` stack space still applies).
- **Related Concepts:** Permutations II (LeetCode 47), Next Permutation (LeetCode 31).
