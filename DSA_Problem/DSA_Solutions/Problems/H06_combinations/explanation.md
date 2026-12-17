# H06 · Combinations

## A. Problem Information
- **ID:** H06 (Numeric ID: 151)
- **Title:** Combinations
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/combinations/
- **Topic(s):** Recursion, Backtracking
- **Pattern:** P83 · Combinations / Combination Sum
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** Forward-only start index; reuse allowed => recurse with i; sort and skip same-level duplicates.
- **What You Learn (Hint / Learning):** Forward-only start
- **Complexity:** exponential
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given two integers `n` and `k`, return all possible combinations of `k` numbers chosen from the range `[1, n]`. You may return the answer in any order.

- **Input:** Two integers `n` and `k` (`1 <= n <= 20`, `1 <= k <= n`).
- **Output:** `vector<vector<int>>` containing all $\binom{n}{k}$ unique $k$-element subsets of $\{1, 2, \dots, n\}$.
- **Key Observations:**
  - Order within a combination does not matter: `[1, 2]` and `[2, 1]` are the same combination.
  - Each number in `[1, n]` can be used at most once in a combination.
  - Enforcing strictly increasing order (`start` index moving forward) guarantees each combination is generated exactly once.

---

## D. Intuition
If we build a combination from left to right and always pick the next number strictly larger than the previous number, we avoid generating permutations of the same subset. Furthermore, if we currently have `current.size()` elements and need `needed = k - current.size()` more elements, we do not need to try starting from any number `i` where fewer than `needed` numbers remain in `[i, n]`. That gives the tight upper bound `i <= n - needed + 1`.

---

## E. Optimal Approach
1. Maintain a `current` vector representing the partial combination and a `result` vector for completed combinations.
2. Define `backtrack(start, n, k, current, result)`:
   - **Base case:** If `current.size() == k`, append `current` to `result` and return.
   - **Pruning bound:** Compute `needed = k - current.size()`. Loop `i` from `start` to `n - needed + 1`.
   - **Choose-Explore-Unchoose:** Push `i` into `current`, recurse with `start = i + 1`, then pop `i` from `current`.
3. Start with `backtrack(1, n, k, current, result)`.

---

## F. C++ Solution
Uses recursive backtracking with a forward-only `start` index and remaining-elements bound pruning (`i <= n - needed + 1`).

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H06_combinations/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O\left(k \cdot \binom{n}{k}\right)$. There are $\binom{n}{k}$ valid combinations, and copying each combination of length $k$ into `result` takes $O(k)$ time. With the upper-bound pruning, every branch leads to valid combinations without dead-end leaves.
- **Auxiliary Space:** $O(k)$ for the recursion call stack and `current` vector (excluding the output).
- **Total Space:** $O\left(k \cdot \binom{n}{k}\right)$ to store all $\binom{n}{k}$ combinations of size $k$.

---

## H. Dry Run
Input: `n = 4, k = 2`

1. `backtrack(1, current=[])`, `needed = 2`, loop `i = 1..3`:
   - `i = 1`: `current = [1]`, recurse `backtrack(2, [1])`, `needed = 1`, loop `i = 2..4`:
     - `i = 2`: `current = [1, 2]` -> size 2, record `[1, 2]`, pop `2`.
     - `i = 3`: `current = [1, 3]` -> size 2, record `[1, 3]`, pop `3`.
     - `i = 4`: `current = [1, 4]` -> size 2, record `[1, 4]`, pop `4`.
     - Pop `1`.
   - `i = 2`: `current = [2]`, recurse `backtrack(3, [2])`, `needed = 1`, loop `i = 3..4`:
     - `i = 3`: record `[2, 3]`.
     - `i = 4`: record `[2, 4]`.
     - Pop `2`.
   - `i = 3`: `current = [3]`, recurse `backtrack(4, [3])`, `needed = 1`, loop `i = 4..4`:
     - `i = 4`: record `[3, 4]`.
     - Pop `3`.
   - Loop ends at `i = 3` (`4 - 2 + 1 = 3`), skipping `i = 4` since `[4]` cannot reach size 2.

Output: `[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]`.

---

## I. Edge Cases
- `k == 1`: Returns `[[1], [2], ..., [n]]`.
- `k == n`: Upper bound `n - needed + 1` equals `start` at every level, immediately producing `[[1, 2, ..., n]]` with zero wasted branches.
- `n = 1, k = 1`: Returns `[[1]]`.

---

## J. Correctness Explanation
- **Uniqueness:** Because `backtrack` only considers `i >= start` and passes `i + 1` to the recursive call, every generated sequence is strictly increasing ($x_1 < x_2 < \dots < x_k$). Two distinct combinations cannot produce the same strictly increasing sequence.
- **Completeness:** Every $k$-element subset of $\{1, \dots, n\}$ has a unique sorted representation $(x_1, \dots, x_k)$. At step $j$, $x_j$ must leave at least $k - j$ elements in $\{x_j + 1, \dots, n\}$, so $x_j \le n - (k - j) = n - \text{needed} + 1$. Thus the pruning never discards any valid combination.

---

## K. Additional Learning Information
- **Key Takeaway:** Use a forward-only `start` index to generate combinations in canonical increasing order and prune using the remaining capacity `n - needed + 1`.
- **Pattern:** P83 · Combinations / Combination Sum.
- **Common Mistakes:**
  - Starting the loop from `1` instead of `start`, which generates permutations instead of combinations.
  - Forgetting `current.pop_back()` after recursion.
- **Interview Tips:** Mentioning the `n - needed + 1` pruning shows attention to cutting dead branches cleanly.
- **Related Concepts:** Subsets (LeetCode 78), Combination Sum (LeetCode 39), Pascal's Identity $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$.
