# G18 · Basic Calculator

## A. Problem Information
- **ID:** G18
- **Title:** Basic Calculator
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/basic-calculator/
- **Topic(s):** G Stack and Queue
- **Pattern:** P74 · Expression Evaluation
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Operand/operator stacks, or running sign + partial result. Handle precedence and parentheses.
- **What You Learn (Hint / Learning):** Parentheses + signs
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a string `s` representing a valid mathematical expression, implement a basic calculator to evaluate it and return the result.
The expression may contain digits `'0'-'9'`, `'+'`, `'-'`, `'('`, `')'`, and spaces `' '`. Unary `'-'` is allowed (e.g., `"- (3 + 4)"` or `"-2 + 1"`).

**Constraints (LeetCode):**
- `1 <= s.length <= 3 * 10^5`
- `s` consists of digits, `'+'`, `'-'`, `'('`, `')'`, and `' '`.
- `s` represents a valid expression.
- `'+'` is not used as a unary operation, but `'-'` can be used as a unary operation.
- Every number and running calculation fits in a signed 32-bit integer.

**Key Observations:**
- There are no `*` or `/` operators, so all operations have the same precedence and are left-associative, except parentheses which group sub-expressions.
- Each `'('` starts a fresh sub-expression whose result will be multiplied by the sign immediately preceding `'('` and added to the outer running result.

## D. Intuition
We can evaluate any flat `+`/`-` expression left-to-right by keeping a running `result`, a current `sign` (`+1` or `-1`), and the current parsed number `num`. Whenever we hit `'('`, we pause the current scope by pushing `result` and `sign` onto a stack, then reset `result = 0` and `sign = 1` for the inner scope. When we hit `')'`, we finish the inner scope, pop the saved `prevSign` and `prevResult`, and combine them: `result = prevResult + prevSign * result`.

## E. Optimal Approach
1. Initialize `result = 0`, `num = 0`, `sign = 1` (all `long long` to prevent intermediate overflow), and an empty stack `st`.
2. Scan each character `c` in `s`:
   - **Digit:** `num = num * 10 + (c - '0')`.
   - **`'+'`:** `result += sign * num; num = 0; sign = 1;`.
   - **`'-'`:** `result += sign * num; num = 0; sign = -1;` (also handles unary `-` naturally because `num` is `0`, so `result += sign * 0` is a no-op and `sign` becomes `-1`).
   - **`'('`:** Push `result`, then push `sign` onto `st`. Reset `result = 0`, `sign = 1`.
   - **`')'`:** Finalize the inner term `result += sign * num; num = 0;`. Pop `prevSign` and `prevResult`, then set `result = prevResult + prevSign * result`.
   - **`' '`:** Ignore.
3. After the loop, add any trailing number: `result += sign * num`.
4. Return `static_cast<int>(result)`.

**Alternative / Trade-offs:**
- Maintaining two stacks (operators and operands) or converting to Reverse Polish Notation (RPN) also works in `O(n)` time and `O(n)` space, and generalizes to `*`/`/`, but requires more code for this `+`/`-`/parentheses-only problem.

## F. C++ Solution
Uses a single stack of `long long` values to save `(result, sign)` pairs on `'('` and restore them on `')'`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G18_basic_calculator/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)`, where `n = s.length()`, as each character is processed once in `O(1)`.
- **Auxiliary Space:** `O(n)` in the worst case for the stack (deeply nested parentheses).
- **Total Space:** `O(n)`.

## H. Dry Run
`s = "1 - (2 + 3)"`:
- `'1'`: `num = 1`
- `'-'`: `result = 0 + 1*1 = 1`, `num = 0`, `sign = -1`
- `'('`: push `1`, push `-1`; `result = 0`, `sign = 1`
- `'2'`: `num = 2`
- `'+'`: `result = 0 + 1*2 = 2`, `num = 0`, `sign = 1`
- `'3'`: `num = 3`
- `')'`: `result = 2 + 1*3 = 5`, `num = 0`; pop `prevSign = -1`, `prevResult = 1`; `result = 1 + (-1)*5 = -4`.
- End: `result += 1 * 0` -> `-4`.

## I. Edge Cases
- **Unary minus at start or after `'('`:** e.g., `"-2 + 1"` or `"-(3 + 4)"`. `num` is `0`, so `result += sign * 0` does nothing and `sign` flips to `-1`.
- **Large 32-bit values:** e.g., `"2147483647"` or `"-2147483648"`. Using `long long` for `num` prevents signed 32-bit overflow during digit accumulation.
- **Spaces everywhere:** Ignored without affecting `num` since numbers in valid expressions don't have internal spaces.

## J. Correctness Explanation
By induction on nesting depth: at depth `0` (no parentheses), `result + sign * num` equals the exact arithmetic sum of all terms seen so far. Entering `'('` pushes the outer state `(result, sign)` and starts a fresh depth-0 evaluation for the inner sub-expression. Exiting `')'` evaluates the inner sub-expression completely and applies the saved `prevSign` to add it to `prevResult`, restoring the exact invariant for the outer scope.

## K. Additional Learning Information
- **Key Takeaway:** Storing `(prevResult, prevSign)` on `'('` avoids building an explicit AST or operator-precedence parser when only `+`, `-`, and parentheses are present.
- **Pattern:** P74 · Expression Evaluation.
- **Common Mistakes:** Forgetting to add `sign * num` at the very end of the string; integer overflow when parsing `INT_MAX` or `-2147483648`; mishandling unary minus.
- **Interview Tips:** Mention how you would extend this to `*` and `/` (either operator/operand stacks with precedence or Basic Calculator II's `lastNum` trick).
- **Related Concepts:** Basic Calculator II (LeetCode 227), Basic Calculator III (LeetCode 772), Shunting-Yard Algorithm.
