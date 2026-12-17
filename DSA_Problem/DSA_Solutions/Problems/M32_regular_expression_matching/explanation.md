# M32 · Regular Expression Matching

## A. Problem Information
- **ID:** M32
- **Title:** Regular Expression Matching
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/regular-expression-matching/
- **Topic(s):** Dynamic Programming, Strings
- **Pattern:** P161 · DP on Strings
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Two-index state over prefixes; empty-prefix row/column as base cases. Subsequence != substring.
- **What You Learn (Hint/Learning):** '*' transitions
- **Complexity:** O(m*n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an input string `s` and a pattern `p`, implement regular expression matching with support for `'.'` (matches any single character) and `'*'` (matches zero or more of the preceding element). The matching must cover the **entire** input string `s`.
- **Input / Output:** Two strings `s` (length $m$) and `p` (length $n$); output is `bool`.
- **Constraints:** $1 \le m, n \le 20$; `s` contains only lowercase English letters; `p` contains lowercase English letters, `'.'`, and `'*'`; every `'*'` is guaranteed to have a valid preceding character.
- **Key Observations:**
  - `'*'` never stands alone; it always pairs with `p[j - 2]`.
  - A pattern like `a*b*` can match an empty string `""`.
  - When `p[j - 1] == '*'`, there are two possibilities: consume 0 occurrences of `p[j - 2]` (drop the `x*` pair), or consume 1+ occurrences if `p[j - 2]` matches `s[i - 1]`.

## D. Intuition
Define `dp[i][j]` as whether `s[0..i-1]` matches `p[0..j-1]`.
- If `p[j - 1]` is a regular character or `'.'`, it must match `s[i - 1]`, so `dp[i][j] = dp[i - 1][j - 1]` when `p[j - 1] == '.' || p[j - 1] == s[i - 1]`.
- If `p[j - 1] == '*'`, we either:
  1. Match **zero** of `p[j - 2]`: ignore `p[j - 2..j - 1]`, giving `dp[i][j - 2]`.
  2. Match **one or more** of `p[j - 2]`: requires `p[j - 2]` to match `s[i - 1]`, and we keep `'*'` available for earlier characters of `s`, giving `dp[i - 1][j]`.

## E. Optimal Approach
1. Use two 1D arrays `prev` and `curr` of size `n + 1` (representing rows `i - 1` and `i` of the 2D DP table).
2. Base case for `i = 0` (`prev`):
   - `prev[0] = 1` (empty string matches empty pattern).
   - For `j = 2..n`: if `p[j - 1] == '*'`, `prev[j] = prev[j - 2]`.
3. For each `i = 1..m`:
   - Reset `curr` to `0` (`curr[0] = 0` because a non-empty string cannot match an empty pattern).
   - For each `j = 1..n`:
     - If `p[j - 1] == '*'`:
       - `curr[j] = curr[j - 2]` (0 occurrences).
       - If `p[j - 2] == '.' || p[j - 2] == s[i - 1]`, `curr[j] = curr[j] || prev[j]` (1+ occurrences).
     - Else if `p[j - 1] == '.' || p[j - 1] == s[i - 1]`:
       - `curr[j] = prev[j - 1]`.
   - `swap(prev, curr)`.
4. Return `prev[n] != 0`.

## F. C++ Solution
Uses rolling 1D DP (`prev` and `curr` `vector<char>`) for $O(n)$ auxiliary space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M32_regular_expression_matching/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(m \cdot n)$ — each `(i, j)` state is computed in $O(1)$ time.
- **Auxiliary Space Complexity:** $O(n)$ — two 1D arrays of size $n + 1$.
- **Total Space Complexity:** $O(m + n)$ including input strings.

## H. Dry Run
Input: `s = "aab"`, `p = "c*a*b"` ($m = 3, n = 5$).
- `i = 0`: `prev = [1, 0, 1, 0, 1, 0]` (`c*` and `c*a*` match `""`).
- `i = 1 ('a')`:
  - `j=2 ('*')`: `curr[2] = curr[0] = 0` (`'c' != 'a'`).
  - `j=3 ('a')`: `curr[3] = prev[2] = 1`.
  - `j=4 ('*')`: `curr[4] = curr[2] || prev[4] = 0 || 1 = 1` (`c*a*` matches `"a"`).
  - `j=5 ('b')`: `0`.
- `i = 2 ('a')`:
  - `j=4 ('*')`: `curr[4] = curr[2] || prev[4] = 0 || 1 = 1` (`c*a*` matches `"aa"`).
- `i = 3 ('b')`:
  - `j=5 ('b')`: `curr[5] = prev[4] = 1`.

Result: `true`.

## I. Edge Cases
- Pattern with leading `x*` matching empty prefix (e.g., `s = "a"`, `p = "b*a"`).
- `".*"` matching any string (`s = "ab"`, `p = ".*"` → `true`).
- Multiple consecutive `*` pairs (e.g., `"a*b*c*"` matching `""`).

## J. Correctness Explanation
**Invariant:** After row `i`, `prev[j]` is `1` if and only if `s[0..i-1]` matches `p[0..j-1]`.
The `'*'` transition covers both 0-repeat (`curr[j - 2]`, same row, `j - 2` already computed) and $\ge 1$-repeat (`prev[j]`, previous row, consuming `s[i - 1]` while keeping `p[0..j-1]`). Every valid match of `s[0..i-1]` with `p[0..j-1]` falls into one of these cases.

## K. Additional Learning Information
- **Key Takeaway:** For regex `'*'`, either skip the `x*` pair (`dp[i][j-2]`) or consume one character of `s` while staying at `j` (`dp[i-1][j]`).
- **Pattern:** P161 · DP on Strings.
- **Common Mistakes:**
  - Forgetting to initialize `dp[0][j]` for patterns like `"a*b*"`.
  - Writing `dp[i - 1][j - 2]` instead of `dp[i - 1][j]` for the 1+ occurrence case (which would prevent `'*'` from matching 2 or more characters).
- **Interview Tips:** Clearly distinguish `'*'` in Regular Expression Matching (LC 10, 0+ of preceding element) from `'*'` in Wildcard Matching (LC 44, any sequence).
- **Related Concepts:** Wildcard Matching (LC 44), Edit Distance (LC 72).
