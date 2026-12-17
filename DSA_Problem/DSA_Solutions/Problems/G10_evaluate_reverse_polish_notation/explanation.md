# G10 · Evaluate Reverse Polish Notation

## A. Problem Information
- **ID:** G10
- **Title:** Evaluate Reverse Polish Notation
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/evaluate-reverse-polish-notation/
- **Topic(s):** Array, Math, Stack
- **Pattern:** P74 · Expression Evaluation
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Operand/operator stacks, or running sign + partial result. Handle precedence and parentheses.
- **What You Learn (Hint/Learning):** Operand stack
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Evaluate the value of an arithmetic expression in **Reverse Polish Notation (postfix)**.
Valid operators are `+`, `-`, `*`, and `/`. Each operand may be an integer or another expression. Division between two integers should truncate toward zero. The given RPN expression is always valid, and all intermediate and final results fit in a 32-bit signed integer.

**Constraints:**
- `1 <= tokens.length <= 10^4`
- `tokens[i]` is either an operator (`"+"`, `"-"`, `"*"`, `"/"`), or an integer in the range `[-200, 200]`.

**Key Observations:**
- In postfix notation, parentheses and operator precedence are already encoded in the token order.
- Every binary operator applies to the **two most recently evaluated operands** (`left op right`), where the first popped operand is `right` (`b`) and the second popped operand is `left` (`a`).

## D. Intuition
Scan tokens left to right with an operand stack. Numbers are pushed directly onto the stack. Whenever an operator is encountered, pop the top two numbers (`b` then `a`), compute `a op b`, and push the result back onto the stack as a new operand. After all tokens are processed, the single remaining value on the stack is the answer.

## E. Optimal Approach
1. Initialize an empty `stack<long long> st` (using `long long` avoids any transient overflow during intermediate operations).
2. For each `tok` in `tokens`:
   - If `tok` is one of `"+"`, `"-"`, `"*"`, `"/"`:
     - Pop `b = st.top()`, then pop `a = st.top()`.
     - Compute `a + b`, `a - b`, `a * b`, or `a / b` (C++ integer division truncates toward zero).
     - Push the result onto `st`.
   - Otherwise, parse `tok` via `stoll(tok)` and push onto `st`.
3. Return `static_cast<int>(st.top())`.

**Alternatives & Trade-offs:**
- **Recursive right-to-left evaluation:** Possible in `O(n)` time and `O(n)` call stack space, but the iterative operand stack is simpler, faster, and avoids recursion depth limits.

## F. C++ Solution
Uses a single `std::stack<long long>` to evaluate postfix tokens in one linear pass.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G10_evaluate_reverse_polish_notation/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)`, where `n = tokens.size()`. Each token is processed in `O(1)` time (numbers are `[-200, 200]`, so `stoll` is `O(1)`).
- **Auxiliary Space:** `O(n)` for the operand stack (at most `(n + 1) / 2` operands at once).
- **Total Space:** `O(n)`.

## H. Dry Run
`tokens = ["4", "13", "5", "/", "+"]`

1. `"4"`: push `4`. `st = [4]`
2. `"13"`: push `13`. `st = [4, 13]`
3. `"5"`: push `5`. `st = [4, 13, 5]`
4. `"/"`: pop `b = 5`, pop `a = 13`. `13 / 5 = 2`. Push `2`. `st = [4, 2]`
5. `"+"`: pop `b = 2`, pop `a = 4`. `4 + 2 = 6`. Push `6`. `st = [6]`

Result: `6`.

## I. Edge Cases
- **Single number:** `["42"]` -> `42`.
- **Negative numbers & subtraction:** `["-3", "4", "-"]` -> `-3 - 4 = -7` (not `4 - (-3)`).
- **Negative division truncation toward zero:** `["-7", "3", "/"]` -> `-2` (C++ `/` truncates toward zero, matching the problem spec).

## J. Correctness Explanation
**Invariant:** After processing a prefix of `tokens`, the stack holds the exact values of all maximally completed sub-expressions in that prefix, in left-to-right order.
- A number is a trivial sub-expression and is pushed.
- A binary operator combines the two rightmost completed sub-expressions (`a` and `b`) into `a op b` and pushes it.
- Since the input is a valid RPN expression, the stack always has at least two elements before an operator and exactly one element at the end.

## K. Additional Learning Information
- **Key Takeaway:** RPN eliminates precedence and parentheses, turning expression evaluation into a direct operand-stack scan.
- **Pattern:** Operand Stack (`P74 · Expression Evaluation`).
- **Common Mistakes:**
  - Reversing `a` and `b` on `-` and `/` (`b - a` or `b / a` instead of `a - b` or `a / b`).
  - Checking `isdigit(tok[0])` to detect numbers, which fails on negative numbers like `"-11"` (`tok[0] == '-'`). Checking for exact operator strings `"+"`, `"-"`, `"*"`, `"/"` avoids this bug.
- **Interview Tips:** Always point out the `"-11"` vs `"-"` distinction when parsing tokens.
- **Related Concepts:** Basic Calculator I/II/III, Shunting Yard Algorithm (Infix to Postfix).
