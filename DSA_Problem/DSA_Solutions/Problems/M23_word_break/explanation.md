# M23 · Word Break

## A. Problem Information
- **ID:** M23 (`num_id`: 275)
- **Title:** Word Break
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/word-break/
- **Topic(s):** Dynamic Programming, Hash Table, Strings
- **Pattern:** P160 · Partition DP
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `dp[i] = best over j<i of dp[j] + cost(j..i).`
- **Hint / What You Learn:** Prefix DP
- **Complexity:** `O(n^2)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a string `s` and a dictionary of strings `wordDict`, return `true` if `s` can be segmented into a space-separated sequence of one or more dictionary words.
Note that the same word in the dictionary may be reused multiple times in the segmentation.

- **Input:**
  - `s`: string (`1 <= s.length <= 300`, lowercase English letters)
  - `wordDict`: `vector<string>` (`1 <= wordDict.length <= 1000`, `1 <= wordDict[i].length <= 20`, all unique lowercase English strings)
- **Output:** `true` if `s` can be segmented, `false` otherwise.
- **Key Observations:**
  - Every valid segmentation of `s[0..i-1]` ends with some dictionary word `s[j..i-1]` preceded by a valid segmentation of `s[0..j-1]`.
  - Since `wordDict[i].length <= 20`, we only need to check split points `j` within `max_len` characters before `i`.

## D. Intuition
Instead of backtracking over all possible splits (which can be exponential when prefixes overlap), define `dp[i]` as whether the prefix `s[0..i-1]` can be segmented into dictionary words. Then `dp[i]` is `true` if there exists any `j < i` such that `dp[j]` is `true` and `s[j..i-1]` is in `wordDict`.

## E. Optimal Approach
1. Insert all words from `wordDict` into an `unordered_set<string_view>` and record `max_len`, the maximum word length in `wordDict`.
2. Initialize `dp[0] = true` (empty prefix is trivially valid) and `dp[1..n] = false`.
3. For `i = 1` to `n`:
   - Iterate `j` from `i - 1` down to `max(0, i - max_len)`:
     - If `dp[j]` is `true` and `s[j..i-1]` (via zero-copy `string_view::substr`) is in the dictionary, set `dp[i] = true` and `break`.
4. Return `dp[n]`.

**Alternative:** A Trie over `wordDict` allows scanning `s` from each valid `dp[j]` forward in `O(max_len)` without hashing substrings, giving `O(n * max_len + total_dict_chars)` time.

## F. C++ Solution
Uses `std::string_view` for zero-copy substring lookups in `unordered_set` and bounds the inner loop by `max_len`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M23_word_break/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(D * L + n * L^2)` where `D = wordDict.size()`, `L = max_len`, and `n = s.size()` (or `O(n^2)` in the general unbounded case), because each `i` checks at most `L` values of `j` and hashing/comparing a `string_view` of length up to `L` takes `O(L)` time.
- **Auxiliary Space Complexity:** `O(n + D)` for the `dp` array and hash set of `string_view`s.
- **Total Space Complexity:** `O(n + D * L)` including the input string and dictionary.

## H. Dry Run
Let `s = "leetcode"`, `wordDict = ["leet", "code"]` (`max_len = 4`).
- `dp[0] = true`.
- `i = 1..3`: no match in `dict` -> `dp[1..3] = false`.
- `i = 4`: `j = 0`, `dp[0] == true` and `"leet"` in `dict` -> `dp[4] = true`.
- `i = 5..7`: no match -> `dp[5..7] = false`.
- `i = 8`: `j = 4`, `dp[4] == true` and `"code"` in `dict` -> `dp[8] = true`.
Result: `dp[8] = true`.

## I. Edge Cases
- Single-character string matching/not matching a 1-letter word.
- Overlapping dictionary words where greedy fails (e.g., `s = "aaaaaaa"`, `wordDict = ["aaaa", "aaa"]`): DP tries all `j`, so it finds `3 + 4 = 7`.
- `s` shorter than every word in `wordDict`: `dp[n]` remains `false`.

## J. Correctness Explanation
By induction on `i`:
- `dp[0] = true` correctly represents the empty prefix.
- For `i >= 1`, `s[0..i-1]` is segmentable iff its last word is `s[j..i-1]` for some `0 <= j < i` such that `s[0..j-1]` is segmentable (`dp[j] == true`) and `s[j..i-1] \in wordDict`.
- Since no word in `wordDict` has length exceeding `max_len`, any `j < i - max_len` cannot form a valid dictionary word `s[j..i-1]`, so pruning to `j >= max(0, i - max_len)` is exact.

## K. Additional Learning Information
- **Key Takeaway:** Partition DP (`dp[i]` over prefixes) turns exponential backtracking into polynomial time when overlapping subproblems exist.
- **Pattern:** P160 · Partition DP.
- **Common Mistakes:** Greedily matching the longest or shortest word at each step instead of checking all valid split points `j`.
- **Interview Tips:** Point out the `max_len` pruning optimization and using `string_view` (or Trie) to avoid repeated `std::string` allocations.
- **Related Concepts:** Word Break II (return all sentences), Palindrome Partitioning II, Concatenated Words.
