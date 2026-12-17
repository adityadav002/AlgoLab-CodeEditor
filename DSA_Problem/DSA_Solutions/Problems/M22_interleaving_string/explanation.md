# M22 · Interleaving String

## A. Problem Information
- **ID:** M22 (`num_id`: 274)
- **Title:** Interleaving String
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/interleaving-string/
- **Topic(s):** Dynamic Programming, Strings
- **Pattern:** P161 · DP on Strings
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `Two-index state over prefixes; empty-prefix row/column as base cases. Subsequence != substring.`
- **Hint / What You Learn:** Two-pointer state
- **Complexity:** `O(m*n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given strings `s1`, `s2`, and `s3`, find whether `s3` is formed by an **interleaving** of `s1` and `s2`.
An interleaving of two strings `s` and `t` is a configuration where `s` and `t` are divided into `n` and `m` substrings respectively, such that `s = s1 + s2 + ... + sn`, `t = t1 + t2 + ... + tm`, `|n - m| <= 1`, and the interleaving is `s1 + t1 + s2 + t2 + ...` or `t1 + s1 + t2 + s2 + ...`. Equivalently, `s3` can be partitioned into two disjoint subsequences equal to `s1` and `s2`.

- **Input:** Three strings `s1`, `s2`, `s3` (`0 <= s1.length, s2.length <= 100`, `0 <= s3.length <= 200`, lowercase English letters).
- **Output:** `true` if `s3` is an interleaving of `s1` and `s2`, `false` otherwise.
- **Key Observations:**
  - If `s1.length + s2.length != s3.length`, the answer is immediately `false`.
  - When we have used `i` characters from `s1` and `j` characters from `s2`, we must have formed `s3[0..i+j-1]`. Thus the index in `s3` is uniquely determined by `i + j`.

## D. Intuition
A greedy two-pointer approach fails when `s1[i] == s2[j] == s3[i+j]`, because we don't know which branch will succeed later. Instead, we track reachability with DP: `dp[i][j]` is `true` if `s3[0..i+j-1]` can be formed by interleaving `s1[0..i-1]` and `s2[0..j-1]`.

## E. Optimal Approach
1. Check `s1.size() + s2.size() != s3.size()`; if unequal, return `false`.
2. Swap `s1` and `s2` if `s1.size() < s2.size()` so `n = min(m, n)`.
3. Use a 1D boolean array `dp` of size `n + 1`:
   - Base case (`i = 0`): `dp[0] = true`, and `dp[j] = dp[j - 1] && (s2[j - 1] == s3[j - 1])`.
   - For `i = 1..m`:
     - Update `dp[0] = dp[0] && (s1[i - 1] == s3[i - 1])`.
     - For `j = 1..n`:
       `dp[j] = (dp[j] && s1[i - 1] == s3[i + j - 1]) || (dp[j - 1] && s2[j - 1] == s3[i + j - 1])`.
4. Return `dp[n]`.

## F. C++ Solution
Uses a 1D boolean DP table of size `min(m, n) + 1`, updating in place row by row.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M22_interleaving_string/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(m * n)`, where `m = s1.length` and `n = s2.length`.
- **Auxiliary Space Complexity:** `O(min(m, n))` for the 1D `dp` vector.
- **Total Space Complexity:** `O(m + n)` including the input strings.

## H. Dry Run
Let `s1 = "aabcc"`, `s2 = "dbbca"`, `s3 = "aadbbcbcac"` (`m = 5, n = 5`).
- `i = 0`: `dp = [T, F, F, F, F, F]` (`s2[0] = 'd' != 'a'`).
- `i = 1` (`'a'`): `dp[0] = T` (`'a'=='a'`), rest `F`.
- `i = 2` (`'a'`): `dp[0] = T` (`'a'=='a'`), `j = 1` (`'d'=='d'` and `dp[0]=T`) -> `dp[1] = T`, `j = 2` (`'b'=='b'`) -> `dp[2] = T`, `j = 3` (`'b'=='b'`) -> `dp[3] = T`, `j = 4` (`'c'=='c'`) -> `dp[4] = T`, `j = 5` (`'a'!='b'`) -> `F`.
  `dp = [T, T, T, T, T, F]`.
- Continuing through `i = 3..5`, `dp[5]` becomes `true`.
Result: `true`.

## I. Edge Cases
- Empty strings: `s1 = "", s2 = "", s3 = ""` returns `true`.
- One empty string: `s1 = "", s2 = "abc", s3 = "abc"` returns `true`.
- Length mismatch: `s1 = "a", s2 = "b", s3 = "abc"` returns `false`.
- Identical prefix characters causing ambiguity: handled by `||` in the transition.

## J. Correctness Explanation
By induction on `i + j`:
- `dp[0][0] = true` (empty strings interleave to empty string).
- `s3[0..i+j-1]` is a valid interleaving of `s1[0..i-1]` and `s2[0..j-1]` if and only if its last character `s3[i+j-1]` comes from `s1[i-1]` (requiring `dp[i-1][j] == true` and `s1[i-1] == s3[i+j-1]`) or from `s2[j-1]` (requiring `dp[i][j-1] == true` and `s2[j-1] == s3[i+j-1]`).
- Since `dp[i][j]` only depends on `dp[i-1][j]` (still in `dp[j]`) and `dp[i][j-1]` (already updated in `dp[j-1]`), the 1D update is exact.

## K. Additional Learning Information
- **Key Takeaway:** Two-pointer greedy fails when characters from both strings match the target; DP over `(i, j)` explores both choices in polynomial time.
- **Pattern:** P161 · DP on Strings.
- **Common Mistakes:** Forgetting the initial length check `s1.size() + s2.size() != s3.size()`, or forgetting to update `dp[0]` inside the outer loop.
- **Interview Tips:** Mention the `O(min(m, n))` space follow-up directly!
- **Related Concepts:** Edit Distance, Distinct Subsequences, Regular Expression Matching.
