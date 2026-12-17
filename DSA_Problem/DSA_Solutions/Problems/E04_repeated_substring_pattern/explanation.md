# E04 · Repeated Substring Pattern

## A. Problem Information
- **ID:** E04
- **Title:** Repeated Substring Pattern
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/repeated-substring-pattern/
- **Topic(s):** E Strings
- **Pattern:** P53 · KMP
- **Difficulty:** Easy (Level: Easy)

## B. Original Information from Excel
- **Approach:** Build the lps (failure) array; on mismatch fall back j = lps[j-1] instead of restarting.
- **What You Learn (Hint/Learning):** Failure-function insight
- **Complexity:** O(n + m)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given a string `s`, return `true` if `s` can be constructed by taking a non-empty substring of it and appending multiple copies (`>= 2`) of that substring together, and `false` otherwise.
- **Input / Output:** `string s` -> `bool`.
- **Constraints:**
  - `1 <= s.length <= 10^4`
  - `s` consists of lowercase English letters.
- **Key Observations:**
  - If `s` has period `p` (`1 <= p <= n / 2` and `p | n`), then shifting `s` by `p` aligns `s[0..n-p-1]` with `s[p..n-1]`, meaning `s` has a border (proper prefix equal to suffix) of length `n - p`.
  - Conversely, the shortest period of `s` is `n - lps[n - 1]`.

## D. Intuition
Using KMP's failure function (`lps`), `lps[n - 1]` gives the length of the longest proper prefix of `s` that is also a suffix. If `s` is made of `k >= 2` copies of a minimal pattern `P` of length `p`, then `lps[n - 1]` equals `(k - 1) * p = n - p`. Therefore, `p = n - lps[n - 1]` must divide `n`, and `lps[n - 1]` must be positive.

## E. Optimal Approach
1. If `n <= 1`, return `false`.
2. Build the KMP `lps` array of length `n` for `s`:
   - `lps[i]` is the length of the longest proper prefix of `s[0..i]` that is also a suffix of `s[0..i]`.
3. Let `longestBorder = lps[n - 1]`.
4. Return `longestBorder > 0 && n % (n - longestBorder) == 0`.
5. **Alternatives / Trade-offs:**
   - **Doubled-string trick:** `(s + s).substr(1, 2 * n - 2).find(s) != npos` also takes `O(n)` with KMP or `O(n^2)` with naive `find`, and allocates `2n` memory. Building `lps` directly uses `O(n)` time and `O(n)` space without string concatenation.
   - **Divisor check:** Check all divisors `d` of `n` (`O(n * sqrt(n))` worst case).

## F. C++ Solution
Computes the KMP `lps` array and checks `lps[n - 1] > 0 && n % (n - lps[n - 1]) == 0`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E04_repeated_substring_pattern/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)` — standard KMP `lps` construction.
- **Auxiliary Space:** `O(n)` for the `lps` array.
- **Total Space:** `O(n)`.

## H. Dry Run
Input: `s = "abab"` (`n = 4`).
1. `lps` computation:
   - `i = 1` (`'b' != 'a'`): `lps[1] = 0`
   - `i = 2` (`'a' == 'a'`): `len = 1, lps[2] = 1`
   - `i = 3` (`'b' == 'b'`): `len = 2, lps[3] = 2`
   - `lps = [0, 0, 1, 2]`.
2. `longestBorder = lps[3] = 2 > 0`.
3. `p = n - longestBorder = 4 - 2 = 2`. `4 % 2 == 0` -> return `true`.

Input: `s = "aba"` (`n = 3`).
- `lps = [0, 0, 1]`. `longestBorder = 1 > 0`, `p = 3 - 1 = 2`, `3 % 2 != 0` -> return `false`.

## I. Edge Cases
- Single character (`"a"`) -> `false` (`n <= 1`).
- All identical characters (`"aaaa"`) -> `lps[3] = 3`, `p = 1`, `4 % 1 == 0` -> `true`.
- Overlapping prefix/suffix that doesn't divide `n` (`"aba"`, `"ababa"`) -> `n % (n - lps[n - 1]) != 0` -> `false`.

## J. Correctness Explanation
Let `L = lps[n - 1]` and `p = n - L`.
- **(=>)** If `s` is `k >= 2` repetitions of a block of length `d`, then `s` has a border of length `n - d >= n / 2 > 0`, so `L >= n - d > 0` and `p <= d`.
- **(<=)** Because `s[0..L-1] == s[p..n-1]`, we have `s[i] == s[i + p]` for all `0 <= i < L`. If `p | n`, then `s` is periodic with period `p` across its entire length `[0, n - 1]`, and since `L > 0`, `p < n`, so `n / p >= 2` repetitions exist.

## K. Additional Learning Information
- **Key Takeaway:** The KMP `lps` array directly reveals the shortest string period `n - lps[n - 1]`.
- **Pattern:** KMP Failure Function / String Periodicity.
- **Common Mistakes:**
  - Forgetting `lps[n - 1] > 0` (when `lps[n - 1] == 0`, `n % n == 0` would wrongly return `true`).
  - Returning `true` whenever `lps[n - 1] > 0` without checking divisibility (fails on `"aba"`).
- **Interview Tips:** Mention both the KMP period formula and the `(s + s)` rotation characterization, and prove why `p = n - lps[n - 1]` must divide `n`.
- **Related Concepts:** Find the Index of the First Occurrence in a String, Shortest Palindrome.
