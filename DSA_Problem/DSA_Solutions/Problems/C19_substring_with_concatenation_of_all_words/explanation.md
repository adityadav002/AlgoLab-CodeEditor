# Substring with Concatenation of All Words

## A. Problem Information
- **ID:** C19
- **Title:** Substring with Concatenation of All Words
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/substring-with-concatenation-of-all-words/
- **Topic(s):** C Sliding Window, Hash Table, String
- **Pattern:** P34 · Frequency-Based Window
- **Difficulty:** Hard (Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** Keep a count array for the window and compare/update counts as it slides.
- **What You Learn (Hint/Learning):** Word-level window
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **What it asks:** Given a string `s` and an array of strings `words` (all of the **same length** `wordLen`), return all starting indices in `s` of substrings that are a concatenation of each word in `words` **exactly once**, in any order, without any intervening characters.
- **Input / Output:**
  - Input: `string s`, `vector<string>& words`
  - Output: `vector<int>` containing all valid starting indices (in any order).
- **Constraints:**
  - `1 <= s.length <= 10^4`
  - `1 <= words.length <= 5000`
  - `1 <= words[i].length <= 30`
  - `s` and `words[i]` consist of lowercase English letters.
- **Key Observations:**
  1. Every word in `words` has identical length `L = words[0].size()`.
  2. Any valid concatenated substring has fixed length `totalLen = words.size() * L`.
  3. Sliding by 1 character at a time would break word boundaries and force re-parsing `words.size()` words each step. Instead, there are only `L` distinct alignments (`offset = 0, 1, ..., L - 1`). Within a fixed `offset`, `s` is partitioned into consecutive chunks of length `L`, turning the problem into a standard **word-level sliding window**.

---

## D. Intuition
Think of each chunk of length `L` starting at `offset + k * L` as a single "token" (like a single character in a standard anagram-substring problem). For a fixed `offset`, we slide a window `[left, right]` in steps of `L`:
- When we encounter a word not in `words`, no valid concatenation can include it, so we discard the current window and jump `left` directly to `right + L`.
- When we encounter a valid word whose frequency in the window exceeds its target frequency in `words`, we shrink `left` in steps of `L` until the excess count is removed.
- Whenever the window holds `words.size()` valid words (and no word exceeds its target count), `left` is guaranteed to be a valid starting index.

---

## E. Optimal Approach
1. Compute `n = s.size()`, `wordCount = words.size()`, `wordLen = words[0].size()`, and `totalLen = wordCount * wordLen`. If `n < totalLen`, return `{}`.
2. Build `targetFreq`, a hash map of `string_view -> int` counting occurrences of each word in `words`.
3. Wrap `s` in a `std::string_view` so slicing `sv.substr(pos, wordLen)` is `O(1)` with zero heap allocations.
4. Loop `offset` from `0` to `wordLen - 1`:
   - Initialize `left = offset`, `matchedWords = 0`, and `windowFreq` (empty map).
   - Loop `right` from `offset` while `right + wordLen <= n`, incrementing by `wordLen`:
     - Extract `word = sv.substr(right, wordLen)`.
     - If `word` is not in `targetFreq`, clear `windowFreq`, set `matchedWords = 0`, and set `left = right + wordLen`.
     - Otherwise, increment `windowFreq[word]` and `matchedWords`.
     - While `windowFreq[word] > targetFreq[word]`, decrement `windowFreq[sv.substr(left, wordLen)]`, decrement `matchedWords`, and advance `left += wordLen`.
     - If `matchedWords == wordCount`, record `left` in `result`, then pop the leftmost word (`left += wordLen`, decrement its count and `matchedWords`) to continue searching.

**Alternatives / Trade-offs:**
- Checking every index `0..n-totalLen` independently takes `O(n * wordCount * wordLen)` time, which can TLE when `n = 10^4` and `wordCount = 5000`.
- Using `std::string` instead of `std::string_view` allocates a new string on every `substr`, adding constant-factor overhead. `string_view` is safe here because `s` and `words` remain unmodified for the entire function.

---

## F. C++ Solution
Uses `std::string_view` for zero-copy word slicing and `std::unordered_map<std::string_view, int>` for `O(L)` average-case word lookups across `L` word-aligned sliding windows.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/C19_substring_with_concatenation_of_all_words/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** `O(n * L)` where `n = s.length` and `L = words[0].length` (effectively `O(n)` for small bounded `L <= 30`, plus `O(wordCount * L)` to build `targetFreq`). Each of the `L` offsets visits `n / L` words, and each word enters and leaves `windowFreq` at most once; hashing/comparing a `string_view` of length `L` takes `O(L)`.
- **Auxiliary Space Complexity:** `O(wordCount * L)` for `targetFreq` and `windowFreq` (at most `wordCount` distinct entries, storing `string_view`s referencing `s` and `words`).
- **Total Space Complexity:** `O(n + wordCount * L)` including the input.

---

## H. Dry Run
Suppose `s = "barfoothefoobarman"`, `words = ["foo", "bar"]`:
- `n = 18`, `wordCount = 2`, `wordLen = 3`, `totalLen = 6`.
- `targetFreq = {"foo": 1, "bar": 1}`.
- **Offset `0`:** chunks are `"bar"`, `"foo"`, `"the"`, `"foo"`, `"bar"`, `"man"`.
  - `right = 0`: `"bar"` -> `windowFreq={"bar":1}`, `matched=1`.
  - `right = 3`: `"foo"` -> `windowFreq={"bar":1, "foo":1}`, `matched=2 == wordCount` -> record `left = 0`. Pop `"bar"`, `left = 3`, `matched = 1`.
  - `right = 6`: `"the"` -> not in `targetFreq` -> reset `windowFreq={}`, `matched=0`, `left=9`.
  - `right = 9`: `"foo"` -> `windowFreq={"foo":1}`, `matched=1`.
  - `right = 12`: `"bar"` -> `windowFreq={"foo":1, "bar":1}`, `matched=2 == wordCount` -> record `left = 9`. Pop `"foo"`, `left = 12`, `matched = 1`.
  - `right = 15`: `"man"` -> reset.
- **Offsets `1` and `2`:** no full matches.
- Result: `[0, 9]`.

---

## I. Edge Cases
- `n < words.size() * words[0].size()`: returns `{}` immediately.
- Duplicate words in `words` (e.g., `["word", "good", "best", "word"]`): handled by frequency counts and shrinking `left` while `windowFreq[word] > targetFreq[word]`.
- Overlapping matches (e.g., `s = "ababab"`, `words = ["ab", "ab"]`): popping only the leftmost word after a match allows finding overlapping matches at indices `0` and `2`.
- Single-character words (`wordLen = 1`): `offset` runs only for `0`, behaving identically to a standard character-level anagram window.

---

## J. Correctness Explanation
- **Completeness:** Every valid starting index `i` has a unique remainder `offset = i % wordLen`, so it is visited as a `left` position in the loop for that `offset`.
- **Window Invariant:** At the end of each iteration of `right`, `[left, right + wordLen)` consists exclusively of valid words from `words` with `windowFreq[w] <= targetFreq[w]` for every word `w`, and `matchedWords` equals the sum of `windowFreq[w]`.
- Therefore, `matchedWords == wordCount` holds if and only if `windowFreq[w] == targetFreq[w]` for all `w`, meaning `[left, left + totalLen)` is an exact permutation concatenation of `words`.

---

## K. Additional Learning Information
- **Key Takeaway:** When sliding a window over fixed-length tokens, iterate over `tokenLen` starting offsets and slide by `tokenLen` per step to keep each token intact.
- **Pattern:** Frequency-Based Sliding Window (P34).
- **Common Mistakes:**
  - Resetting the entire window when a valid word exceeds its target count instead of shrinking from `left` (misses overlapping or shifted valid windows).
  - Forgetting to advance `left` by `wordLen` after recording a match.
  - Allocating `std::string` copies in the inner loop instead of using `std::string_view`.
- **Interview Tips:** Mention `std::string_view` to show awareness of zero-copy string handling in C++17, and clarify that the `L` offset loops together touch each character of `s` at most `O(1)` times per word boundary.
- **Related Concepts:** Find All Anagrams in a String (LeetCode 438), Minimum Window Substring (LeetCode 76).
