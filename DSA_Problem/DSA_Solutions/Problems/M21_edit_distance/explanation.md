# M21 · Edit Distance

## A. Problem Information
- **ID:** M21 (`num_id`: 273)
- **Title:** Edit Distance
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/edit-distance/
- **Topic(s):** Dynamic Programming, Strings
- **Pattern:** P158 · Edit Distance
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `dp[i][j] = match ? dp[i-1][j-1] : 1 + min(insert, delete, replace).`
- **Hint / What You Learn:** Insert/delete/replace
- **Complexity:** `O(m*n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given two strings `word1` and `word2`, return the minimum number of operations required to convert `word1` to `word2`.

You have the following three operations permitted on a word:
1. Insert a character
2. Delete a character
3. Replace a character

- **Input:** Two strings `word1` and `word2` (`0 <= word1.length, word2.length <= 500`, lowercase English letters).
- **Output:** Minimum integer number of edit operations.
- **Key Observations:**
  - Either string can be empty (`length == 0`), in which case the edit distance is the length of the other string.
  - Because `m, n <= 500`, `O(m * n)` time (`<= 2.5 * 10^5` operations) is very fast.

## D. Intuition
Let `dp[i][j]` be the minimum edit distance to convert prefix `word1[0..i-1]` into `word2[0..j-1]`:
- If the last characters match (`word1[i-1] == word2[j-1]`), no operation is needed for this position, so `dp[i][j] = dp[i-1][j-1]`.
- Otherwise, we must perform one of the three operations at the end:
  - **Delete** `word1[i-1]`: `1 + dp[i-1][j]`
  - **Insert** `word2[j-1]` after `word1[0..i-1]`: `1 + dp[i][j-1]`
  - **Replace** `word1[i-1]` with `word2[j-1]`: `1 + dp[i-1][j-1]`

## E. Optimal Approach
1. Swap `word1` and `word2` if `word1.size() < word2.size()` so the 1D DP array has size `min(m, n) + 1`. (Edit distance is symmetric: inserting into `word1` is equivalent to deleting from `word2`, and vice versa.)
2. Initialize `dp[j] = j` for `0 <= j <= n` (converting `""` to `word2[0..j-1]` requires `j` insertions).
3. For each `i` from `1` to `m`:
   - Save `prev_diag = dp[0]` (which is `i - 1`), and set `dp[0] = i` (converting `word1[0..i-1]` to `""` requires `i` deletions).
   - For `j` from `1` to `n`:
     - Save `temp = dp[j]` (`dp[i-1][j]`).
     - Update `dp[j]` using `prev_diag` (`dp[i-1][j-1]`), `dp[j]` (`dp[i-1][j]`), and `dp[j-1]` (`dp[i][j-1]`).
     - Set `prev_diag = temp`.
4. Return `dp[n]`.

## F. C++ Solution
Uses 1D rolling DP over the shorter string to achieve `O(min(m, n))` auxiliary space while keeping `O(m * n)` time.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M21_edit_distance/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(m * n)`, where `m = word1.length` and `n = word2.length`.
- **Auxiliary Space Complexity:** `O(min(m, n))` for the 1D `dp` array.
- **Total Space Complexity:** `O(m + n)` including the input strings.

## H. Dry Run
Let `word1 = "horse"`, `word2 = "ros"` (`m = 5, n = 3`).
Initial `dp = [0, 1, 2, 3]`.
- `i = 1` (`'h'`): `dp = [1, 1, 2, 3]` (`'h'->'r'` replace = 1, `'h'->'ro'` = 2, `'h'->'ros'` = 3).
- `i = 2` (`'o'`):
  - `j = 1` (`'r'`): `1 + min(1, 2, 1) = 2`
  - `j = 2` (`'o'`): match! `prev_diag = dp[1]` from row 1 = `1` -> `dp[2] = 1`
  - `j = 3` (`'s'`): `1 + min(3, 1, 2) = 2`
  - `dp = [2, 2, 1, 2]`
- `i = 3` (`'r'`): `dp = [3, 2, 2, 2]`
- `i = 4` (`'s'`): `dp = [4, 3, 3, 2]`
- `i = 5` (`'e'`): `dp = [5, 4, 4, 3]`
Result: `dp[3] = 3` (`horse -> rorse -> rose -> ros`).

## I. Edge Cases
- Both strings empty (`""`, `""`): returns `0`.
- One string empty (`""`, `"abc"`): returns `3`.
- Identical strings (`"abc"`, `"abc"`): returns `0`.
- Completely disjoint strings (`"abc"`, `"def"`): returns `3`.

## J. Correctness Explanation
By induction on `i + j`:
- Base cases `dp[0][j] = j` and `dp[i][0] = i` are exact since converting to/from an empty string requires inserting/deleting all characters.
- Any optimal edit sequence from `word1[0..i-1]` to `word2[0..j-1]` can be viewed as transforming the prefixes and handling the final characters. If `word1[i-1] == word2[j-1]`, matching them incurs 0 cost and is never worse than editing them; otherwise, the last step must be a deletion of `word1[i-1]`, an insertion of `word2[j-1]`, or a replacement of `word1[i-1]` by `word2[j-1]`.
- Because `editDistance(word1, word2) == editDistance(word2, word1)` (reversing insert and delete), swapping to make `word2` shorter preserves the exact result.

## K. Additional Learning Information
- **Key Takeaway:** Edit distance (Levenshtein distance) models alignment between two strings with three unit-cost operations.
- **Pattern:** P158 · Edit Distance.
- **Common Mistakes:** Forgetting to update `dp[0] = i` and save the old `dp[0]` into `prev_diag` at the start of each outer loop iteration.
- **Interview Tips:** Mention the symmetry of edit distance when justifying the `min(m, n)` space optimization.
- **Related Concepts:** Longest Common Subsequence, Delete Operation for Two Strings, One Edit Distance.
