# G05 · Min Stack

## A. Problem Information
- **ID:** G05
- **Title:** Min Stack
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/min-stack/
- **Topic(s):** Stack, Design
- **Pattern:** P75 · Min Stack
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Store (value, current min) per push so getMin is O(1).
- **What You Learn (Hint/Learning):** Store (value, min)
- **Complexity:** O(1) per op
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Design a stack that supports `push`, `pop`, `top`, and retrieving the minimum element in constant time `O(1)`.

- `MinStack()` initializes the stack object.
- `void push(int val)` pushes the element `val` onto the stack.
- `void pop()` removes the element on the top of the stack.
- `int top()` gets the top element of the stack.
- `int getMin()` retrieves the minimum element in the stack.

**Constraints:**
- `-2^31 <= val <= 2^31 - 1`
- Methods `pop`, `top`, and `getMin` will always be called on non-empty stacks.
- At most `3 * 10^4` calls will be made to `push`, `pop`, `top`, and `getMin`.

**Key Observations:**
- Standard `std::stack` supports `push`, `pop`, and `top` in `O(1)` time, but finding the minimum normally requires scanning all elements (`O(n)`).
- Because stack operations are strictly LIFO, when an element is pushed, all elements below it remain unchanged until this element is popped. Thus, the minimum of the stack at any state depends only on the current top state.

## D. Intuition
If we associate each pushed value with the minimum value among all elements currently in the stack (from the bottom up to that element), then the top of the stack always knows the current minimum of the entire stack. When we `pop()` the top element, the new top element already stores the minimum of the remaining elements.

## E. Optimal Approach
1. Maintain a single stack `st_` storing `pair<int, int>` where:
   - `first` is the pushed value `val`.
   - `second` is the minimum value in the stack at the time `val` is at the top.
2. **`push(val)`:**
   - If `st_` is empty, the minimum is `val`.
   - Otherwise, the minimum is `min(val, st_.top().second)`.
   - Push `{val, currentMin}` onto `st_`.
3. **`pop()`:** Pop the top pair from `st_`.
4. **`top()`:** Return `st_.top().first`.
5. **`getMin()`:** Return `st_.top().second`.

**Alternatives & Trade-offs:**
- **Two-stack approach:** Maintain a main stack and a separate `minStack` that only pushes when `val <= minStack.top()`. Uses slightly less memory on average when many elements are larger than the current minimum, but `O(n)` worst-case space is identical.
- **Encoding trick (`2 * val - min`):** Uses `O(1)` extra space beyond the values themselves, but requires `long long` arithmetic to avoid 32-bit signed integer overflow and is harder to reason about cleanly in interviews. The pair approach is clean, overflow-free, and `O(1)` per operation.

## F. C++ Solution
The solution uses `std::stack<std::pair<int, int>>` to store each value alongside the running prefix minimum, achieving strict `O(1)` worst-case time for all operations without any risk of integer overflow.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G05_min_stack/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(1)` per operation (`push`, `pop`, `top`, `getMin`).
- **Auxiliary Space:** `O(n)`, where `n` is the number of elements currently in the stack (one pair of `int`s per element).
- **Total Space:** `O(n)`.

## H. Dry Run
Operations: `push(-2)`, `push(0)`, `push(-3)`, `getMin()`, `pop()`, `top()`, `getMin()`

1. `push(-2)`: stack empty -> push `{-2, -2}`. Stack: `[(-2, -2)]`
2. `push(0)`: `min(0, -2) = -2` -> push `{0, -2}`. Stack: `[(-2, -2), (0, -2)]`
3. `push(-3)`: `min(-3, -2) = -3` -> push `{-3, -3}`. Stack: `[(-2, -2), (0, -2), (-3, -3)]`
4. `getMin()`: returns `top().second` = `-3`.
5. `pop()`: removes `(-3, -3)`. Stack: `[(-2, -2), (0, -2)]`
6. `top()`: returns `top().first` = `0`.
7. `getMin()`: returns `top().second` = `-2`.

## I. Edge Cases
- **Duplicate minimum values:** e.g., `push(2)`, `push(2)`, `pop()`, `getMin()`. Each entry stores its own running min `2`, so popping one `2` still leaves `getMin() == 2`.
- **Extreme `int` values (`INT_MIN`, `INT_MAX`):** `min(val, st_.top().second)` performs only comparisons—no arithmetic—so there is zero overflow risk.
- **Single element stack:** `push(x)`, `top()`, `getMin()`, `pop()` works seamlessly.

## J. Correctness Explanation
**Invariant:** For every element `(v_i, m_i)` at index `i` from the bottom (`0`-indexed) of `st_`, `m_i = min(v_0, v_1, ..., v_i)`.
- **Base case:** When pushing onto an empty stack (`i = 0`), `m_0 = v_0 = min(v_0)`.
- **Inductive step:** When pushing `v_i` onto a stack whose top is `(v_{i-1}, m_{i-1})`, `m_i = min(v_i, m_{i-1}) = min(v_i, min(v_0, ..., v_{i-1})) = min(v_0, ..., v_i)`.
- **Pop:** Removing the top element preserves the invariant for all remaining indices `0 .. i-1`.
Therefore, `st_.top().second` is always the exact minimum of all elements currently in the stack.

## K. Additional Learning Information
- **Key Takeaway:** Augmenting stack entries with aggregate state (prefix min/max) is a general technique to support `O(1)` range-from-bottom queries on LIFO structures.
- **Pattern:** Prefix-aggregate stack (`P75 · Min Stack`).
- **Common Mistakes:**
  - Using subtraction/encoding without `long long` (overflows on `INT_MIN` / `INT_MAX`).
  - With the two-stack variant, using `<` instead of `<=` when pushing to `minStack`, which breaks duplicate minimums upon `pop()`.
- **Interview Tips:** Mention both the `(val, min)` pair approach and the two-stack space optimization, and note why avoiding arithmetic encoding prevents overflow bugs.
- **Related Concepts:** Max Stack, Queue with `O(1)` `getMin` (using two MinStacks).
