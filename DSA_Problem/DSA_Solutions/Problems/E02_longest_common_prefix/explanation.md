# E02 · Longest Common Prefix

## A. Problem Information
- **ID:** E02
- **Title:** Longest Common Prefix
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/longest-common-prefix/
- **Topic(s):** E Strings
- **Pattern:** P50 · Character Frequency / Anagrams
- **Difficulty:** Easy (Level: Foundation)

## B. Original Information from Excel
- **Approach:** 26-count arrays or maps; compare counts or use them as hash keys.
- **What You Learn (Hint/Learning):** Vertical scan
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an array of strings `strs`, find the longest common prefix string among all strings in `strs`. Return `""` if there is no common prefix.
- **Input / Output:** `vector<string>& strs` -> `string`.
- **Constraints:**
  - `1 <= strs.length <= 200`
  - `0 <= strs[i].length <= 200`
  - `strs[i]` consists of only lowercase English letters (if non-empty).
- **Key Observations:**
  - The longest common prefix cannot be longer than the shortest string in `strs`.
  - Scanning column-by-column (vertical scan) lets us stop at the very first mismatch or end-of-string without scanning the rest of any string.

## D. Intuition
Line up all strings vertically. Check index `0` across all strings, then index `1`, and so on. The moment any string ends or has a different character from `strs[0][col]`, the prefix `strs[0][0..col-1]` is the longest common prefix.

## E. Optimal Approach
1. If `strs` is empty, return `""`.
2. Loop `col` from `0` to `strs[0].size() - 1`:
   - Let `c = strs[0][col]`.
   - For each `row` from `1` to `strs.size() - 1`:
     - If `col >= strs[row].size()` or `strs[row][col] != c`, return `strs[0].substr(0, col)`.
3. If the loop completes without mismatch, `strs[0]` itself is a prefix of every string, so return `strs[0]`.
4. **Alternatives / Trade-offs:**
   - **Horizontal scan:** Maintain `prefix = strs[0]` and shrink it against each string. Same worst-case `O(S)` time (`S` = total characters), but vertical scan exits faster when a short string or early mismatch appears late in the array.
   - **Sorting:** Sort `strs` and compare `strs[0]` and `strs[n-1]`. Takes `O(S log n)` time — slower than `O(S)`.

## F. C++ Solution
Implements vertical scanning over `strs[0]`'s columns.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E02_longest_common_prefix/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(S)` where `S` is the sum of all characters in all strings (at most `n * minLen` comparisons).
- **Auxiliary Space:** `O(1)` — excluding the returned substring.
- **Total Space:** `O(minLen)` for the output string.

## H. Dry Run
Input: `strs = ["flower", "flow", "flight"]`
- `col = 0`: `c = 'f'`. `strs[1][0] == 'f'`, `strs[2][0] == 'f'`.
- `col = 1`: `c = 'l'`. `strs[1][1] == 'l'`, `strs[2][1] == 'l'`.
- `col = 2`: `c = 'o'`. `strs[1][2] == 'o'`, `strs[2][2] == 'i' != 'o'` -> return `strs[0].substr(0, 2) = "fl"`.

## I. Edge Cases
- Single string in `strs` -> returns `strs[0]`.
- Any string is empty `""` -> returns `""` at `col = 0`.
- All strings are identical -> returns `strs[0]`.
- No common prefix at all -> returns `""` at `col = 0`.

## J. Correctness Explanation
By induction on `col`, before checking `col`, all strings have length `>= col` and share the exact prefix `strs[0][0..col-1]`. When a string fails `col < strs[row].size()` or `strs[row][col] != strs[0][col]`, no prefix of length `>= col + 1` can be common to all strings, so `strs[0][0..col-1]` is maximal.

## K. Additional Learning Information
- **Key Takeaway:** Vertical scanning is simple, `O(1)` space, and optimal `O(S)` time.
- **Pattern:** Vertical Scan.
- **Common Mistakes:**
  - Checking `strs[row][col]` before checking `col < strs[row].size()`.
- **Interview Tips:** Compare vertical scan, horizontal scan, and sort-first approaches, highlighting why vertical scan avoids `O(log n)` sorting overhead.
- **Related Concepts:** Trie (Prefix Tree), Longest Common Substring.
