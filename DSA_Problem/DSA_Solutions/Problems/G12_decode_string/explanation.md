# G12 · Decode String

## A. Problem Information
- **ID:** G12
- **Title:** Decode String
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/decode-string/
- **Topic(s):** String, Stack, Recursion
- **Pattern:** P73 · Parentheses Matching (Secondary: P52 · String Parsing)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Push openers; on a closer the top must match; stack must be empty at the end (or track indices).
- **What You Learn (Hint/Learning):** Nested stack state
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an encoded string `s`, return its decoded string.
The encoding rule is: `k[encoded_string]`, where `encoded_string` inside the square brackets is repeated exactly `k` times (`k` is a positive integer). Brackets are always well-formed, and digits only represent repeat counts `k`.

**Constraints:**
- `1 <= s.length <= 30`
- `s` consists of lowercase English letters, digits, and square brackets `'['`, `']'`.
- `k` is in the range `[1, 300]`.
- The length of the output will never exceed `10^5`.

**Key Observations:**
- Brackets can be nested arbitrarily (e.g., `3[a2[c]]` -> `accaccacc`), which is a classic LIFO nesting structure.
- Each `'['` opens a new inner scope, so we must save the outer scope's accumulated prefix string and the repeat count `k` before resetting for the inner scope.

## D. Intuition
Maintain the current string `curStr` and current number `curNum` as we scan left to right:
- On `'['`, push `{curStr, curNum}` onto a stack and reset `curStr` and `curNum` for the inner bracketed substring.
- On `']'`, the inner substring `curStr` is complete! Pop `{prevStr, k}` from the stack and append `curStr` to `prevStr` `k` times to restore the outer scope.

## E. Optimal Approach
1. Initialize `stack<pair<string, int>> st`, `string curStr`, and `int curNum = 0`.
2. For each character `c` in `s`:
   - If `c` is a digit: `curNum = curNum * 10 + (c - '0')`.
   - If `c == '['`: push `{move(curStr), curNum}` onto `st`, then clear `curStr` and reset `curNum = 0`.
   - If `c == ']'`: pop `{prevStr, k}`, append `curStr` to `prevStr` `k` times (reserving capacity upfront to avoid reallocations), and set `curStr = move(prevStr)`.
   - Otherwise (lowercase letter): append `c` to `curStr`.
3. Return `curStr`.

**Alternatives & Trade-offs:**
- **Recursive descent parser:** Uses a shared index `i` and recurses on `'['`, returning on `']'`. Same time/space complexity, but the iterative stack avoids recursion call-stack overhead.

## F. C++ Solution
Uses a single `std::stack<std::pair<std::string, int>>` with `std::move` and `reserve` to minimize string allocations.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G12_decode_string/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(L)`, where `L` is the length of the decoded output string (at most `10^5`), since each output character is constructed and copied a bounded number of times proportional to nesting depth.
- **Auxiliary Space:** `O(L)` for the stack frames and intermediate strings.
- **Total Space:** `O(L)`.

## H. Dry Run
`s = "3[a2[c]]"`

1. `'3'`: `curNum = 3`
2. `'['`: push `("", 3)`. `curStr = ""`, `curNum = 0`.
3. `'a'`: `curStr = "a"`
4. `'2'`: `curNum = 2`
5. `'['`: push `("a", 2)`. `curStr = ""`, `curNum = 0`.
6. `'c'`: `curStr = "c"`
7. `']'`: pop `("a", 2)`. `curStr = "a" + "c" + "c" = "acc"`.
8. `']'`: pop `("", 3)`. `curStr = "" + "acc" * 3 = "accaccacc"`.

Result: `"accaccacc"`.

## I. Edge Cases
- **Plain string with no brackets:** `"abc"` -> `"abc"`.
- **Multi-digit repeat count:** `"12[a]"` -> `"aaaaaaaaaaaa"` (`curNum * 10 + digit` handles multi-digit `k`).
- **Adjacent bracket groups:** `"2[a]3[b]"` -> `"aabbb"`.
- **Deeply nested brackets:** `"2[2[2[a]]]"` -> `"aaaaaaaa"`.

## J. Correctness Explanation
**Invariant:** At nesting depth `d`, the stack holds `d` pairs `(prevStr_0, k_0), ..., (prevStr_{d-1}, k_{d-1})`, where `prevStr_j` is the already-decoded prefix at depth `j` immediately preceding the current open bracket at depth `j`, and `k_j` is the repeat count for that bracket.
- Entering `'['` pushes the current depth's state and starts depth `d + 1` with an empty `curStr`.
- Exiting `']'` finishes depth `d`, expands `curStr` `k_{d-1}` times onto `prevStr_{d-1}`, and restores depth `d - 1`.

## K. Additional Learning Information
- **Key Takeaway:** Whenever a parser has nested scopes (`[...]`, `(...)`, `{...}`), a stack of `(outer_state, multiplier/operator)` cleanly turns recursion into iteration.
- **Pattern:** Nested Stack State (`P73 · Parentheses Matching`).
- **Common Mistakes:**
  - Forgetting to reset `curNum = 0` when encountering `'['`.
  - Using `c - '0'` without accumulating multi-digit numbers (`k` can be up to `300`).
- **Interview Tips:** Mention that although `s.length <= 30`, the true time/space complexity is governed by the decoded output size `L` (e.g., `100[100[a]]`).
- **Related Concepts:** Number of Atoms, Mini Parser, Valid Parentheses.
