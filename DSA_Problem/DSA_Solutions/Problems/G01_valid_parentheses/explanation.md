# G01 · Valid Parentheses

## A. Problem Information
- **Problem ID:** G01
- **Title:** Valid Parentheses
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/valid-parentheses/
- **Topic(s):** G Stack and Queue
- **Pattern:** P73 · Parentheses Matching
- **Difficulty:** Easy

## B. Original Information from Excel
- **Approach:** Push openers; on a closer the top must match; stack must be empty at the end (or track indices).
- **Hint / What You Learn:** Push/match/pop
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a string `s` containing only the characters `'('`, `')'`, `'{'`, `'}'`, `'['`, and `']'`, determine if the input string is valid:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.

- **Input:** `s` (`string`).
- **Output:** `bool` (`true` if valid, `false` otherwise).
- **Constraints:**
  - $1 \le \text{s.length} \le 10^4$.
  - `s` consists of parentheses only `'()[]{}'`.
- **Key Observations:**
  - The most recently opened unmatched bracket must be the first one closed (LIFO order).
  - An odd-length string can never be valid.

## D. Intuition
Because brackets must close in Last-In, First-Out (LIFO) order, a stack is the natural data structure. Whenever we see an opening bracket, we push it onto the stack. Whenever we see a closing bracket, it must match the most recent unmatched opener at the top of the stack; otherwise the string is invalid. At the end, no unmatched openers may remain.

## E. Optimal Approach
1. **Parity Check:** If `s.size() % 2 != 0`, return `false`.
2. **Iterate through `s`:**
   - If `c` is an opener (`'('`, `'['`, `'{'`), push `c` onto `st`.
   - Otherwise (`c` is a closer):
     - If `st.empty()`, return `false`.
     - Check that `st.top()` is the matching opener for `c`; if not, return `false`.
     - Pop `st`.
3. **Final Check:** Return `st.empty()`.

**Alternative & Trade-offs:**
- *Push expected closer:* When seeing `'('`, push `')'`, etc. Then on a closer, simply check `st.top() == c`. Same $O(n)$ time and space, slightly shorter comparison logic.

## F. C++ Solution
Uses `std::stack<char>` to validate bracket nesting in a single linear pass.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G01_valid_parentheses/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ — Each character is pushed and popped at most once.
- **Auxiliary Space Complexity:** $O(n)$ — Worst case (e.g., `"(((("`), the stack stores all $n$ characters.
- **Total Space Complexity:** $O(n)$ including input string `s` and the stack.

## H. Dry Run
Input: `s = "{[()]}"`.
- `'{'`: push `'{'` -> stack: `['{']`.
- `'['`: push `'['` -> stack: `['{', '[']`.
- `'('`: push `'('` -> stack: `['{', '[', '(']`.
- `')'`: top is `'('`, matches -> pop -> stack: `['{', '[']`.
- `']'`: top is `'['`, matches -> pop -> stack: `['{']`.
- `'}'`: top is `'{'`, matches -> pop -> stack: `[]`.
- End of string: `st.empty()` is `true` -> return `true`.

## I. Edge Cases
- Odd length (e.g., `"("`, `"(){"`): Immediately returns `false`.
- Starts with a closer (e.g., `")("`): `st.empty()` catches it and returns `false`.
- Only openers (e.g., `"(("`): `st.empty()` at the end is `false`.
- Interleaved mismatch (e.g., `"([)]"`): `c = ')'` sees `top = '['`, returns `false`.

## J. Correctness Explanation
By induction on prefix length: after processing any valid prefix, the stack contains exactly the unmatched opening brackets in order of opening. A closing bracket can only validly close the innermost (most recent) unmatched opener, which is `st.top()`. If all characters are processed without mismatch or underflow and the stack is empty at the end, every opener was matched in valid nested order.

## K. Additional Learning Information
- **Key Takeaway:** LIFO matching of nested structures is the quintessential use case for a stack.
- **Pattern:** P73 · Parentheses Matching.
- **Common Mistakes:** Accessing `st.top()` without checking `st.empty()`; forgetting to check `st.empty()` at the end (e.g., returning `true` for `"(("`).
- **Interview Tips:** Mention the `s.size() % 2 != 0` fast-fail and note that if there were only one bracket type (`'('` and `')'`), an integer counter would suffice for $O(1)$ space.
- **Related Concepts:** Longest Valid Parentheses, Minimum Remove to Make Valid Parentheses, Generate Parentheses.
