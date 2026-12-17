# E05 · Palindromic Substrings

## A. Problem Information
- **ID:** E05
- **Title:** Palindromic Substrings
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/palindromic-substrings/
- **Topic(s):** E Strings
- **Pattern:** P51 · Palindrome Patterns
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Expand around each of the 2n-1 centres (odd AND even); DP or Manacher for the fast version.
- **What You Learn (Hint/Learning):** Expand around centers
- **Complexity:** O(n^2) / O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given a string `s`, return the number of palindromic substrings in it. Substrings with different start/end indices are counted as different even if they consist of the same characters.
- **Input / Output:** `string s` -> `int`.
- **Constraints:**
  - `1 <= s.length <= 1000`
  - `s` consists of lowercase English letters.
- **Key Observations:**
  - Every palindrome has a center (either a character for odd length, or a gap between two characters for even length), giving `2n - 1` centers.
  - Manacher's algorithm computes the maximum palindrome radius at every center in linear `O(n)` time.

## D. Intuition
By inserting `#` between every character (and sentinels `^`, `$` at the ends), every odd- and even-length palindrome becomes an odd-length palindrome centered at some index `i` in the transformed string `t`. Maintaining the rightmost palindrome `[center - p[center], right]` lets us initialize `p[i]` from its mirror `2 * center - i` whenever `i < right`, avoiding redundant comparisons. Each center `i` contributes `(p[i] + 1) / 2` palindromes in the original string `s`.

## E. Optimal Approach
1. Build transformed string `t = "^#" + s[0] + "#" + ... + "#$"`.
2. Maintain `center = 0`, `right = 0`, and radius array `p` of size `t.size()`.
3. For `i` from `1` to `t.size() - 2`:
   - If `i < right`, set `p[i] = min(right - i, p[2 * center - i])`.
   - Expand `p[i]` while `t[i + p[i] + 1] == t[i - p[i] - 1]`.
   - If `i + p[i] > right`, update `center = i` and `right = i + p[i]`.
   - Add `(p[i] + 1) / 2` to `total`.
4. Return `total`.
5. **Alternatives / Trade-offs:**
   - **Expand Around Centers:** `O(n^2)` time, `O(1)` space — simpler to write in interviews when `n <= 1000`.
   - **2D DP:** `O(n^2)` time, `O(n^2)` space.
   - **Manacher's Algorithm:** `O(n)` time, `O(n)` space — asymptotically optimal time.

## F. C++ Solution
Implements Manacher's algorithm with `^` and `$` sentinels to count all palindromic substrings in `O(n)` time.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E05_palindromic_substrings/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)` — `right` only moves forward across `t` of length `2n + 3`, so the inner `while` loop executes `O(n)` times total.
- **Auxiliary Space:** `O(n)` for `t` and `p`.
- **Total Space:** `O(n)`.

## H. Dry Run
Input: `s = "aaa"` (`n = 3`).
`t = "^#a#a#a#$"`, indices `0..8`.
- `i=1 ('#')`: `p[1]=0` -> `+(0+1)/2 = 0`
- `i=2 ('a')`: `p[2]=1` (`#a#`) -> `+(1+1)/2 = 1` (`"a"`)
- `i=3 ('#')`: `p[3]=2` (`#a#a#`) -> `+(2+1)/2 = 1` (`"aa"`)
- `i=4 ('a')`: `p[4]=3` (`#a#a#a#`) -> `+(3+1)/2 = 2` (`"a"`, `"aaa"`)
- `i=5 ('#')`: `p[5]=2` -> `+(2+1)/2 = 1` (`"aa"`)
- `i=6 ('a')`: `p[6]=1` -> `+(1+1)/2 = 1` (`"a"`)
- `i=7 ('#')`: `p[7]=0` -> `+0`
Total = `1 + 1 + 2 + 1 + 1 = 6`.

## I. Edge Cases
- Single character (`"a"`) -> `1`.
- All distinct characters (`"abc"`) -> `3`.
- All identical characters (`"aaa"`) -> `n * (n + 1) / 2 = 6`.

## J. Correctness Explanation
In `t`, a palindrome centered at `i` with radius `p[i]` spans `[i - p[i], i + p[i]]`, which always begins and ends with `#` (or `i` itself is `#` when `p[i] = 0`). Every `#` at the boundary of an inner palindrome of radius `r <= p[i]` with `r >= 1` and `r % 2 == (p[i] % 2)` corresponds to a unique non-empty palindrome in `s`. Counting these gives `ceil(p[i] / 2) = (p[i] + 1) / 2`.

## K. Additional Learning Information
- **Key Takeaway:** Manacher's algorithm reduces palindrome counting from `O(n^2)` to `O(n)` by reusing mirror symmetry.
- **Pattern:** Palindrome Patterns / Manacher's Algorithm.
- **Common Mistakes:**
  - Miscomputing the count per center (`p[i] / 2` instead of `(p[i] + 1) / 2` misses odd-length palindromes centered on characters).
  - Forgetting boundary sentinels `^` and `$` when expanding without bounds checks.
- **Interview Tips:** Mention the `O(n^2)` expand-around-center solution first (`O(1)` space), then offer Manacher's `O(n)` if linear time is requested.
- **Related Concepts:** Longest Palindromic Substring, Longest Palindromic Subsequence.
