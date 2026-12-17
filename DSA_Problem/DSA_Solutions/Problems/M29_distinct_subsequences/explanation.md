# M29 · Distinct Subsequences

## A. Problem Information
- **ID:** M29
- **Title:** Distinct Subsequences
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/distinct-subsequences/
- **Topic(s):** Dynamic Programming, Strings
- **Pattern:** P161 · DP on Strings
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Two-index state over prefixes; empty-prefix row/column as base cases. Subsequence != substring.
- **What You Learn (Hint/Learning):** Counting matches
- **Complexity:** O(m*n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given two strings `s` and `t`, return the number of distinct subsequences of `s` which equals `t`.
- **Input / Output:** Two strings `s` (length $m$) and `t` (length $n$); output is a 32-bit signed integer representing the count of distinct index sequences $0 \le i_1 < i_2 < \dots < i_n < m$ such that $s[i_1]s[i_2]\dots s[i_n] = t$.
- **Constraints:** $1 \le m, n \le 1000$; `s` and `t` consist of English letters; the final answer is guaranteed to fit in a 32-bit signed integer.
- **Key Observations:**
  - A subsequence is formed by deleting zero or more characters without reordering the remaining characters.
  - Two subsequences are distinct if they are formed using different sets of indices in `s`, even if the characters are identical.
  - If $m < n$, it is impossible to form `t`, so the answer is `0`.

## D. Intuition
For each character $s[i-1]$, we have two choices when trying to form the prefix $t[0 \dots j-1]$:
1. **Skip** $s[i-1]$: we still need to form $t[0 \dots j-1]$ from $s[0 \dots i-2]$.
2. **Match** $s[i-1]$ with $t[j-1]$ (only possible when $s[i-1] == t[j-1]$): we form $t[0 \dots j-2]$ from $s[0 \dots i-2]$ and append $s[i-1]$.

Because these two choices are mutually exclusive (one uses index $i-1$ for the last character of the target prefix and the other does not), the total number of ways is simply their sum.

## E. Optimal Approach
1. Define `dp[i][j]` as the number of distinct subsequences of `s[0..i-1]` that equal `t[0..j-1]`.
2. **Base cases:**
   - `dp[i][0] = 1` for all $0 \le i \le m$ (the empty string `""` is a subsequence of any string in exactly 1 way: delete all characters).
   - `dp[0][j] = 0` for all $1 \le j \le n$ (a non-empty string cannot be a subsequence of an empty string).
3. **Transition:**
   - `dp[i][j] = dp[i - 1][j]` (skip `s[i - 1]`).
   - If `s[i - 1] == t[j - 1]`, add `dp[i - 1][j - 1]` (use `s[i - 1]` to match `t[j - 1]`).
4. **Space Optimization:**
   - Since row `i` only depends on row `i - 1` (specifically `dp[i - 1][j]` and `dp[i - 1][j - 1]`), we can compress the 2D table into a 1D array `dp[0..n]` by iterating `j` from `min(i, n)` down to `1`.
   - Use `unsigned long long` to prevent signed integer overflow UB on intermediate prefix counts that may exceed `INT_MAX` before being filtered out by later unmatched characters.

## F. C++ Solution
Uses a 1D space-optimized bottom-up DP with backward inner-loop iteration and `unsigned long long` arithmetic.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M29_distinct_subsequences/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(m \cdot n)$ — nested loops over `i` from $1$ to $m$ and `j` from $\min(i, n)$ down to $1$.
- **Auxiliary Space Complexity:** $O(n)$ — single 1D `dp` array of size $n + 1$.
- **Total Space Complexity:** $O(m + n)$ including input strings.

## H. Dry Run
Input: `s = "rabbbit"`, `t = "rabbit"` ($m = 7, n = 6$).
Initially `dp = [1, 0, 0, 0, 0, 0, 0]`.
- `i=1 ('r')`: `j=1 ('r')` matches → `dp[1] += dp[0]` → `[1, 1, 0, 0, 0, 0, 0]`
- `i=2 ('a')`: `j=2 ('a')` matches → `dp[2] += dp[1]` → `[1, 1, 1, 0, 0, 0, 0]`
- `i=3 ('b')`: `j=3 ('b')` matches → `dp[3] += dp[2]` → `[1, 1, 1, 1, 0, 0, 0]`
- `i=4 ('b')`: `j=4 ('b')` matches → `dp[4] += dp[3]` (=1); `j=3 ('b')` matches → `dp[3] += dp[2]` (=2) → `[1, 1, 1, 2, 1, 0, 0]`
- `i=5 ('b')`: `j=4 ('b')` matches → `dp[4] += dp[3]` (=3); `j=3 ('b')` matches → `dp[3] += dp[2]` (=3) → `[1, 1, 1, 3, 3, 0, 0]`
- `i=6 ('i')`: `j=5 ('i')` matches → `dp[5] += dp[4]` (=3) → `[1, 1, 1, 3, 3, 3, 0]`
- `i=7 ('t')`: `j=6 ('t')` matches → `dp[6] += dp[5]` (=3) → `[1, 1, 1, 3, 3, 3, 3]`

Result: `dp[6] = 3`.

## I. Edge Cases
- `s.size() < t.size()`: Early return `0`.
- `s == t`: Returns `1`.
- No characters of `t` appear in `s`: Returns `0`.
- Repeated characters (e.g., `s = "aaa"`, `t = "aa"`): Returns $\binom{3}{2} = 3$.
- Large intermediate prefix counts: Handled safely without UB via `unsigned long long`.

## J. Correctness Explanation
**Invariant:** After processing the $i$-th character of `s`, `dp[j]` holds the exact number of distinct subsequences of `s[0..i-1]` equal to `t[0..j-1]` for all $0 \le j \le n$.
- Base case ($i = 0$): `dp[0] = 1`, `dp[j > 0] = 0`, which is exact.
- Inductive step: Updating `j` in descending order ensures `dp[j - 1]` still holds the $(i - 1)$-th row value when computing `dp[j]`. Every subsequence of `s[0..i-1]` matching `t[0..j-1]` either excludes `s[i-1]` (counted by old `dp[j]`) or ends at `s[i-1]` (counted by old `dp[j-1]` iff `s[i-1] == t[j-1]`). These sets are disjoint and exhaustive.

## K. Additional Learning Information
- **Key Takeaway:** Counting subsequences on two strings is a classic 2D prefix DP where reverse iteration compresses space from $O(m \cdot n)$ to $O(n)$.
- **Pattern:** P161 · DP on Strings (prefix matching).
- **Common Mistakes:**
  - Iterating `j` forward in the 1D DP, which overwrites `dp[j - 1]` before it is used (allowing `s[i - 1]` to match multiple characters of `t`).
  - Using signed `int` or `long long` for `dp`, which can cause signed overflow UB on adversarial inputs.
- **Interview Tips:** Start by explaining the 2D recurrence clearly, then show how each row only depends on the previous row and why iterating `j` backwards enables $O(n)$ space.
- **Related Concepts:** Edit Distance (LC 72), Longest Common Subsequence (LC 1143), Distinct Subsequences II (LC 940).
