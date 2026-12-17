# E14 · Shortest Palindrome

## A. Problem Information
- **ID:** E14
- **Title:** Shortest Palindrome
- **Platform:** LeetCode (Problem 214)
- **URL:** https://leetcode.com/problems/shortest-palindrome/
- **Topic(s):** Strings, KMP, Rolling Hash
- **Pattern:** P53 · KMP, P54 · Rabin-Karp / Rolling Hash
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Build the lps (failure) array; on mismatch fall back j = lps[j-1] instead of restarting.
- **Hint / What You Learn:** Longest palindromic prefix
- **Complexity:** `O(n + m)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a string `s`, you can convert it to a palindrome by adding characters in front of it. Return the shortest palindrome you can find by performing this transformation.

- **Constraints:** $0 \le |s| \le 5 \times 10^4$, `s` consists only of lowercase English letters.
- **Key Observation:** Prepending the fewest characters to `s` is equivalent to finding the **longest palindromic prefix** `s[0..k-1]`, and then prepending the reverse of the remaining suffix `s[k..n-1]`.

## D. Intuition
To find the longest palindromic prefix of `s` in $O(n)$ time, observe that a prefix `s[0..k-1]` is a palindrome if and only if it equals its own reverse—which is a suffix of `rev = reverse(s)` of length `k`. Concatenating `s + '#' + rev` with a sentinel `'#'` (not in `s`) lets KMP's failure array `lps` find the longest prefix of `s` that is also a suffix of `rev` in linear time!

## E. Optimal Approach
1. If `s` is empty, return `""`.
2. Compute `rev = reverse(s)` and form `combined = s + '#' + rev` of length $m = 2n + 1$.
3. Build the standard KMP `lps` array of length $m$:
   - For $i = 1 \dots m - 1$: start with `j = lps[i - 1]`; while `j > 0 && combined[i] != combined[j]`, fall back `j = lps[j - 1]`; if `combined[i] == combined[j]`, increment `j`; set `lps[i] = j`.
4. `palPrefixLen = lps.back()` is the length of the longest palindromic prefix of `s`.
5. Prepend `rev.substr(0, s.size() - palPrefixLen)` to `s` and return.

**Alternative:** Rolling Hash (Rabin-Karp) scanning `s` from left to right while maintaining forward and backward hashes in $O(n)$ time and $O(1)$ space, though KMP is 100% deterministic with zero hash-collision risk.

## F. C++ Solution
Uses KMP's `lps` array on `s + '#' + reverse(s)` to find the longest palindromic prefix deterministically in $O(n)$ time.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E14_shortest_palindrome/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = |s|$. Constructing `combined` and computing `lps` over $2n + 1$ characters each take $O(n)$ time (at most $2(2n+1)$ inner-loop iterations total).
- **Auxiliary Space Complexity:** $O(n)$ for `rev`, `combined`, and `lps`.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input: `s = "aacecaaa"` ($n = 8$)
- `rev = "aaacecaa"`
- `combined = "aacecaaa#aaacecaa"`
- `lps` values at the end: the suffix `"aaacecaa"` matches the prefix `"aacecaa"`? Let's check:
  - `s[0..6] = "aacecaa"`
  - `rev[1..7] = "aacecaa"`
  - So `lps.back() = 7`.
- `s.size() - palPrefixLen = 8 - 7 = 1`.
- `rev.substr(0, 1) + s = "a" + "aacecaaa" = "aaacecaaa"`.

## I. Edge Cases
- Empty string `""`: returns `""`.
- Already a palindrome (e.g., `"aba"`): `palPrefixLen == n`, prepends `""`, returns `"aba"`.
- No palindromic prefix longer than 1 (e.g., `"abcd"`): `palPrefixLen == 1`, prepends `"dcb"`, returns `"dcbabcd"`.

## J. Correctness Explanation
Because `'#'` does not appear in `s` or `rev`, any border (proper prefix equal to suffix) of `s + '#' + rev` has length at most $n$ and cannot cross `'#'`. Thus `lps.back()` is the maximum $k \le n$ such that `s[0..k-1] == rev[n-k..n-1]`. Since `rev[n-k..n-1]` is the reverse of `s[0..k-1]`, `s[0..k-1]` is the longest palindromic prefix of `s`. Prepending `reverse(s[k..n-1]) = rev[0..n-k-1]` yields the shortest possible palindrome with `s` as a suffix.

## K. Additional Learning Information
- **Key Takeaway:** Inserting a sentinel `'#'` between `s` and `reverse(s)` turns longest palindromic prefix into a standard KMP border query.
- **Pattern:** P53 · KMP.
- **Common Mistakes:**
  - Omitting the `'#'` separator, allowing `lps.back()` to exceed `s.size()` (e.g., on `"aaa"`).
  - Using `s.substr(palPrefixLen)` reversed in the wrong order instead of `rev.substr(0, n - palPrefixLen)`.
- **Interview Tips:** Mention why KMP is preferred over Rolling Hash here (deterministic $O(n)$ with no collision probability) and why Manacher's algorithm is another $O(n)$ option.
