# A03 · Valid Anagram

## A. Problem Information
- **ID**: A03
- **Title**: Valid Anagram
- **Platform**: LeetCode
- **URL**: https://leetcode.com/problems/valid-anagram/
- **Topic(s)**: A Arrays and Hashing
- **Primary Pattern**: P02 · Frequency Counting
- **Secondary Patterns**: -
- **Level / Difficulty**: Foundation / Easy

## B. Original Information from Excel
- **Approach**: Count characters/values in a map or fixed array; compare counts or use a canonical key (sorted string / count tuple).
- **What You Learn (Hint / Learning)**: Frequency counting
- **Complexity**: O(n)
- **Link Note**: Not provided in Excel.
- **My Notes**: Not provided in Excel.

## C. Problem Understanding
- **What it asks**: Given two strings `s` and `t`, return `true` if `t` is an anagram of `s` (uses the exact same characters with the exact same frequencies), and `false` otherwise.
- **Input / Output**:
  - Input: `string s`, `string t`.
  - Output: `bool`.
- **Constraints**:
  - `1 <= s.length, t.length <= 5 * 10^4`
  - `s` and `t` consist of lowercase English letters (`'a'`..`'z'`).
- **Key Observations**:
  - If `s.size() != t.size()`, they cannot be anagrams.
  - Because the alphabet size is fixed at 26, a fixed-size array `array<int, 26>` gives $O(1)$ space and avoids hash map overhead.

## D. Intuition
Two strings are anagrams if and only if every character has the same frequency in both strings. Instead of maintaining two frequency tables and comparing them, we can increment counts for characters in `s` and decrement counts for characters in `t` in a single pass, then verify all counts equal `0`.

## E. Optimal Approach
1. If `s.size() != t.size()`, return `false`.
2. Initialize `array<int, 26> freq{}` to all zeros.
3. Loop `i` from `0` to `s.size() - 1`:
   - `++freq[s[i] - 'a']`
   - `--freq[t[i] - 'a']`
4. Check every entry in `freq`; if any entry is non-zero, return `false`.
5. Return `true`.

- **Data Structures**: `std::array<int, 26>`.
- **Alternatives & Trade-offs**:
  - *Sorting (`O(n log n)` time, `O(1)` or `O(log n)` space)*: Sort both strings and check `s == t`. Slower than $O(n)$ counting.
  - *Hash Map (`unordered_map<char, int>`)*: Needed for the Unicode follow-up where the alphabet is unbounded.

## F. C++ Solution
Uses a 26-element `std::array<int, 26>` to net character frequencies in one pass over `s` and `t`, then checks that all 26 buckets are zero. See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A03_valid_anagram/solution.cpp).

## G. Complexity Analysis
- **Time Complexity**: $O(n)$, where `n = s.size()` (plus a constant 26-element check).
- **Auxiliary Space Complexity**: $O(1)$ — fixed 26-integer array independent of `n`.
- **Total Space Complexity**: $O(n)$ — for the input strings `s` and `t`.

## H. Dry Run
Input: `s = "anagram"`, `t = "nagaram"`
- Lengths match (`7 == 7`).
- Net counts after loop: `'a'`: +3 - 3 = 0, `'n'`: +1 - 1 = 0, `'g'`: +1 - 1 = 0, `'r'`: +1 - 1 = 0, `'m'`: +1 - 1 = 0; all other letters: 0.
- All entries in `freq` are `0` → return `true`.

## I. Edge Cases
- **Different lengths** (`s = "a"`, `t = "ab"`): Immediate `false` before loop.
- **Same length, different characters** (`s = "rat"`, `t = "car"`): `freq['t' - 'a'] = 1`, `freq['c' - 'a'] = -1` → returns `false`.
- **Single character** (`s = "a"`, `t = "a"`): Returns `true`.

## J. Correctness Explanation
- For each character $c \in \{\text{'a'}, \dots, \text{'z'}\}$, `freq[c - 'a']` after the loop equals $\text{count}_s(c) - \text{count}_t(c)$.
- `freq[c - 'a'] == 0` for all $c$ if and only if $\text{count}_s(c) = \text{count}_t(c)$ for all $c$, which is the exact definition of an anagram.

## K. Additional Learning Information
- **Key Takeaway**: Fixed-alphabet frequency counting gives $O(n)$ time and $O(1)$ space, beating $O(n \log n)$ sorting.
- **Pattern**: P02 · Frequency Counting.
- **Common Mistakes**: Forgetting the early `s.size() != t.size()` check, or forgetting to zero-initialize a raw C-style `int freq[26]`.
- **Interview Tips**: Be ready for the follow-up: "What if inputs contain Unicode characters?" Answer: use `unordered_map<char32_t, int>` after decoding UTF-8 code points (or `unordered_map<char, int>` for single-byte encodings).
- **Related Concepts**: Group Anagrams (canonical key), Find All Anagrams in a String (sliding window + frequency array).
