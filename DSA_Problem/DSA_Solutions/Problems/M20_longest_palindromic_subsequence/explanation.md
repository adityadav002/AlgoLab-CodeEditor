# M20 · Longest Palindromic Subsequence

## A. Problem Information
- **ID:** M20 (`num_id`: 272)
- **Title:** Longest Palindromic Subsequence
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/longest-palindromic-subsequence/
- **Topic(s):** Dynamic Programming, Strings
- **Pattern:** P157 · Longest Palindromic Subsequence (Secondary: P156 · Longest Common Subsequence)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `LCS of the string and its reverse, or interval DP.`
- **Hint / What You Learn:** LCS with the reverse
- **Complexity:** `O(n^2)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a string `s`, find the longest palindromic subsequence's length in `s`.

A **subsequence** is a sequence that can be derived from another sequence by deleting some or no elements without changing the order of the remaining elements.

- **Input:** A string `s` (`1 <= s.length <= 1000`, consisting of lowercase English letters).
- **Output:** An integer representing the length of the longest palindromic subsequence in `s`.
- **Key Observations:**
  - A palindrome reads the same forwards and backwards, so any palindromic subsequence of `s` is a common subsequence of `s` and `reverse(s)` (and vice versa).
  - Equivalently, we can use interval DP `dp[i][j]` for the substring `s[i..j]`.

## D. Intuition
Consider the endpoints `s[i]` and `s[j]` of the substring `s[i..j]`:
- If `s[i] == s[j]`, they can form the outer pair of a palindrome, adding `2` to the longest palindromic subsequence of `s[i+1..j-1]`.
- If `s[i] != s[j]`, they cannot both be part of the outer pair, so we take the maximum of `s[i+1..j]` and `s[i..j-1]`.

## E. Optimal Approach
Using space-optimized interval DP:
Let `dp[i][j]` be the LPS length of `s[i..j]`.
- **Base case:** `dp[i][i] = 1` for all `0 <= i < n`, and `dp[i][j] = 0` for `i > j`.
- **Transition (for `i < j`):**
  - If `s[i] == s[j]`: `dp[i][j] = dp[i + 1][j - 1] + 2`
  - Else: `dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])`

Because `dp[i][j]` only depends on row `i + 1` (`dp[i+1][j]` and `dp[i+1][j-1]`) and `dp[i][j-1]` in the current row, we iterate `i` from `n - 1` down to `0` and `j` from `i + 1` to `n - 1` using a 1D array `dp` of size `n` and a `prev_diag` variable for `dp[i+1][j-1]`.

**Alternative:** Compute `LCS(s, reverse(s))`, which also takes `O(n^2)` time and `O(n)` space, though interval DP avoids creating the reversed string and skips `j < i`.

## F. C++ Solution
The implementation uses 1D interval DP iterating `i` backwards and `j` forwards, tracking `prev_diag` for `dp[i+1][j-1]`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M20_longest_palindromic_subsequence/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n^2)`, where `n = s.length`. We evaluate `n * (n - 1) / 2` pairs `(i, j)`.
- **Auxiliary Space Complexity:** `O(n)` for the 1D `dp` vector.
- **Total Space Complexity:** `O(n)` including input.

## H. Dry Run
Let `s = "bbbab"` (`n = 5`).
- `i = 4` (`'b'`): `dp[4] = 1`. `dp = [0, 0, 0, 0, 1]`
- `i = 3` (`'a'`): `dp[3] = 1`, `j = 4` (`'b' != 'a'`): `dp[4] = max(1, 1) = 1`. `dp = [0, 0, 0, 1, 1]`
- `i = 2` (`'b'`): `dp[2] = 1`, `prev_diag = 0`:
  - `j = 3` (`'a'`): `dp[3] = max(1, 1) = 1`, `prev_diag = 1`
  - `j = 4` (`'b' == 'b'`): `dp[4] = 1 + 2 = 3`, `prev_diag = 1`
  - `dp = [0, 0, 1, 1, 3]`
- `i = 1` (`'b'`): `dp[1] = 1`, `prev_diag = 0`:
  - `j = 2` (`'b'`): `dp[2] = 0 + 2 = 2`, `prev_diag = 1`
  - `j = 3` (`'a'`): `dp[3] = max(1, 2) = 2`, `prev_diag = 1`
  - `j = 4` (`'b'`): `dp[4] = 1 + 2 = 3`, `prev_diag = 3`
  - `dp = [0, 1, 2, 2, 3]`
- `i = 0` (`'b'`): `dp[0] = 1`, `prev_diag = 0`:
  - `j = 1` (`'b'`): `dp[1] = 0 + 2 = 2`, `prev_diag = 1`
  - `j = 2` (`'b'`): `dp[2] = 1 + 2 = 3`, `prev_diag = 2`
  - `j = 3` (`'a'`): `dp[3] = max(2, 3) = 3`, `prev_diag = 2`
  - `j = 4` (`'b'`): `dp[4] = 2 + 2 = 4`
Result: `dp[4] = 4` (`"bbbb"`).

## I. Edge Cases
- Single character (`"a"`): returns `1`.
- All identical characters (`"aaaa"`): returns `4`.
- All distinct characters (`"abcd"`): returns `1`.
- Already a palindrome (`"racecar"`): returns `7`.

## J. Correctness Explanation
For any interval `[i, j]` (`i < j`):
- A palindromic subsequence of `s[i..j]` either includes both `s[i]` and `s[j]` (valid iff `s[i] == s[j]`, yielding `2 + LPS(i+1, j-1)`), or excludes at least one of them (yielding `max(LPS(i+1, j), LPS(i, j-1))`).
- When `s[i] == s[j]`, `2 + LPS(i+1, j-1)` is always at least `max(LPS(i+1, j), LPS(i, j-1))` because adding one character to a subproblem can increase its LPS by at most `1`.
- Iterating `i` from `n-1` down to `0` ensures `dp[i+1][...]` is already computed before row `i`, and `prev_diag` preserves `dp[i+1][j-1]`.

## K. Additional Learning Information
- **Key Takeaway:** Longest Palindromic Subsequence is equivalent to `LCS(s, reverse(s))` and also a classic 1D-compressible interval DP.
- **Pattern:** P157 · Longest Palindromic Subsequence / P156 · Longest Common Subsequence.
- **Common Mistakes:** Initializing `prev_diag` to `1` instead of `0` when `j = i + 1` (for `j = i + 1`, `dp[i+1][j-1] = dp[i+1][i] = 0`, not `1`).
- **Interview Tips:** Mention both the `LCS(s, reverse(s))` reduction and the interval DP formulation; interval DP is slightly faster in practice because it only fills the upper triangle.
- **Related Concepts:** Minimum Insertion Steps to Make a String Palindrome (`n - LPS(s)`), Palindromic Substrings, Longest Palindromic Substring.
