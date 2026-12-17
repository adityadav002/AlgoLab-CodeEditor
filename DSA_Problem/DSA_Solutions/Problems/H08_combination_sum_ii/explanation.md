# H08 · Combination Sum II

## A. Problem Information
- **ID:** H08 (Numeric ID: 153)
- **Title:** Combination Sum II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/combination-sum-ii/
- **Topic(s):** Recursion, Backtracking
- **Pattern:** P83 · Combinations / Combination Sum
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Forward-only start index; reuse allowed => recurse with i; sort and skip same-level duplicates.
- **What You Learn (Hint / Learning):** Sort + skip duplicates
- **Complexity:** exponential
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given a collection of candidate numbers (`candidates`, which may contain **duplicates**) and a target number (`target`), find all **unique** combinations in `candidates` where the candidate numbers sum to `target`. Each number in `candidates` may only be used **once** in the combination, and the solution set must not contain duplicate combinations.

- **Input:** `vector<int>& candidates` (`1 <= candidates.length <= 100`, `1 <= candidates[i] <= 50`), `int target` (`1 <= target <= 30`).
- **Output:** `vector<vector<int>>` of unique combinations summing to `target`.
- **Key Observations:**
  - Duplicate values can exist in `candidates` (e.g. `[1, 1, 2]`), so we can use `[1, 1]` (two different indices) once, but we must not produce `[1, 2]` twice using the first `1` and then the second `1`.
  - Sorting brings identical values together, allowing us to skip duplicates at the same recursion depth.

---

## D. Intuition
Sort `candidates` first. At a fixed recursion depth (same `start`), if `i > start` and `candidates[i] == candidates[i - 1]`, choosing `candidates[i]` would explore a subset of combinations already explored by choosing `candidates[i - 1]` at this exact position. Skipping `candidates[i]` at the same level (`i > start`) avoids duplicate combinations while still allowing the second copy to be picked at a deeper level (`i == start` in the recursive call `i + 1`).

---

## E. Optimal Approach
1. Sort `candidates` in ascending order.
2. Define `backtrack(start, remaining, candidates, current, result)`:
   - If `remaining == 0`, push `current` to `result` and return.
   - Loop `i` from `start` to `candidates.size() - 1`:
     - **Same-level duplicate skip:** If `i > start && candidates[i] == candidates[i - 1]`, `continue`.
     - **Bound pruning:** If `candidates[i] > remaining`, `break`.
     - Append `candidates[i]` to `current`.
     - Recurse with `(i + 1, remaining - candidates[i])`.
     - Pop `candidates[i]` from `current`.
3. Call `backtrack(0, target, candidates, current, result)`.

---

## F. C++ Solution
Sorts `candidates` and uses `i > start && candidates[i] == candidates[i - 1]` to skip same-level duplicates while advancing `start` to `i + 1` on each recursive call.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H08_combination_sum_ii/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(2^N \cdot N)$ in the worst case (where $N = \text{candidates.size()}$), since each element is either included or excluded, and copying a valid combination takes $O(N)$ time. Sorting takes $O(N \log N)$, which is dominated by $O(2^N \cdot N)$.
- **Auxiliary Space:** $O(N)$ for the recursion stack and `current` vector (excluding the output).
- **Total Space:** $O(2^N \cdot N)$ in the worst case to store all unique combinations.

---

## H. Dry Run
Input: `candidates = [10, 1, 2, 7, 6, 1, 5]`, `target = 8`
Sorted: `[1, 1, 2, 5, 6, 7, 10]`

1. `backtrack(0, rem=8, [])`:
   - `i=0 (1)`: `current=[1]`, `backtrack(1, rem=7, [1])`:
     - `i=1 (1)` (`i == start`, so NOT skipped!): `current=[1,1]`, `backtrack(2, rem=6, [1,1])`:
       - ... finds `[1, 1, 6]`.
     - `i=2 (2)`: ... finds `[1, 2, 5]`.
     - `i=5 (7)`: ... finds `[1, 7]`.
   - `i=1 (1)`: `i > 0 && candidates[1] == candidates[0]` -> **skipped!** (Prevents duplicate `[1, 2, 5]` and `[1, 7]`).
   - `i=2 (2)`: `current=[2]`, `backtrack(3, rem=6, [2])`:
     - `i=4 (6)`: finds `[2, 6]`.
   - Remaining elements `>= 5` cannot sum to `8` without earlier elements.

Output: `[[1,1,6],[1,2,5],[1,7],[2,6]]`.

---

## I. Edge Cases
- All elements are identical, e.g., `[1, 1, 1, 1]`, `target = 2`: Returns `[[1, 1]]` only once.
- Sum of all elements `< target`: Returns `[]`.
- `candidates[0] > target`: Immediately breaks at `i = 0`, returning `[]`.

---

## J. Correctness Explanation
- **Uniqueness:** Suppose a value $v$ appears $c$ times consecutively in the sorted array at indices $[p, p+c-1]$. At any recursion level with `start <= p`, only index $p$ can be picked as the *first* occurrence of $v$ at this level. If $k$ copies of $v$ are used in a combination, they must be picked at indices $p, p+1, \dots, p+k-1$ across $k$ consecutive recursion levels. Hence each multiset of values has a unique index representation.
- **Completeness:** Any valid combination using $k$ copies of $v$ can always choose the leftmost $k$ available copies, which is never pruned by `i > start && candidates[i] == candidates[i - 1]`.

---

## K. Additional Learning Information
- **Key Takeaway:** `i > start && nums[i] == nums[i - 1]` is the canonical pattern to deduplicate combinations/subsets without using a hash set.
- **Pattern:** P83 · Combinations / Combination Sum.
- **Common Mistakes:**
  - Writing `i > 0` instead of `i > start`, which incorrectly skips picking a duplicate element at a deeper recursion level (breaking `[1, 1, 6]`).
  - Forgetting to sort `candidates` before applying the duplicate check.
- **Interview Tips:** Clearly contrast `i > start` (for combinations/subsets) vs. `i > 0 && !used[i - 1]` (for permutations).
- **Related Concepts:** Subsets II (LeetCode 90), Combination Sum III (LeetCode 216).
