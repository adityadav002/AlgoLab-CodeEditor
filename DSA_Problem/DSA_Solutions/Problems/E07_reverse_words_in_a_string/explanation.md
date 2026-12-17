# E07 · Reverse Words in a String

## A. Problem Information
- **ID:** E07
- **Title:** Reverse Words in a String
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/reverse-words-in-a-string/
- **Topic(s):** E Strings
- **Pattern:** P52 · String Parsing
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Track explicit state (sign, number, stack). Handle whitespace, overflow and nesting carefully.
- **What You Learn (Hint/Learning):** Whitespace handling
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given an input string `s`, reverse the order of the words. A word is a sequence of non-space characters. Return a string of the words in reverse order concatenated by a single space, with no leading/trailing spaces and no multiple spaces between words.
- **Input / Output:** `string s` -> `string`.
- **Constraints:**
  - `1 <= s.length <= 10^4`
  - `s` contains English letters, digits, and spaces `' '`.
  - There is at least one word in `s`.
- **Key Observations:**
  - Follow-up asks for an **in-place** `O(1)` extra space solution (in languages with mutable strings like C++).
  - Reversing the entire string puts the words in the right order, but with each word's characters reversed; reversing each word individually restores the word characters while keeping the reversed word order.

## D. Intuition
First reverse the entire string `s`. Then scan left to right with a `write` pointer and a `read` pointer `i`: skip spaces, emit a single `' '` if `write > 0`, copy the next word to `s[write...]`, and reverse just that word in place. Finally, resize `s` to `write`.

## E. Optimal Approach
1. `reverse(s.begin(), s.end())`.
2. Initialize `write = 0`, `i = 0`, `n = s.size()`.
3. While `i < n`:
   - Advance `i` past `' '` characters. If `i == n`, break.
   - If `write > 0`, write a single `' '` at `s[write++]`.
   - Record `wordStart = write`, copy non-space characters from `s[i++]` to `s[write++]`.
   - `reverse(s.begin() + wordStart, s.begin() + write)`.
4. `s.resize(write)` and return `s`.
5. **Alternatives / Trade-offs:**
   - Using `istringstream` or collecting words in a `vector<string>` uses `O(n)` extra space. The two-pointer in-place approach achieves `O(n)` time and `O(1)` auxiliary space.

## F. C++ Solution
Implements the in-place reverse-all + compact-and-reverse-each-word algorithm.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E07_reverse_words_in_a_string/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)` — each character is read, written, and reversed a constant number of times.
- **Auxiliary Space:** `O(1)` — all operations mutate `s` in place.
- **Total Space:** `O(1)` extra space.

## H. Dry Run
Input: `s = "  hello world  "`
1. Reverse entire string: `"  dlrow olleh  "`
2. First word: skip 2 spaces, `write == 0` (no space added), copy `"dlrow"` -> reverse `"dlrow"` to `"world"`, `write = 5`.
3. Second word: skip 1 space, `write > 0` -> write `' '`, copy `"olleh"` -> reverse `"olleh"` to `"hello"`, `write = 11`.
4. Skip trailing spaces, `i == n`, break.
5. `s.resize(11)` -> `"world hello"`.

## I. Edge Cases
- Leading and trailing spaces (`"  a  "` -> `"a"`).
- Multiple spaces between words (`"a   b"` -> `"b a"`).
- Single word with no spaces (`"hello"` -> `"hello"`).

## J. Correctness Explanation
- Since `write <= i` always holds (we never write more characters than we have read, as spaces are only collapsed, never added), writing to `s[write]` never overwrites unread characters at `s[i...]`.
- Reversing the whole string places word `W_k` before `W_{k-1}` in reversed character order; reversing `W_k` again restores its original character order.

## K. Additional Learning Information
- **Key Takeaway:** "Reverse whole string, then reverse each word" is the classic `O(1)`-space string rotation/reversal technique.
- **Pattern:** In-Place Two-Pointer String Manipulation.
- **Common Mistakes:**
  - Appending a trailing space after the last word.
  - Forgetting `s.resize(write)` at the end.
- **Interview Tips:** Highlight that `write <= i` is the key invariant that makes in-place compaction safe without overwriting unread data.
- **Related Concepts:** Reverse Words in a String II, Rotate Array.
