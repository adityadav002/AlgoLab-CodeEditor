# H07 · Combination Sum

## A. Problem Information
- **ID:** H07 (Numeric ID: 152)
- **Title:** Combination Sum
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/combination-sum/
- **Topic(s):** Recursion, Backtracking
- **Pattern:** P83 · Combinations / Combination Sum
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Forward-only start index; reuse allowed => recurse with i; sort and skip same-level duplicates.
- **What You Learn (Hint / Learning):** Reuse allowed
- **Complexity:** exponential
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given an array of **distinct** positive integers `candidates` and a target integer `target`, return a list of all unique combinations of `candidates` where the chosen numbers sum to `target`. The same number may be chosen from `candidates` an **unlimited number of times**. Two combinations are unique if the frequency of at least one of the chosen numbers is different.

- **Input:** `vector<int>& candidates` (`1 <= candidates.length <= 30`, `2 <= candidates[i] <= 40`, distinct), `int target` (`1 <= target <= 40`).
- **Output:** `vector<vector<int>>` of all valid combinations.
- **Key Observations:**
  - Candidates are all positive ($\ge 2$), so adding more elements strictly increases the sum.
  - Unlimited reuse of `candidates[i]` means after picking `candidates[i]`, the next recursive call can still start at `i` (not `i + 1`).
  - Forward-only `start` index prevents generating duplicate combinations in different orders (e.g., `[2, 3]` and `[3, 2]`).

---

## D. Intuition
Sort `candidates` first. At any step with `remaining` sum left to form and starting index `start`, we iterate `i` from `start` to `candidates.size() - 1`. If `candidates[i] > remaining`, we can `break` immediately because all later elements are even larger. Otherwise, we include `candidates[i]` and recurse with `start = i` (allowing reuse of `candidates[i]`) and `remaining - candidates[i]`.

---

## E. Optimal Approach
1. Sort `candidates` in ascending order to enable early termination when `candidates[i] > remaining`.
2. Define `backtrack(start, remaining, candidates, current, result)`:
   - If `remaining == 0`, push `current` to `result` and return.
   - Loop `i` from `start` to `candidates.size() - 1`:
     - If `candidates[i] > remaining`, `break`.
     - Append `candidates[i]` to `current`.
     - Recurse with `(i, remaining - candidates[i])`.
     - Pop `candidates[i]` from `current`.
3. Call `backtrack(0, target, candidates, current, result)`.

---

## F. C++ Solution
Sorts `candidates`, then runs forward-only backtracking with `start = i` for unlimited reuse and early `break` pruning when `candidates[i] > remaining`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H07_combination_sum/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O\left(N^{\frac{T}{M} + 1}\right)$ in the worst case, where $N = \text{candidates.size()}$, $T = \text{target}$, and $M = \min(\text{candidates})$. The maximum recursion depth is $\lfloor T / M \rfloor$, and each node branches up to $N$ times.
- **Auxiliary Space:** $O(T / M)$ for the recursion stack and `current` vector (excluding the output).
- **Total Space:** $O(\text{number of valid combinations} \times \text{average length})$ plus $O(T / M)$ stack space.

---

## H. Dry Run
Input: `candidates = [2, 3, 6, 7]`, `target = 7`

1. `backtrack(0, rem=7, [])`:
   - `i=0 (2)`: `current=[2]`, `backtrack(0, rem=5, [2])`:
     - `i=0 (2)`: `current=[2,2]`, `backtrack(0, rem=3, [2,2])`:
       - `i=0 (2)`: `current=[2,2,2]`, `backtrack(0, rem=1, [2,2,2])`: `candidates[0]=2 > 1` -> `break`. Pop `2`.
       - `i=1 (3)`: `current=[2,2,3]`, `backtrack(1, rem=0, [2,2,3])` -> record `[2,2,3]`. Pop `3`.
       - `i=2 (6)`: `6 > 3` -> `break`.
     - Pop `2`.
     - `i=1 (3)`: `current=[2,3]`, `backtrack(1, rem=2, [2,3])`: `candidates[1]=3 > 2` -> `break`. Pop `3`.
     - `i=2 (6)`: `6 > 5` -> `break`.
   - Pop `2`.
   - `i=1 (3)`: `current=[3]`, `backtrack(1, rem=4, [3])`:
     - `i=1 (3)`: `rem=1` -> fails.
     - `i=2 (6)`: `6 > 4` -> `break`.
   - Pop `3`.
   - `i=2 (6)`: `current=[6]`, `rem=1` -> fails. Pop `6`.
   - `i=3 (7)`: `current=[7]`, `rem=0` -> record `[7]`. Pop `7`.

Output: `[[2,2,3],[7]]`.

---

## I. Edge Cases
- `target` smaller than all `candidates`: Loop breaks immediately at `i = 0`, returning `[]`.
- `candidates` has 1 element: Either `[c, c, ..., c]` if `target % c == 0`, or `[]`.
- All `candidates` are positive, so recursion always terminates cleanly.

---

## J. Correctness Explanation
- **Uniqueness:** Indices chosen along any root-to-leaf path are non-decreasing ($i_1 \le i_2 \le \dots \le i_m$). Since `candidates` has distinct values, each multiset of chosen numbers corresponds to a unique non-decreasing index sequence.
- **Completeness:** Every valid multiset can be ordered by non-decreasing index in the sorted `candidates` array, and the search explores all such prefixes whose sum does not exceed `target`.

---

## K. Additional Learning Information
- **Key Takeaway:** Passing `i` instead of `i + 1` allows unlimited reuse of the current element while still preventing permutations of different elements.
- **Pattern:** P83 · Combinations / Combination Sum.
- **Common Mistakes:**
  - Passing `0` instead of `i` in the recursive call, which generates duplicate permutations like `[2, 3]` and `[3, 2]`.
  - Using `continue` instead of `break` after sorting when `candidates[i] > remaining` (still correct, but `break` saves unnecessary iterations).
- **Interview Tips:** Explain why sorting + `break` prunes the search tree and how `start = i` differs from `start = i + 1` (Combination Sum II).
- **Related Concepts:** Combination Sum II (LeetCode 40), Coin Change II (LeetCode 518 — DP when only count is needed).
