# E06 · Longest Palindromic Substring

## A. Problem Information
- **ID:** E06
- **Title:** Longest Palindromic Substring
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/longest-palindromic-substring/
- **Topic(s):** E Strings
- **Pattern:** P51 · Palindrome Patterns, P58 · Manacher's Algorithm
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Expand around each of the 2n-1 centres (odd AND even); DP or Manacher for the fast version.
- **What You Learn (Hint/Learning):** Centers; know Manacher exists
- **Complexity:** O(n^2) / O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given a string `s`, return the longest palindromic substring in `s`.
- **Input / Output:** `string s` -> `string`.
- **Constraints:**
  - `1 <= s.length <= 1000`
  - `s` consists of only digits and English letters.
- **Key Observations:**
  - Expanding around `2n - 1` centers takes `O(n^2)` time and `O(1)` space.
  - Manacher's algorithm finds the longest palindrome in `O(n)` time and `O(n)` space.

## D. Intuition
Transform `s` by inserting `#` around every character and sentinels `^`, `$` at the boundaries. Any palindrome in `s` of length `L` corresponds to an odd-length palindrome in `t` with radius `p[i] = L`. Using mirror symmetry inside the current rightmost palindrome `[center - p[center], right]` avoids re-scanning characters, yielding `O(n)` total runtime.

## E. Optimal Approach
1. Transform `s` into `t = "^#s[0]#s[1]#...#$"` of length `m = 2n + 3`.
2. Initialize `p(m, 0)`, `center = 0`, `right = 0`, `bestCenter = 0`, `bestLen = 0`.
3. For each `i` from `1` to `m - 2`:
   - If `i < right`, initialize `p[i] = min(right - i, p[2 * center - i])`.
   - Expand `p[i]` while `t[i + p[i] + 1] == t[i - p[i] - 1]`.
   - Update `center` and `right` if `i + p[i] > right`.
   - If `p[i] > bestLen`, update `bestLen = p[i]` and `bestCenter = i`.
4. Map `(bestCenter, bestLen)` back to `s`: `start = (bestCenter - bestLen) / 2`, and return `s.substr(start, bestLen)`.
5. **Alternatives / Trade-offs:**
   - **Expand Around Centers:** `O(n^2)` time, `O(1)` auxiliary space — very clean and often preferred in interviews when `n <= 1000`.
   - **Manacher's Algorithm:** `O(n)` time, `O(n)` space — optimal time complexity.

## F. C++ Solution
Implements Manacher's algorithm to locate the longest palindromic substring in linear time.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E06_longest_palindromic_substring/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)` — each character comparison that advances `p[i]` beyond `right` strictly increases `right`, which can happen at most `2n + 2` times.
- **Auxiliary Space:** `O(n)` for `t` and `p`.
- **Total Space:** `O(n)`.

## H. Dry Run
Input: `s = "cbbd"` (`n = 4`).
`t = "^#c#b#b#d#$"`, indices `0..10`.
- `i=2 ('c')`: `p[2]=1` (`#c#`), `bestLen=1, bestCenter=2`
- `i=4 ('b')`: `p[4]=1` (`#b#`)
- `i=5 ('#')`: `p[5]=2` (`#b#b#`), `bestLen=2, bestCenter=5`
- `start = (5 - 2) / 2 = 1`, `bestLen = 2` -> `s.substr(1, 2) = "bb"`.

## I. Edge Cases
- Single character (`"a"`) -> `"a"`.
- Entire string is a palindrome (`"racecar"`) -> `"racecar"`.
- No palindrome of length `>= 2` (`"abc"`) -> `"a"` (any single character).
- Even-length palindrome (`"abba"`) -> `"abba"`.

## J. Correctness Explanation
At index `i` in `t`, the substring `t[i - p[i] .. i + p[i]]` has length `2 * p[i] + 1` and contains `p[i]` original characters of `s` interleaved with `p[i] + 1` `#` characters. Thus the original palindrome length is `p[i]`. The first original character in `t[i - p[i] .. i + p[i]]` is at `t[i - p[i] + 1]`, whose index in `s` is `((i - p[i] + 1) - 2) / 2 = (i - p[i] - 1) / 2`? Wait: for `i = 5, p[5] = 2`, `i - p[5] = 3` (`#`), and `t[4]` is `'b' = s[1]`, where `(5 - 2) / 2 = 1` (integer division). Since `i` and `p[i]` always have the opposite parity (`i` even <-> `p[i]` odd, `i` odd <-> `p[i]` even), `i - p[i]` is always odd, so `(i - p[i]) / 2` equals `(i - p[i] - 1) / 2` exactly!

## K. Additional Learning Information
- **Key Takeaway:** Knowing expand-around-center is essential; knowing Manacher's achieves `O(n)` time sets you apart.
- **Pattern:** Palindrome Patterns / Manacher's Algorithm.
- **Common Mistakes:**
  - Off-by-one when mapping `(bestCenter, bestLen)` back to `s`.
  - Forgetting `s` can have even-length palindromes when doing expand-around-center without `#` padding.
- **Interview Tips:** Present expand-around-center (`O(n^2)` time, `O(1)` space) first, then explain how Manacher's uses `right` and `mirror` to reach `O(n)`.
- **Related Concepts:** Palindromic Substrings, Shortest Palindrome.
