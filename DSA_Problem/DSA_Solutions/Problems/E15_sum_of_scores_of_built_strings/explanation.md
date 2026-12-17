# E15 · Sum of Scores of Built Strings

## A. Problem Information
- **ID:** E15
- **Title:** Sum of Scores of Built Strings
- **Platform:** LeetCode (Problem 2223)
- **URL:** https://leetcode.com/problems/sum-of-scores-of-built-strings/
- **Topic(s):** Strings, Z-Algorithm
- **Pattern:** P55 · Z Algorithm
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Z[i] = longest match with the string's prefix at i; search via pattern + '#' + text.
- **Hint / What You Learn:** Z-array directly
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
You build a string `s` of length `n` from an empty string by prepending one character at a time. At step `i` ($1 \le i \le n$), the built string `s_i` is the suffix `s[n-i .. n-1]`. The score of `s_i` is the length of the longest common prefix (LCP) between `s_i` and the final string `s`. Return the sum of scores of all `s_i` for $1 \le i \le n$.

- **Constraints:** $1 \le |s| \le 10^5$, `s` consists only of lowercase English letters.
- **Key Observation:** The score of suffix `s[i .. n-1]` (for $1 \le i < n$) is literally `z[i]`, the Z-function value at index `i`! And for the full string ($i = 0$), the score is `n`.

## D. Intuition
The Z-array of `s` is defined such that `z[i]` is the length of the longest substring starting at `i` that matches a prefix of `s`. Summing `z[i]` for $i = 1 \dots n - 1$ plus `n` (for the full string) directly gives the answer in $O(n)$ time.

## E. Optimal Approach
1. Initialize `z` of size `n` with `0`, Z-box `[l, r] = [0, 0]`, and `long long total = n`.
2. For `i = 1 .. n - 1`:
   - If `i <= r`, initialize `z[i] = min(r - i + 1, z[i - l])` using the previously computed Z-box.
   - Extend `z[i]` while `i + z[i] < n && s[z[i]] == s[i + z[i]]`.
   - If `i + z[i] - 1 > r`, update the Z-box: `l = i`, `r = i + z[i] - 1`.
   - Add `z[i]` to `total`.
3. Return `total`.

## F. C++ Solution
Direct Z-algorithm computation accumulating `z[i]` into a 64-bit `long long` sum.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E15_sum_of_scores_of_built_strings/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = |s|$. Each character comparison either terminates the `while` loop or advances `r`, which can happen at most $n$ times across the entire run.
- **Auxiliary Space Complexity:** $O(n)$ for the `z` array.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input: `s = "babab"` ($n = 5$)
- `total = 5` (for `"babab"` itself).
- `i = 1` (`"abab"`): `z[1] = 0`, `total = 5`.
- `i = 2` (`"bab"`): matches `"bab"`, `z[2] = 3`, `[l, r] = [2, 4]`, `total = 8`.
- `i = 3` (`"ab"`): `i <= r`, `z[3] = min(2, z[1]) = 0`, `s[0] != s[3]`, `z[3] = 0`, `total = 8`.
- `i = 4` (`"b"`): `i <= r`, `z[4] = min(1, z[2]) = 1`, `i + z[4] == 5`, `z[4] = 1`, `total = 9`.
- Output: `9`.

## I. Edge Cases
- `n = 1` (e.g. `"a"`): loop doesn't run, returns `1`.
- All identical characters (`"aaaaa"` with $n = 10^5$): `total = n(n + 1) / 2 ≈ 5 × 10^9`, which exceeds 32-bit `int`—handled by `long long total`.

## J. Correctness Explanation
By definition of the Z-algorithm, at every index $i \in [1, n-1]$, `z[i]` equals $\text{LCP}(s, s[i..n-1])$. Since the Z-box invariant $s[l..r] = s[0..r-l]$ is maintained at each step, initializing `z[i] = min(r - i + 1, z[i - l])` is always valid, and the `while` loop extends it to the exact LCP length. Adding `n` accounts for the full string `s[0..n-1]`.

## K. Additional Learning Information
- **Key Takeaway:** Whenever a problem asks for the LCP of every suffix of `s` with `s` itself, the Z-array gives the exact answer directly.
- **Pattern:** P55 · Z Algorithm.
- **Common Mistakes:**
  - Using `int` instead of `long long` for the sum, causing overflow when $n = 10^5$.
  - Forgetting to add `n` for `i = 0` (`s_n = s`).
- **Interview Tips:** Explain why `r` only moves rightwards, proving the amortized $O(n)$ time complexity.
