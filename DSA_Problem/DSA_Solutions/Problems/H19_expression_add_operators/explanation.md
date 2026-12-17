# H19 · Expression Add Operators

## A. Problem Information
- **ID:** H19
- **Title:** Expression Add Operators
- **Platform:** LeetCode (282)
- **URL:** https://leetcode.com/problems/expression-add-operators/
- **Topic(s):** Math, String, Backtracking
- **Pattern:** P87 · Pruning & Optimisation
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Abort as soon as a partial state cannot succeed (sum exceeded, invalid counts, sorted bounds).
- **What You Learn (Hint/Learning):** Running-value trick
- **Complexity:** cuts exponential work
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Goal:** Given a string `num` containing only digits and an integer `target`, return all possibilities to insert the binary operators `'+'`, `'-'`, and `'*'` between the digits of `num` so that the resultant expression evaluates to `target`.
- **Constraint Highlights:**
  - `1 <= num.length <= 10`
  - `-2^31 <= target <= 2^31 - 1`
  - Operands in the returned expressions should **not** contain leading zeros (e.g., `"05"` is invalid, while `"0"` is valid).
- **Key Observations:**
  - Multiplication (`*`) has higher precedence than `+` and `-`.
  - If we track both `eval` (current evaluated value) and `prevOperand` (the signed value of the last term added to `eval`), we can handle `*` in $O(1)$ without re-parsing or using a stack:
    `newEval = eval - prevOperand + prevOperand * curr`, and `newPrev = prevOperand * curr`.
  - Intermediate values can exceed 32-bit `int` (up to $10^{10}$), so `long long` is required.

## D. Intuition
At each step starting at `index`, choose a prefix `num[index..i]` as the next operand `curr`. Stop extending if `num[index] == '0'` and `i > index` (leading zero pruning). For `index == 0`, start the expression without an operator. For `index > 0`, branch on `+`, `-`, and `*`, updating `eval` and `prevOperand` on the fly.

## E. Optimal Approach
1. Maintain `eval` (running value) and `prevOperand` (last signed term) as `long long`.
2. Base case: when `index == num.size()`, if `eval == target`, add `path` to `result`.
3. Loop `i` from `index` to `num.size() - 1`:
   - If `i > index && num[index] == '0'`, `break` immediately (prune leading-zero operands).
   - Accumulate `curr = curr * 10 + (num[i] - '0')`.
   - If `index == 0`: recurse with `eval = curr`, `prevOperand = curr`.
   - Else branch on:
     - `+`: `eval + curr`, `prevOperand = curr`
     - `-`: `eval - curr`, `prevOperand = -curr`
     - `*`: `eval - prevOperand + prevOperand * curr`, `prevOperand = prevOperand * curr`
4. Resize `path` back to its original length after each recursive call to avoid repeated string copies.

## F. C++ Solution
Uses backtracking with the running-value + `prevOperand` trick and leading-zero pruning.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/H19_expression_add_operators/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(4^N \cdot N)$ worst-case, where $N = \text{num.length} \le 10$. Between each of the $N - 1$ digit gaps, we can choose no operator (concatenate), `+`, `-`, or `*`, and copying valid expressions takes $O(N)$. Leading-zero pruning cuts invalid branches early.
- **Auxiliary Space:** $O(N)$ for the recursion stack and `path` string (excluding the output list).
- **Total Space:** $O(4^N \cdot N)$ in the worst case if many expressions match `target`.

## H. Dry Run
Input: `num = "232"`, `target = 8`
1. `index = 0, i = 0`: `curr = 2`, `path = "2"`, `eval = 2, prev = 2`.
   - `index = 1, i = 1`: `curr = 3`:
     - `+`: `path = "2+3"`, `eval = 5, prev = 3`.
       - `index = 2, i = 2`: `curr = 2`:
         - `*`: `path = "2+3*2"`, `eval = 5 - 3 + 3*2 = 8 == target` -> add `"2+3*2"`.
     - `*`: `path = "2*3"`, `eval = 2 - 2 + 2*3 = 6, prev = 6`.
       - `index = 2, i = 2`: `curr = 2`:
         - `+`: `path = "2*3+2"`, `eval = 6 + 2 = 8 == target` -> add `"2*3+2"`.
Output: `["2+3*2", "2*3+2"]`.

## I. Edge Cases
- Leading zeros: `"105"` with `target = 5` -> `"1*0+5"` and `"10-5"` are valid, `"1*05"` is pruned.
- Single digit or no operators needed: `num = "00"`, `target = 0` -> `"0+0"`, `"0-0"`, `"0*0"` (not `"00"`).
- Large numbers: `num = "2147483648"` (exceeds `INT_MAX`) -> `long long` prevents signed integer overflow.

## J. Correctness Explanation
By maintaining the invariant that `eval` equals the exact arithmetic value of `path` with standard operator precedence (`*` before `+`/`-`), and `prevOperand` equals the final multiplicative term (including its sign), replacing `prevOperand` with `prevOperand * curr` via `eval - prevOperand + prevOperand * curr` is algebraically exact for any chain of multiplications (e.g., `a + b * c * d`).

## K. Additional Learning Information
- **Key Takeaway:** Tracking `prevOperand` lets you evaluate expressions with mixed `+`, `-`, `*` precedence in $O(1)$ per step during DFS.
- **Pattern:** Pruning & Optimisation (`P87`) / Backtracking.
- **Common Mistakes:** Using `int` instead of `long long` (overflows on 10-digit numbers); forgetting to disallow `"05"` while still allowing `"0"`.
- **Related Concepts:** Basic Calculator II, Evaluate Reverse Polish Notation.
