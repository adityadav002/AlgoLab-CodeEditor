# G11 · Basic Calculator II

## A. Problem Information
- **ID:** G11
- **Title:** Basic Calculator II
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/basic-calculator-ii/
- **Topic(s):** Math, String, Stack
- **Pattern:** P74 · Expression Evaluation
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Operand/operator stacks, or running sign + partial result. Handle precedence and parentheses.
- **What You Learn (Hint/Learning):** Sign + partial results
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a string `s` which represents a valid arithmetic expression containing non-negative integers, `'+'`, `'-'`, `'*'`, `'/'`, and spaces `' '`, evaluate the expression and return its integer value. Integer division should truncate toward zero.

**Constraints:**
- `1 <= s.length <= 3 * 10^5`
- `s` consists of integers and operators (`'+'`, `'-'`, `'*'`, `'/'`) separated by some number of spaces.
- All integers in `s` are non-negative and fit in `[0, 2^31 - 1]`.
- The final answer is guaranteed to fit in a 32-bit signed integer.

**Key Observations:**
- There are no parentheses, only two precedence levels: (`*`, `/`) > (`+`, `-`).
- Any expression is a sum of signed terms, where each term is a product/quotient of numbers.
- Instead of storing all terms on a stack and summing them at the end, we only ever need the **most recent term (`lastNum`)** and the **running sum (`result`)** of all completed earlier terms.

## D. Intuition
When scanning left to right, we track the previous operator `op` (initially `'+'`) and the number `curNum` we just finished reading:
- If `op` is `'+'` or `'-'`, the previous term `lastNum` is complete and cannot be modified by `*` or `/` anymore—so we add `lastNum` to `result` and start a new term `lastNum = +curNum` or `-curNum`.
- If `op` is `'*'` or `'/'`, we immediately fold `curNum` into `lastNum` (`lastNum *= curNum` or `lastNum /= curNum`), respecting higher precedence.

## E. Optimal Approach
1. Initialize `result = 0`, `lastNum = 0`, `curNum = 0`, `op = '+'`.
2. Iterate `i` from `0` to `n - 1`:
   - If `s[i]` is a digit, accumulate `curNum = curNum * 10 + (s[i] - '0')`.
   - If `s[i]` is an operator (not a digit and not `' '`) **or** `i == n - 1`:
     - Apply the *previous* `op` using `lastNum` and `curNum`:
       - `'+'`: `result += lastNum; lastNum = curNum;`
       - `'-'`: `result += lastNum; lastNum = -curNum;`
       - `'*'`: `lastNum *= curNum;`
       - `'/'`: `lastNum /= curNum;`
     - Set `op = s[i]` and reset `curNum = 0`.
3. After the loop, add the final pending term `result += lastNum` and return `static_cast<int>(result)`.

**Alternatives & Trade-offs:**
- **Explicit stack:** Push `+curNum` / `-curNum` onto a stack and modify `st.top()` on `*` / `/`, then sum the stack at the end. Same `O(n)` time, but `O(n)` space instead of `O(1)`.

## F. C++ Solution
Uses `long long` running accumulators (`result`, `lastNum`, `curNum`) to achieve `O(n)` time and `O(1)` auxiliary space.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G11_basic_calculator_ii/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(n)`, single pass over the string `s`.
- **Auxiliary Space:** `O(1)`, only a few scalar variables.
- **Total Space:** `O(1)` (excluding the input string).

## H. Dry Run
`s = " 3+5 / 2 "`

- `i = 0 (' ')`: skipped.
- `i = 1 ('3')`: `curNum = 3`.
- `i = 2 ('+')`: `op = '+'` -> `result = 0 + 0 = 0`, `lastNum = 3`, `op = '+'`, `curNum = 0`.
- `i = 3 ('5')`: `curNum = 5`.
- `i = 4 (' ')`: skipped.
- `i = 5 ('/')`: `op = '+'` -> `result = 0 + 3 = 3`, `lastNum = 5`, `op = '/'`, `curNum = 0`.
- `i = 6 (' ')`: skipped.
- `i = 7 ('2')`: `curNum = 2`.
- `i = 8 (' ')` (`i == n - 1` triggers flush): `op = '/'` -> `lastNum = 5 / 2 = 2`, `op = ' '`, `curNum = 0`.
- End of loop: `result += lastNum` -> `3 + 2 = 5`.

## I. Edge Cases
- **Trailing spaces:** `" 3+5 / 2 "` -> handled because `i == n - 1` triggers the final operator flush even when `s[n - 1] == ' '`.
- **Single number with no operators:** `"42"` -> `op = '+'` sets `lastNum = 42`, final `result += 42` returns `42`.
- **Multi-digit numbers / `INT_MAX`:** Using `long long` prevents signed overflow during `curNum * 10 + digit` or intermediate products.
- **Chained `*` and `/`:** `"14-3/2"` -> `3/2 = 1`, `14 - 1 = 13`.

## J. Correctness Explanation
**Invariant:** Before processing each new operator (and at the end of the string), `result + lastNum` equals the exact value of the prefix expression parsed so far, where `lastNum` is the value of the active multiplicative/divisive term.
- Multiplicative operators (`*`, `/`) update `lastNum` directly, which preserves higher precedence over `+`/`-`.
- Additive operators (`+`, `-`) finalize `lastNum` into `result` and begin a new term with the appropriate sign.

## K. Additional Learning Information
- **Key Takeaway:** When an expression has only `+`, `-`, `*`, `/` and no parentheses, a stack of terms collapses to a single `lastNum` variable (`O(1)` space).
- **Pattern:** Running Sign + Partial Result (`P74 · Expression Evaluation`).
- **Common Mistakes:**
  - Not triggering the flush when `i == n - 1` if the last character is a space `' '`.
  - Using `int` for `curNum` when parsing `2147483647`.
- **Interview Tips:** Mention the stack-based approach first if helpful, then optimize the stack down to `lastNum` for `O(1)` space.
- **Related Concepts:** Basic Calculator I (with parentheses), Basic Calculator III (with parentheses + all 4 ops).
