# E03 · Find the Index of the First Occurrence in a String

## A. Problem Information
- **ID:** E03
- **Title:** Find the Index of the First Occurrence in a String
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/
- **Topic(s):** E Strings
- **Pattern:** P53 · KMP
- **Difficulty:** Easy (Level: Easy)

## B. Original Information from Excel
- **Approach:** Build the lps (failure) array; on mismatch fall back j = lps[j-1] instead of restarting.
- **What You Learn (Hint/Learning):** Brute vs KMP
- **Complexity:** O(n + m)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given two strings `haystack` and `needle`, return the index of the first occurrence of `needle` in `haystack`, or `-1` if `needle` is not part of `haystack`.
- **Input / Output:** `string haystack`, `string needle` -> `int`.
- **Constraints:**
  - `1 <= haystack.length, needle.length <= 10^4`
  - `haystack` and `needle` consist of only lowercase English characters.
- **Key Observations:**
  - Brute-force matching takes `O(n * m)` in the worst case (e.g., `haystack = "aaaa...b"`, `needle = "aaab"`).
  - KMP avoids re-checking characters in `haystack` by precomputing `lps` on `needle`.

## D. Intuition
When `haystack[i]` mismatches `needle[j]`, we already know that `needle[0..j-1]` matched the last `j` characters of `haystack`. The longest proper prefix of `needle[0..j-1]` that is also its suffix (`lps[j - 1]`) is guaranteed to still match `haystack` ending at `i - 1`, so we can jump `j` directly to `lps[j - 1]` without moving `i` backward.

## E. Optimal Approach
1. Handle edge cases: `m == 0` returns `0`; `m > n` returns `-1`.
2. **Build `lps` array of size `m`:**
   - Maintain `len = 0` (length of previous longest prefix-suffix) and `i = 1`.
   - If `needle[i] == needle[len]`, set `lps[i++] = ++len`.
   - Else if `len > 0`, fall back `len = lps[len - 1]`.
   - Else set `lps[i++] = 0`.
3. **Search `haystack`:**
   - Maintain `i = 0` (in `haystack`) and `j = 0` (in `needle`).
   - If `haystack[i] == needle[j]`, advance both `i` and `j`; if `j == m`, return `i - m`.
   - Else if `j > 0`, fall back `j = lps[j - 1]`.
   - Else advance `i`.
4. Return `-1` if the loop finishes without `j == m`.
5. **Alternatives / Trade-offs:**
   - Brute force: `O(n * m)` time, `O(1)` space.
   - Z-algorithm / Rabin-Karp: `O(n + m)` time (`O(n + m)` space for Z-algorithm; Rabin-Karp has `O(1)` space but hash collision risk). KMP is deterministic `O(n + m)` time and `O(m)` space.

## F. C++ Solution
Implements the Knuth-Morris-Pratt (KMP) algorithm with an `lps` failure array.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E03_find_the_index_of_the_first_occurrence_in_a_string/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n + m)` — building `lps` takes `O(m)` and scanning `haystack` takes `O(n)` because `i` never decreases and `j` decreases at most as many times as it increases.
- **Auxiliary Space:** `O(m)` for the `lps` array.
- **Total Space:** `O(m)`.

## H. Dry Run
Input: `haystack = "sadbutsad"`, `needle = "sad"` (`n = 9, m = 3`).
1. `lps` for `"sad"`: `[0, 0, 0]`.
2. Search:
   - `i=0, j=0`: `'s'=='s'` -> `i=1, j=1`
   - `i=1, j=1`: `'a'=='a'` -> `i=2, j=2`
   - `i=2, j=2`: `'d'=='d'` -> `i=3, j=3 == m` -> return `3 - 3 = 0`.

## I. Edge Cases
- `needle` longer than `haystack` -> returns `-1`.
- `needle` equals `haystack` -> returns `0`.
- `needle` at the very end of `haystack` -> returns `n - m`.
- Highly repetitive strings like `"aaaaa"` and `"aaab"`.

## J. Correctness Explanation
- **Invariant:** Before each comparison at `(i, j)`, `needle[0..j-1]` matches `haystack[i-j..i-1]`, and `j` is the maximum such length `< m` ending at `i - 1`.
- On mismatch, `lps[j - 1]` is by definition the largest `k < j` such that `needle[0..k-1]` matches `needle[j-k..j-1] = haystack[i-k..i-1]`. Thus no valid match starting between `i - j` and `i - k` is skipped.

## K. Additional Learning Information
- **Key Takeaway:** KMP turns `O(n * m)` string matching into deterministic `O(n + m)` using the `lps` failure function.
- **Pattern:** KMP String Matching.
- **Common Mistakes:**
  - Advancing `i` when falling back `j = lps[j - 1]`.
  - Returning `i` instead of `i - m` upon full match.
- **Interview Tips:** Walk through the amortized `O(n)` argument: `i` increments `n` times, and `j` can only decrement as many times as it was incremented.
- **Related Concepts:** Repeated Substring Pattern, Shortest Palindrome, Z-Algorithm.
