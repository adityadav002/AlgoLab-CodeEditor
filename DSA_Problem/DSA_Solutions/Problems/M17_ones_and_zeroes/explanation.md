# M17 — Ones and Zeroes

## A. Problem Information
- **ID:** M17 (Num ID: 269)
- **Title:** Ones and Zeroes
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/ones-and-zeroes/
- **Topic(s):** Dynamic Programming, Array, String
- **Primary Pattern:** P152 · 0/1 Knapsack
- **Secondary Patterns:** -
- **Difficulty:** Medium

---

## B. Original Information from Excel
- **Approach:** `Take/skip each item once; the 1-D version iterates capacity DOWNWARD.`
- **What You Learn:** `2D knapsack`
- **Complexity:** `O(n*W)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given an array of binary strings `strs` and two integers `m` and `n`. Return the size of the **largest subset** of `strs` such that there are **at most** `m` `0`'s and `n` `1`'s in the subset.

- **Input:** `vector<string>& strs`, `int m`, `int n`
- **Output:** `int` — maximum number of strings in a valid subset.
- **Constraints:**
  - `1 <= strs.length <= 600`
  - `1 <= strs[i].length <= 100`
  - `strs[i]` consists only of `'0'` and `'1'`.
  - `1 <= m, n <= 100`
- **Key Observations:**
  - Each string `s` is an item with two weights: `zeros(s)` and `ones(s)`, and value `1`.
  - We have two knapsack capacities: `m` (max zeros) and `n` (max ones).
  - Each string can be chosen at most once -> **2D 0/1 Knapsack**.

---

## D. Intuition
Let `dp[i][j]` be the maximum number of strings we can pick using at most `i` `'0'`s and `j` `'1'`s.
For each string with `(zeros, ones)`:
- If we skip it: `dp[i][j]` remains unchanged.
- If we take it (when `i >= zeros` and `j >= ones`): `dp[i - zeros][j - ones] + 1`.
$$\text{dp}[i][j] = \max(\text{dp}[i][j], \text{dp}[i - \text{zeros}][j - \text{ones}] + 1)$$
To avoid using a 3D table `dp[k][i][j]`, we iterate both `i` and `j` **downward** so each string is used at most once.

---

## E. Optimal Approach
1. Create a 2D table `dp` of size `(m + 1) x (n + 1)` initialized to `0`.
2. For each string `s` in `strs`:
   - Count `zeros` and `ones` in `s`.
   - For `i` from `m` down to `zeros`:
     - For `j` from `n` down to `ones`:
       - `dp[i][j] = max(dp[i][j], dp[i - zeros][j - ones] + 1);`
3. Return `dp[m][n]`.

---

## F. C++ Solution
Uses a 2D `(m + 1) x (n + 1)` DP table with downward iteration on both capacity dimensions.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(L * m * n + total_chars)` where `L = strs.size()` and `total_chars` is the sum of lengths of all strings in `strs`. (`600 * 100 * 100 = 6 * 10^6` operations).
- **Auxiliary Space:** `O(m * n)` for the 2D `dp` table.
- **Total Space:** `O(m * n + total_chars)`.

---

## H. Dry Run
`strs = ["10", "0001", "111001", "1", "0"]`, `m = 3`, `n = 2`
1. `"10"` `(z=1, o=1)`: `dp[1..3][1..2]` becomes `1`.
2. `"0001"` `(z=3, o=1)`: `dp[3][1] = max(1, dp[0][0]+1) = 1`, `dp[3][2] = max(1, dp[0][1]+1) = 1`.
3. `"111001"` `(z=2, o=4)`: `o > n = 2`, inner loop `j >= 4` doesn't run.
4. `"1"` `(z=0, o=1)`: `dp[1..3][2]` becomes `2` (e.g. `"10"` + `"1"`).
5. `"0"` `(z=1, o=0)`: `dp[2..3][2]` becomes `3` (`"10"` + `"1"` + `"0"`).
6. **Result:** `dp[3][2] = 3`.

---

## I. Edge Cases
- **String exceeds `m` or `n`**: The inner loop (`i >= zeros` or `j >= ones`) simply does not execute.
- **No string fits**: `dp[m][n]` remains `0`.
- **Strings of only `'0'`s or only `'1'`s**: Handled naturally since `ones == 0` or `zeros == 0`.

---

## J. Correctness Explanation
- **Invariant:** After processing `k` strings, `dp[i][j]` is the maximum subset size from `strs[0..k-1]` using at most `i` `'0'`s and `j` `'1'`s.
- **Why downward in both dimensions:** `dp[i - zeros][j - ones]` has strictly smaller indices in at least one dimension (since `s.length() >= 1` implies `zeros + ones >= 1`). Iterating both `i` and `j` downward guarantees `dp[i - zeros][j - ones]` has not yet been updated for the current string.

---

## K. Additional Learning Information
- **Key Takeaway:** Multi-dimensional 0/1 Knapsack extends 1D 0/1 Knapsack by adding one capacity dimension and iterating **every** capacity dimension downward.
- **Pattern:** `P152 · 0/1 Knapsack`
- **Common Mistakes:**
  - Iterating `i` or `j` upward, which allows the same string to be picked multiple times.
  - Sorting strings greedily by length (fails because a slightly longer string might balance `'0'`s and `'1'`s poorly, or two short strings might be better than one medium string).
- **Interview Tips:** Note the space reduction from `O(L * m * n)` to `O(m * n)`.
- **Related Concepts:** Profitable Schemes (3D/2D knapsack counting), Partition Equal Subset Sum.
