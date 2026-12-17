# K16 · Candy

## A. Problem Information
- **ID:** K16
- **Title:** Candy
- **Platform:** LeetCode (135)
- **URL:** https://leetcode.com/problems/candy/
- **Topic(s):** Greedy, Array
- **Pattern:** P126 · Sorting-Based Greedy (Primary), P16 · Prefix/Suffix Two-Pass (Secondary)
- **Difficulty:** Hard (Excel Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** Find the sort key that makes the local choice safe; test it against a small counterexample.
- **Hint / What You Learn:** Two-pass constraints
- **Expected Complexity:** O(n log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
There are `n` children standing in a line, each with an integer rating `ratings[i]`. We must distribute candies to them such that:
1. Every child gets **at least 1** candy.
2. Children with a **higher rating** get **more candies** than their immediate neighbors (left and right).

Return the **minimum** total number of candies needed.

**Constraints (LeetCode 135):**
- $1 \le n \le 2 \times 10^4$
- $0 \le \text{ratings}[i] \le 2 \times 10^4$

**Key Observations:**
- Equal adjacent ratings (`ratings[i] == ratings[i - 1]`) impose **no** relative candy constraint—one child can get 1 candy even if the equal-rated neighbor got more.
- The constraint splits cleanly into two independent directional rules:
  - Left rule: if `ratings[i] > ratings[i - 1]`, then `candies[i] > candies[i - 1]`.
  - Right rule: if `ratings[i] > ratings[i + 1]`, then `candies[i] > candies[i + 1]`.

---

## D. Intuition
- **Sorting-Based Greedy ($O(n \log n)$):** If we sort indices by `ratings[i]` ascending, when we process child `i`, any neighbor with a strictly smaller rating has already been finalized! So `candies[i]` only needs to be `1 + max(candies[j] for neighbor j with ratings[j] < ratings[i])`.
- **Two-Pass Greedy ($O(n)$):** Even better, because dependencies only flow along strictly increasing chains from left-to-right or right-to-left, we don't need to sort at all:
  1. Start with `candies[i] = 1` for all `i`.
  2. Sweep left-to-right: if `ratings[i] > ratings[i - 1]`, set `candies[i] = candies[i - 1] + 1`.
  3. Sweep right-to-left: if `ratings[i] > ratings[i + 1]`, set `candies[i] = max(candies[i], candies[i + 1] + 1)`.
  Taking the `max` in the second pass ensures the left-to-right constraint is never violated while satisfying the right-to-left constraint with the minimum possible value.

---

## E. Optimal Approach
1. Handle `n <= 1` by returning `n`.
2. Allocate `vector<int> candies(n, 1)`.
3. **Left-to-right pass (`i = 1` to `n - 1`):**
   - If `ratings[i] > ratings[i - 1]`, update `candies[i] = candies[i - 1] + 1`.
4. **Right-to-left pass (`i = n - 2` down to `0`):**
   - Accumulate `totalCandies = candies[n - 1]`.
   - If `ratings[i] > ratings[i + 1]`, update `candies[i] = max(candies[i], candies[i + 1] + 1)`.
   - Add `candies[i]` to `totalCandies`.
5. Return `totalCandies`.

*(Note: A single-pass $O(n)$ time, $O(1)$ space slope-counting solution also exists, but the two-pass approach is far less error-prone and already optimal $O(n)$ time.)*

---

## F. C++ Solution
Implemented in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/K16_candy/solution.cpp).
Uses two linear passes over a `candies` vector initialized to `1`, achieving $O(n)$ time—strictly faster than the $O(n \log n)$ sorting-based greedy.

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — two linear passes over the `ratings` array.
- **Auxiliary Space:** $O(n)$ — for the `candies` array of size `n`.
- **Total Space:** $O(n)$.

---

## H. Dry Run
Suppose `ratings = [1, 0, 2]`:
1. Initialize `candies = [1, 1, 1]`.
2. **Left-to-right pass:**
   - `i = 1`: `0 > 1` is false -> `[1, 1, 1]`.
   - `i = 2`: `2 > 0` is true -> `candies[2] = candies[1] + 1 = 2` -> `[1, 1, 2]`.
3. **Right-to-left pass:**
   - `totalCandies = candies[2] = 2`.
   - `i = 1`: `0 > 2` is false -> `candies[1] = 1`, `totalCandies = 3`.
   - `i = 0`: `1 > 0` is true -> `candies[0] = max(1, candies[1] + 1) = 2`, `totalCandies = 5`.
4. Return `5`.

---

## I. Edge Cases
- **Single child (`n = 1`):** Returns `1`.
- **All equal ratings (`[2, 2, 2]`):** Every child gets `1` candy, total `3`.
- **Strictly increasing or decreasing:** Forms `1, 2, ..., n`, total $n(n+1)/2$.
- **Peak / Valley:** Peak gets `max(left_chain_len, right_chain_len) + 1`.

---

## J. Correctness Explanation
Let $L[i]$ be the length of the longest strictly increasing contiguous subarray ending at $i$ (from the left), and $R[i]$ be the length of the longest strictly decreasing contiguous subarray starting at $i$ (towards the right).
- Any valid assignment must give child $i$ at least $L[i]$ candies (by induction along the left-increasing chain) and at least $R[i]$ candies (by induction along the right-decreasing chain).
- Therefore, $\max(L[i], R[i])$ is a **lower bound** for every child $i$.
- After pass 1, `candies[i] == L[i]`. After pass 2, `candies[i] == max(L[i], R[i])`.
- Does `candies[i] = max(L[i], R[i])` satisfy all neighbor constraints? Yes: if `ratings[i] > ratings[i-1]`, then $L[i] = L[i-1] + 1$ and $R[i-1] = 1 \le L[i-1]$, so $\max(L[i], R[i]) \ge L[i] > L[i-1] = \max(L[i-1], R[i-1])$. By symmetry, the right constraint also holds. Thus it is both valid and minimal.

---

## K. Additional Learning Information
- **Key Takeaway:** Two-directional neighbor constraints can often be decoupled into a forward pass and a backward pass combined with `max()`.
- **Pattern:** P16 · Prefix/Suffix Two-Pass & P126 · Sorting-Based Greedy.
- **Common Mistakes:**
  - Forgetting `max(candies[i], candies[i + 1] + 1)` in the second pass (overwriting `candies[i]` directly breaks the left-to-right guarantee).
  - Treating `ratings[i] == ratings[i - 1]` as requiring equal candies (it does not; equal ratings can have different candy counts).
- **Interview Tips:** Present the sorting intuition first if asked how to discover the greedy, then optimize to the $O(n)$ two-pass solution.
- **Related Concepts:** Trapping Rain Water (two-pass prefix/suffix max), Best Time to Buy and Sell Stock III.
