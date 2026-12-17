# M19 · Longest Common Subsequence

## A. Problem Information
- **ID:** M19 (`num_id`: 271)
- **Title:** Longest Common Subsequence
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/longest-common-subsequence/
- **Topic(s):** Dynamic Programming, Strings
- **Pattern:** P156 · Longest Common Subsequence
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `dp[i][j] = match ? dp[i-1][j-1]+1 : max(dp[i-1][j], dp[i][j-1]).`
- **Hint / What You Learn:** Two-string table
- **Complexity:** `O(m*n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given two strings `text1` and `text2`, return the length of their longest common subsequence. If there is no common subsequence, return `0`.

A **subsequence** of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters. A **common subsequence** of two strings is a subsequence that is common to both strings.

- **Input:** Two strings `text1` and `text2` (`1 <= text1.length, text2.length <= 1000`, consisting of lowercase English letters).
- **Output:** An integer representing the length of the longest common subsequence.
- **Key Observations:**
  - The problem has optimal substructure: the LCS of prefixes `text1[0..i-1]` and `text2[0..j-1]` depends only on the LCS of smaller prefixes.
  - Because `m, n <= 1000`, an `O(m * n)` solution performs at most `10^6` operations, which easily passes within time limits.

## D. Intuition
Compare the last characters of the current prefixes `text1[0..i-1]` and `text2[0..j-1]`:
1. If `text1[i - 1] == text2[j - 1]`, both characters can be included at the end of the common subsequence, extending the LCS of `text1[0..i-2]` and `text2[0..j-2]` by `1`.
2. If they differ, they cannot both be the last character of the LCS. Thus, the LCS is the better of either skipping `text1[i - 1]` or skipping `text2[j - 1]`.

## E. Optimal Approach
Let `dp[i][j]` be the length of the LCS of `text1[0..i-1]` and `text2[0..j-1]`.
- **Base case:** `dp[0][j] = 0` and `dp[i][0] = 0` (empty string has LCS `0`).
- **Transition:**
  - If `text1[i - 1] == text2[j - 1]`: `dp[i][j] = dp[i - 1][j - 1] + 1`
  - Else: `dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])`

**Space Optimization:**
Each row `i` only depends on row `i - 1` (`dp[i-1][j]` and `dp[i-1][j-1]`) and the current row's previous column (`dp[i][j-1]`). By ensuring `text2` is the shorter string (`n <= m`) and maintaining a 1D array `dp` of size `n + 1` along with a `prev_diag` variable to hold `dp[i-1][j-1]`, we reduce space from `O(m * n)` to `O(min(m, n))`.

## F. C++ Solution
The solution swaps `text1` and `text2` if needed so `dp` has size `min(m, n) + 1`, then iterates through `text1` and `text2` using `prev_diag` to track the top-left diagonal state.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M19_longest_common_subsequence/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(m * n)`, where `m = text1.length` and `n = text2.length`. Every pair `(i, j)` is visited once in `O(1)` time.
- **Auxiliary Space Complexity:** `O(min(m, n))` for the 1D `dp` vector.
- **Total Space Complexity:** `O(m + n)` including the input strings.

## H. Dry Run
Let `text1 = "abcde"`, `text2 = "ace"`. (`m = 5, n = 3`)
Initialize `dp = [0, 0, 0, 0]`.
- `i = 1` (`'a'`):
  - `j = 1` (`'a'`): match -> `dp[1] = 0 + 1 = 1`
  - `j = 2` (`'c'`): mismatch -> `dp[2] = max(0, 1) = 1`
  - `j = 3` (`'e'`): mismatch -> `dp[3] = max(0, 1) = 1`
  - `dp = [0, 1, 1, 1]`
- `i = 2` (`'b'`): no match with `'a','c','e'` -> `dp = [0, 1, 1, 1]`
- `i = 3` (`'c'`):
  - `j = 1` (`'a'`): `dp[1] = 1`
  - `j = 2` (`'c'`): match with `prev_diag = 1` -> `dp[2] = 1 + 1 = 2`
  - `j = 3` (`'e'`): `dp[3] = max(1, 2) = 2`
  - `dp = [0, 1, 2, 2]`
- `i = 4` (`'d'`): no match -> `dp = [0, 1, 2, 2]`
- `i = 5` (`'e'`):
  - `j = 1` (`'a'`): `1`, `j = 2` (`'c'`): `2`
  - `j = 3` (`'e'`): match with `prev_diag = 2` -> `dp[3] = 2 + 1 = 3`
Result: `dp[3] = 3` (`"ace"`).

## I. Edge Cases
- No common characters (`"abc"`, `"def"`): returns `0`.
- Identical strings (`"abc"`, `"abc"`): returns `3`.
- Single-character strings (`"a"`, `"a"` or `"a"`, `"b"`): returns `1` or `0`.
- One string is a subsequence of the other (`"ace"`, `"abcde"`): returns `3`.

## J. Correctness Explanation
By induction on `i + j`:
- Base cases `i = 0` or `j = 0` are trivially `0`.
- For `i, j >= 1`, any common subsequence of `text1[0..i-1]` and `text2[0..j-1]` either uses both `text1[i-1]` and `text2[j-1]` (only possible when they are equal, giving length `dp[i-1][j-1] + 1`), or omits at least one of them (giving `max(dp[i-1][j], dp[i][j-1])`). Note that when they are equal, `dp[i-1][j-1] + 1 >= max(dp[i-1][j], dp[i][j-1])` always holds because adding one character to both prefixes can increase LCS by at most 1.
- Saving `temp = dp[j]` before overwriting `dp[j]` preserves `dp[i-1][j]` as `prev_diag` for `j + 1`, maintaining exact equivalence to the 2D table.

## K. Additional Learning Information
- **Key Takeaway:** Two-string DP states `(i, j)` over prefixes can almost always be space-compressed to 1D using a `prev_diag` variable.
- **Pattern:** P156 · Longest Common Subsequence.
- **Common Mistakes:** Forgetting to save `dp[j]` before updating it (overwriting `dp[i-1][j]` before `j+1` needs it as `prev_diag`), or iterating `j` backwards (which breaks the `dp[j-1]` dependency from the current row).
- **Interview Tips:** Mention the 2D recurrence first, then show how rolling array / `prev_diag` reduces space to `O(min(m, n))`.
- **Related Concepts:** Edit Distance, Shortest Common Supersequence, Longest Palindromic Subsequence, Diff utilities.
