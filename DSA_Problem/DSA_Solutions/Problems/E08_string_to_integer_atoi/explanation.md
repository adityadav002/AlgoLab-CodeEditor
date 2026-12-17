# E08 · String to Integer (atoi)

## A. Problem Information
- **ID:** E08
- **Title:** String to Integer (atoi)
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/string-to-integer-atoi/
- **Topic(s):** E Strings
- **Pattern:** P52 · String Parsing
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Track explicit state (sign, number, stack). Handle whitespace, overflow and nesting carefully.
- **What You Learn (Hint/Learning):** State machine + overflow
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Implement `myAtoi(string s)` to convert a string to a 32-bit signed integer:
  1. Ignore any leading whitespace (`' '`).
  2. Check optional `'+'` or `'-'` sign (default positive).
  3. Read digits until a non-digit character or end of string (ignore leading zeros; if no digits read, return `0`).
  4. Clamp the result to `[-2^31, 2^31 - 1]` (`[INT_MIN, INT_MAX]`).
- **Input / Output:** `string s` -> `int`.
- **Constraints:**
  - `0 <= s.length <= 200`
  - `s` consists of English letters, digits (`0-9`), `' '`, `'+'`, `'-'`, and `'.'`.
- **Key Observations:**
  - Only `' '` counts as leading whitespace in LeetCode's specification.
  - Overflow must be detected **before** multiplying `result * 10 + digit` so signed 32-bit `int` never overflows (which is undefined behavior in C++).

## D. Intuition
Model the parsing as three sequential phases: whitespace skipping, sign reading, and digit accumulation. During digit accumulation, guard against 32-bit signed overflow using `INT_MAX / 10` and `INT_MAX % 10` (`7`) before updating `result`.

## E. Optimal Approach
1. Advance `i` while `i < n && s[i] == ' '`.
2. Initialize `sign = 1`. If `i < n && (s[i] == '+' || s[i] == '-')`, set `sign = -1` if `s[i] == '-'`, and increment `i`.
3. Initialize `result = 0`. While `i < n && s[i] >= '0' && s[i] <= '9'`:
   - `digit = s[i] - '0'`.
   - If `result > INT_MAX / 10 || (result == INT_MAX / 10 && digit > INT_MAX % 10)`:
     - Return `INT_MAX` if `sign == 1`, else `INT_MIN`.
   - Update `result = result * 10 + digit` and increment `i`.
4. Return `sign * result`.
5. **Alternatives / Trade-offs:**
   - Using `long long` for `result` is tempting, but very large digit strings could still overflow `long long` unless clamped early; checking `INT_MAX / 10` works for arbitrary-length digit strings in `32`-bit `int`.

## F. C++ Solution
Implements the 3-phase parser with pre-multiplication 32-bit overflow checks.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E08_string_to_integer_atoi/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)` — single pass over `s`.
- **Auxiliary Space:** `O(1)` — only integer variables.
- **Total Space:** `O(1)` extra space.

## H. Dry Run
Input: `s = "   -042"`
1. Skip 3 spaces -> `i = 3`.
2. `s[3] == '-'` -> `sign = -1`, `i = 4`.
3. `s[4] == '0'` -> `result = 0`.
4. `s[5] == '4'` -> `result = 4`.
5. `s[6] == '2'` -> `result = 42`.
6. End of string -> return `-1 * 42 = -42`.

## I. Edge Cases
- Empty string `""` or all spaces `"   "` -> `0`.
- Multiple signs `"+-12"` -> `0` (stops at `'-'` which is non-digit).
- Overflow positive (`"2147483648"` -> `2147483647`) and negative (`"-2147483648"` -> `-2147483648`, `"-91283472332"` -> `-2147483648`).
- Trailing non-digits (`"4193 with words"` -> `4193`) or leading non-digits (`"words 987"` -> `0`).

## J. Correctness Explanation
- **Overflow Check:** `INT_MAX = 2147483647` and `INT_MIN = -2147483648`.
  - If `result > 214748364`, then `result * 10 + digit >= 2147483650 > 2147483648 = |INT_MIN|`, so clamping is always exact for both signs.
  - If `result == 214748364` and `digit > 7` (`digit >= 8`), then `2147483640 + digit >= 2147483648`: for `sign == 1` it exceeds `INT_MAX` (clamp to `INT_MAX`), and for `sign == -1` it is `<= INT_MIN` (clamp to `INT_MIN`).
  - If `result == 214748364` and `digit == 7`, `-2147483647` is within `int` range and does not overflow.

## K. Additional Learning Information
- **Key Takeaway:** Always check `result > INT_MAX / 10 || (result == INT_MAX / 10 && digit > INT_MAX % 10)` before multiplying to avoid signed overflow UB.
- **Pattern:** Deterministic Finite Automaton / String Parsing.
- **Common Mistakes:**
  - Checking overflow after `result = result * 10 + digit` (undefined behavior in C++).
  - Using `long long` and forgetting that `200`-digit strings overflow `long long` too.
- **Interview Tips:** Mention C++ signed integer overflow UB and why pre-multiplication clamping handles arbitrary-length strings.
- **Related Concepts:** Reverse Integer, Valid Number.
