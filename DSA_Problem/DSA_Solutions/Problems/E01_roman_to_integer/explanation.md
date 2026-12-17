# E01 · Roman to Integer

## A. Problem Information
- **ID:** E01
- **Title:** Roman to Integer
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/roman-to-integer/
- **Topic(s):** E Strings
- **Pattern:** P52 · String Parsing
- **Difficulty:** Easy (Level: Foundation)

## B. Original Information from Excel
- **Approach:** Track explicit state (sign, number, stack). Handle whitespace, overflow and nesting carefully.
- **What You Learn (Hint/Learning):** Subtractive-rule parsing
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Given a valid Roman numeral string `s`, convert it to an integer.
- **Input / Output:** `string s` -> `int`.
- **Constraints:**
  - `1 <= s.length <= 15`
  - `s` contains only `'I'`, `'V'`, `'X'`, `'L'`, `'C'`, `'D'`, `'M'`.
  - `s` is guaranteed to be a valid Roman numeral in `[1, 3999]`.
- **Key Observations:**
  - Normally, Roman numerals are written largest to smallest from left to right and summed.
  - In the 6 subtractive pairs (`IV`, `IX`, `XL`, `XC`, `CD`, `CM`), a smaller numeral immediately precedes a larger numeral, meaning its value is subtracted instead of added.

## D. Intuition
Instead of matching two-character substrings explicitly, simply look one character ahead: if `value(s[i]) < value(s[i + 1])`, then `s[i]` is part of a subtractive pair, so subtract `value(s[i])` from the running total; otherwise add `value(s[i])`.

## E. Optimal Approach
1. Define a helper `valueOf(char c)` using a `switch` statement (faster and zero-allocation compared to `unordered_map`).
2. Iterate `i` from `0` to `n - 1`:
   - Let `curr = valueOf(s[i])`.
   - If `i + 1 < n && curr < valueOf(s[i + 1])`, subtract `curr` from `total`.
   - Otherwise, add `curr` to `total`.
3. Return `total`.
4. **Alternatives / Trade-offs:**
   - Using `unordered_map<char, int>` is slightly more concise to write, but incurs hashing overhead and extra memory; a `switch` or 256-entry lookup table is `O(1)` with zero heap allocation.

## F. C++ Solution
Uses a single left-to-right pass with a `switch`-based character-to-value helper.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E01_roman_to_integer/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)` where `n = s.length()` (bounded by `15`).
- **Auxiliary Space:** `O(1)` — only scalar integer variables are used.
- **Total Space:** `O(1)` extra space.

## H. Dry Run
Input: `s = "MCMXCIV"`
- `i = 0` (`'M'=1000`, next `'C'=100`): `1000 >= 100` -> `total = 1000`
- `i = 1` (`'C'=100`, next `'M'=1000`): `100 < 1000` -> `total = 900`
- `i = 2` (`'M'=1000`, next `'X'=10`): `1000 >= 10` -> `total = 1900`
- `i = 3` (`'X'=10`, next `'C'=100`): `10 < 100` -> `total = 1890`
- `i = 4` (`'C'=100`, next `'I'=1`): `100 >= 1` -> `total = 1990`
- `i = 5` (`'I'=1`, next `'V'=5`): `1 < 5` -> `total = 1989`
- `i = 6` (`'V'=5`, last char): `total = 1994`
Return `1994`.

## I. Edge Cases
- Single character (`"I"` -> `1`, `"M"` -> `1000`).
- Maximum standard Roman numeral (`"MMMCMXCIX"` -> `3999`).
- Purely additive (`"III"` -> `3`) vs. multiple subtractive pairs (`"CMXCIV"` -> `994`).

## J. Correctness Explanation
In every valid Roman numeral, subtractive notation never chains (e.g., `IIV` is invalid), and each subtractive pair `AB` satisfies `value(A) < value(B)` and contributes `value(B) - value(A)` to the total. Subtracting `value(A)` at index `i` and adding `value(B)` at index `i + 1` produces the exact contribution `value(B) - value(A)`.

## K. Additional Learning Information
- **Key Takeaway:** Comparing `curr` with `next` turns two-character lookahead parsing into a single clean loop.
- **Pattern:** String Parsing / Lookahead.
- **Common Mistakes:**
  - Checking out-of-bounds `s[i + 1]` without `i + 1 < n`.
  - Using `unordered_map` in a tight loop when a `switch` is cleaner and faster.
- **Interview Tips:** Mention why the lookahead rule works without needing to hardcode the 6 subtractive pairs, given valid input.
- **Related Concepts:** Integer to Roman.
